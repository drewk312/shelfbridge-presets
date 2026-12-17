import test from 'node:test';
import assert from 'node:assert/strict';
import { PRESETS } from '../sources.mjs';
import { makePreset } from '../lib/preset.mjs';
import { PRESET_REGISTRY, applyPresetToUrl } from '../preset-registry.mjs';
const spec = file => PRESETS.find(p => p.file === file);

for (const [file, lang, mode] of [
  ['ebooks-any.json','any','any'],
  ['audiobooks-any.json','any','any'],
  ['manga.json','any','any'],
  ['ebooks-ro.json','ro','strict']
]) {
  test(file + ' publishes its effective language policy consistently', () => {
    const p = makePreset(spec(file)), u = new URL(p.search.request.url);
    assert.equal(u.searchParams.get('lang'), lang);
    assert.equal(u.searchParams.get('languageMode'), mode);
    assert.equal(p.meta.language, lang);
    assert.equal(p.meta.languageMode, mode);
  });
}
test('manga routing never adds an undeclared provider', () => {
  assert.equal(PRESET_REGISTRY.manga.sources, 'nyaa');
});
test('format targets survive server preset expansion', () => {
  const r = applyPresetToUrl(new URL('https://example.test/search?preset=ebooks-pdf'), {});
  assert.equal(r.url.searchParams.get('format'), 'pdf');
  assert.equal(r.body.format, 'pdf');
});
test('server expansion preserves a requested audiobook within a mixed preset', () => {
  const r = applyPresetToUrl(new URL('https://example.test/search?preset=all'), {contentType:'audiobook'});
  assert.equal(r.body.contentType, 'audiobook');
});
test('fast preset metadata reflects its actual profile', () => {
  assert.equal(makePreset(spec('fast-ebooks.json')).meta.coverageProfile, 'fast');
});
test('no preset claims downloads it has not verified', () => {
  for (const p of PRESETS) assert.notEqual(makePreset(p).meta?.downloadVerified, true);
});

test('the main bundle carries the direct ebook stack; walled or dead sources stay out',()=>{
  const p=makePreset(spec('all.json'));
  const url=new URL(p.search.request.url);
  const sources=url.searchParams.get('sources').split(',');
  for(const s of ['libgenli','standardebooks','gutendex','librivox']) assert.ok(sources.includes(s),s+' missing from all.json');
  assert.ok(!sources.includes('annas'),'annas shut down 2026-12-16');
  assert.ok(!sources.includes('zlib'),'guest zlib is walled; Z-Library is served by the shared-access ebooks-zlib preset');
  assert.equal(url.searchParams.get('preset'),null);
  assert.equal(p.search.request.body.preset,undefined);
  assert.ok(makePreset(spec('ebooks-zlib.json')).meta.sources.includes('zlib'));
});
test('unavailable Tokybook preset is removed',()=>{assert.equal(spec('audiobooks-tokyobook.json'),undefined);});
test('the full-cast preset carries the requireTag contract end to end',()=>{
  const p=makePreset(spec('audiobooks-full-cast.json'));
  const url=new URL(p.search.request.url);
  assert.equal(url.searchParams.get('requireTag'),'full-cast');
  assert.equal(p.search.request.body.requireTag,'full-cast');
  assert.equal(p.meta.requireTag,'full-cast');
  assert.deepEqual(p.meta.sources,['abb']);
  assert.equal(url.searchParams.get('sources'),'audiobookbay');
});
