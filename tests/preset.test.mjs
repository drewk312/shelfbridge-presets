import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { PRESETS, PROVIDERS } from '../sources.mjs';
import { ALLOWED_MAPPINGS, LANGUAGE_LABELS } from '../mapping.mjs';
import { rpmFor, isChapterSource } from '../lib/preset.mjs';

for (const spec of PRESETS) {
  test(spec.file + ' is contract-clean and self-consistent', () => {
    const text = readFileSync(new URL('../' + spec.file, import.meta.url), 'utf8');
    const p = JSON.parse(text);
    assert.equal(p.id, spec.id);
    assert.equal(p.kind, 'search');
    assert.equal(p.schemaVersion, '1.0.0');
    assert.equal(p.version, undefined);
    assert.equal(p.lawfulNote, undefined);
    assert.ok(p.contentTypes.includes(p.contentType) || p.contentType === 'both');
    assert.equal(p.contentType, spec.contentTypes.includes('ebook') && spec.contentTypes.includes('audiobook') ? 'both' : spec.contentTypes[0]);
    assert.equal(p.debrid, p.downloadService);
    assert.deepEqual(p.debridServices, p.downloadService === 'direct' ? ['direct', 'realdebrid', 'torbox'] : ['realdebrid', 'torbox']);
    assert.equal(p.meta.language, spec.comicShelf && spec.language === 'en' ? 'any' : spec.language);
    assert.ok(LANGUAGE_LABELS[spec.language], 'unregistered language');
    assert.equal(p.hostedProviderUrl, 'https://raw.githubusercontent.com/drewk312/shelfbridge-presets/main/' + spec.file);

    // the triple must be identical, not merely similar
    assert.deepEqual(p.search, p.adapters.source);
    assert.deepEqual(p.search, p.adapters.search);
    assert.deepEqual(p.meta.sources, spec.sources);

    const url = new URL(p.search.request.url);
    assert.equal(url.origin, 'https://search.inkecho.duckdns.org');
    const comic = !!spec.comicShelf || p.contentType === 'manga' || p.contentType === 'comic';
    const mediaSeg = p.contentType === 'ebook' || p.contentType === 'audiobook'
      ? p.contentType
      : comic ? 'ebook' : 'all';
    assert.equal(url.pathname, spec.sources.every(isChapterSource) ? '/public/manga/chapters' : spec.file === 'audiobooks-extto.json' ? '/public/extto/search' : spec.sources.length===1 && spec.sources[0]==='getcomics' ? '/public/comics/catalog' : '/public/' + mediaSeg + '/search');
    assert.equal(url.searchParams.get('debrid'), p.downloadService);
    if (comic) {
      assert.equal(url.searchParams.get('media'), 'comics');
      assert.equal(url.searchParams.get('comicShelf'), spec.comicShelf || (p.contentType === 'manga' ? 'manga' : 'comics'));
      assert.equal(url.searchParams.get('lang'), spec.language === 'en' ? 'any' : spec.language);
      assert.equal(url.searchParams.get('languageMode'), 'any');
      assert.equal(url.searchParams.get('cacheBust'), 'comics-preset-resolve-v1');
      assert.equal(url.searchParams.get('preset'), spec.routing === 'explicit' ? null : spec.file.replace(/\.json$/, ''));
      assert.equal(p.search.request.body.contentType, 'comics');
      assert.equal(p.search.request.body.comicShelf, spec.comicShelf || (p.contentType === 'manga' ? 'manga' : 'comics'));
      assert.equal(p.search.request.body.preset, spec.routing === 'explicit' ? undefined : spec.file.replace(/\.json$/, ''));
    } else {
      assert.equal(url.searchParams.get('lang'), spec.language);
      assert.equal(url.searchParams.get('languageMode'), spec.language === 'any' ? 'any' : 'strict');
      assert.equal(url.searchParams.get('cacheBust'), 'source-speed-v4');
      assert.equal(url.searchParams.get('preset'), spec.routing === 'explicit' ? null : spec.file.replace(/\.json$/, ''));
      assert.equal(p.search.request.body.preset, spec.routing === 'explicit' ? undefined : spec.file.replace(/\.json$/, ''));
    }
    const legacyId = { abb: 'audiobookbay', solid: 'solidtorrents', tcsv: 'torrentcsv', tgalaxy: 'torrentgalaxy', gutenberg: 'gutendex', tokyobook: 'tokybook' };
    assert.equal(url.searchParams.get('sources'), spec.sources.map(s => legacyId[s] || s).join(','));
    const maxTimeout = spec.requestTimeout || 22000;
    assert.ok(p.search.request.timeout > 0 && p.search.request.timeout <= maxTimeout);

    // rate limit must be the slowest member, never hand-set
    assert.equal(p.rateLimit.requestsPerMinute, rpmFor(spec));
    assert.equal(p.matching.threshold, spec.threshold);
    assert.equal(p.rateLimit.retryAfterMs, Math.max(6000, Math.ceil(60000 / rpmFor(spec))));
    assert.deepEqual(p.resolverCompatibility.directResults, ['direct', 'realdebrid', 'torbox']);
    assert.deepEqual(p.discover, { sections: [] });
    assert.ok(p.meta.preset, 'meta.preset required');
    assert.ok(p.trustLabel && p.icon && p.provides.includes('search'), 'contract chrome missing');
    assert.ok(p.adapters.source.cacheNotifyUrl.endsWith('/debrid-notify'), 'cache notify url required');

    for (const k of Object.keys(p.search.response.mapping)) assert.ok(ALLOWED_MAPPINGS.has(k), 'unsupported mapping ' + k);
    for (const k of ['title', 'author', 'downloadService', 'fileFormat', 'sourcePageUrl']) {
      assert.ok(p.search.response.mapping[k], 'missing mapping ' + k);
    }

    const ex = new Set(p.excludeTerms);
    for (const t of ['x264', 'sample', 'preview', 'excerpt']) assert.ok(ex.has(t), 'junk/video term dropped: ' + t);
    if (p.contentType === 'ebook') {
      for (const t of ['mp3', 'm4b', 'flac']) assert.ok(ex.has(t), 'ebook must exclude ' + t);
      if (!spec.format) assert.ok(!ex.has('epub'), 'unformatted ebook must not exclude epub');
    }
    if (p.contentType === 'audiobook') {
      for (const t of ['epub', 'pdf', 'mobi']) assert.ok(ex.has(t), 'audiobook must exclude ' + t);
    }
    if (spec.format === 'kindle') {
      for (const t of ['epub', 'pdf', 'djvu']) assert.ok(ex.has(t), 'kindle must exclude ' + t);
      for (const t of ['mobi', 'azw', 'azw3']) assert.ok(!ex.has(t), 'kindle must allow ' + t);
    }
    if (spec.format === 'pdf') {
      assert.ok(ex.has('epub') && !ex.has('pdf'), 'pdf filter wrong');
    }
    if (spec.format === 'm4b') {
      for (const t of ['mp3', 'flac']) assert.ok(ex.has(t), 'm4b must exclude ' + t);
      assert.ok(!ex.has('m4b'), 'm4b must be allowed');
    }
    if (spec.audioFormat === 'dolby-atmos') {
      assert.equal(url.searchParams.get('audioFormat'), 'dolby-atmos');
      assert.equal(url.searchParams.get('audioVerification'), 'source');
      assert.equal(p.search?.request?.body?.audioFormat, 'dolby-atmos');
      assert.equal(p.search?.request?.body?.audioVerification, 'source');
      assert.equal(p.meta?.audioFormat, 'dolby-atmos');
      assert.equal(p.meta?.audioVerification, 'source');
    }

    assert.doesNotMatch(text, /PRIVATE KEY|Bearer\s|api[_-]?key/i);
  });
}

test('every provider is registered with a sane rate limit', () => {
  for (const spec of PRESETS) for (const s of spec.sources) assert.ok(PROVIDERS[s], 'unregistered provider ' + s);
  for (const [id, p] of Object.entries(PROVIDERS)) assert.ok(p.rpm > 0 && p.rpm <= 60, 'bad rpm on ' + id);
});

test('language codes used by presets all have an accepted-label pattern', () => {
  for (const spec of PRESETS) assert.ok(LANGUAGE_LABELS[spec.language], 'missing labels for ' + spec.language);
});

test('direct CBZ manga presets route to the chapter service', () => {
  for (const file of ['manga-mangapark.json', 'manga-mangapill.json', 'manga-mangadex.json']) {
    const url = new URL(JSON.parse(readFileSync(new URL('../' + file, import.meta.url), 'utf8')).search.request.url);
    assert.equal(url.pathname, '/public/manga/chapters', file);
  }
});
