// Provider and preset definitions. Rebuild JSON after editing.
// Rate limits are derived from the slowest member provider, never set by hand.

export const PROVIDERS = {
 mangapark:{label:'MangaPark',media:'manga',method:'direct',rpm:6,rowSource:'mangapark',hosts:['search.inkecho.duckdns.org'],pathPattern:'^/dl/mangapark/[A-Za-z0-9_-]+[.]cbz$',fileType:'cbz',canary:{comics:'Kill My Love'}},
 mangapill:{label:'MangaPill',media:'manga',method:'direct',rpm:6,rowSource:'mangapill',hosts:['search.inkecho.duckdns.org'],pathPattern:'^/dl/mangapill/[0-9-]+/[a-z0-9.-]+[.]cbz$',fileType:'cbz'},
  tcbscans: {label:'TCB Scans',media:'manga',method:'direct',rpm:6,rowSource:'tcbscans',hosts:['search.inkecho.duckdns.org'],pathPattern:'^/dl/tcb/[0-9]+/[a-z0-9.-]+[.]cbz$',fileType:'cbz'},
  torrentcsv: { label: 'TorrentCSV', media: 'ebook', method: 'torbox', rpm: 10, rowSource: 'torrentcsv', hosts: null, pathPattern: null, fileType: null },
  annas: { label: "Anna's Archive", media: 'ebook', method: 'direct', rpm: 4, rowSource: null, hosts: ['annas-archive.org','annas-archive.se','annas-archive.li','annas-archive.gl','annas-archive.gs'], pathPattern: null, fileType: null },
  zlib: { label: 'Z-Library', media: 'ebook', method: 'direct', rpm: 4, rowSource: 'zlib', hosts: null, pathPattern: null, fileType: null },
  libgenli: { label: 'LibGen', media: 'ebook', method: 'direct', rpm: 6, rowSource: 'libgenli', hosts: null, pathPattern: null, fileType: null },
  standardebooks: { label: 'Standard Ebooks', media: 'ebook', method: 'direct', rpm: 10, rowSource: 'standardebooks', hosts: ['standardebooks.org'], pathPattern: '^\\/ebooks\\/.+\\/downloads\\/[^/]+\\.epub$', fileType: 'epub' },
  gutenberg: { label: 'Project Gutenberg', media: 'ebook', method: 'direct', rpm: 10, rowSource: 'gutendex', hosts: ['www.gutenberg.org'], pathPattern: '^\\/ebooks\\/\\d+\\.epub[\\w.]*$', fileType: 'epub' },
  rutor: { label: 'RuTor', media: 'audiobook', method: 'torbox', rpm: 6, rowSource: 'rutor', hosts: null, pathPattern: null, fileType: null },
  extto: { label: 'EXT Torrents', media: 'audiobook', method: 'torbox', rpm: 6, rowSource: 'extto', hosts: null, pathPattern: null, fileType: null },
  abb: { label: 'AudioBookBay', media: 'audiobook', method: 'torbox', rpm: 8, rowSource: 'abb', hosts: ['audiobookbay.lu','audiobookbay.is'], pathPattern: null, fileType: null, canary: { 'audiobook|m4b|dolby-atmos': 'Exoplanet', 'audiobook|||full-cast': 'Harry Potter and the Deathly Hallows' } },
  librivox: { label: 'LibriVox', media: 'audiobook', method: 'direct', rpm: 10, rowSource: 'librivox', hosts: ['archive.org'], pathPattern: '^\\/(compress|download)\\/.+\\.zip$', fileType: 'zip' },
  mobilism: { label: 'Mobilism', media: 'all', method: 'direct', rpm: 30, rowSource: 'mobilism', hosts: null, pathPattern: null, fileType: null },
   mangadex: { label: 'MangaDex', media: 'manga', method: 'direct', rpm: 8, rowSource: 'mangadex', hosts: ['search.inkecho.duckdns.org'], pathPattern: '^/dl/mangadex/[a-f0-9-]+[.]cbz$', fileType: 'cbz' },
   mangafire: { label: 'MangaFire', media: 'manga', method: 'direct', rpm: 6, rowSource: 'mangafire', hosts: ['search.inkecho.duckdns.org'], pathPattern: '^/dl/mangafire/[0-9]+[.]cbz$', fileType: 'cbz' },
   comick: { label: 'Comick', media: 'manga', method: 'direct', rpm: 6, rowSource: 'comick', hosts: ['search.inkecho.duckdns.org'], pathPattern: '^/dl/comick/[a-z0-9-]+/[A-Za-z0-9]+-chapter-[0-9.]+-[a-z]{2}[.]cbz$', fileType: 'cbz' },
   weebcentral: { label: 'WeebCentral', media: 'manga', method: 'direct', rpm: 6, rowSource: 'weebcentral', hosts: ['search.inkecho.duckdns.org'], pathPattern: '^/dl/weebcentral/[A-Z0-9]{10,}[.]cbz$', fileType: 'cbz' },
  getcomics: { label: 'GetComics', media: 'comic', method: 'direct', rpm: 8, rowSource: 'getcomics', hosts: ['getcomics.org'], pathPattern: null, fileType: null, canary: { comics: 'Batman' } },
  nyaa: { label: 'Nyaa', media: 'all', method: 'torbox', rpm: 10, rowSource: 'nyaa', hosts: ['nyaa.si'], pathPattern: null, fileType: null, canary: { ebook: 'Otherside Picnic' } },
  knaben: { label: 'Knaben', media: 'all', method: 'torbox', rpm: 10, rowSource: 'knaben', hosts: null, pathPattern: null, fileType: null },
  dbooks: { label: 'DBooks', media: 'ebook', method: 'direct', rpm: 8, rowSource: 'dbooks', hosts: null, pathPattern: null, fileType: null, canary: { ebook: 'programming' } },
  goldenaudiobooks: { label: 'Golden Audiobooks', media: 'audiobook', method: 'direct', rpm: 8, rowSource: 'goldenaudiobooks', hosts: null, pathPattern: null, fileType: null },
  fulllengthaudiobooks: { label: 'FullLengthAudiobooks', media: 'audiobook', method: 'direct', rpm: 8, rowSource: 'fulllengthaudiobooks', hosts: null, pathPattern: null, fileType: null },
  iamgoingtoread: { label: 'IamGoingToRead', media: 'audiobook', method: 'direct', rpm: 8, rowSource: 'iamgoingtoread', hosts: null, pathPattern: null, fileType: null },
  freemagazines: { label: 'FreeMagazines', media: 'magazine', method: 'direct', rpm: 8, rowSource: 'freemagazines', hosts: ['search.inkecho.duckdns.org'], pathPattern: '^/dl/magazine/[A-Za-z0-9]+[.]pdf$', fileType: 'pdf' }
};

export const RELEASE_BUILT_AT = '2026-11-02T00:00:00.000Z';
const V = '1.4.6';

export const PRESETS = [
  { file: 'all.json', id: 'shelfbridge-all-v1', name: 'ShelfBridge — Direct books and audiobook archives', version: V, language: 'en', contentType: 'all', contentTypes: ['ebook', 'audiobook'], downloadMethod: 'direct', routing: 'explicit', sources: ['libgenli', 'standardebooks', 'gutenberg', 'librivox'], limit: 100, threshold: 0.3, status: 'pilot', description: "English ebooks from LibGen, Standard Ebooks and Gutenberg, plus LibriVox audiobook archives. Downloads use the hosted backend.", compatNote: 'Direct files only, mixed ebook and audiobook. LibriVox rows are ZIP archives.' },
  { file: 'direct-ebooks.json', id: 'shared-library-direct-ebooks-v1', name: 'ShelfBridge — Direct Ebooks', version: V, language: 'en', contentType: 'ebook', contentTypes: ['ebook'], downloadMethod: 'direct', sources: ['libgenli', 'standardebooks', 'gutenberg'], limit: 80, threshold: 0.3, status: 'pilot', description: "English ebooks from LibGen, Standard Ebooks and Gutenberg. Downloads use the hosted backend.", compatNote: 'Direct files only. No TorBox or other debrid subscription required.' },
  { file: 'fast-ebooks.json', id: 'shelfbridge-fast-ebooks-v1', name: 'ShelfBridge — Fast Ebooks', version: V, language: 'en', contentType: 'ebook', contentTypes: ['ebook'], downloadMethod: 'direct', sources: ['libgenli'], limit: 80, threshold: 0.3, profile: 'fast', status: 'pilot', description: "English ebooks from LibGen, using the fast search profile.", compatNote: 'Direct files only. Fast search profile; fewer providers.' },
  { file: 'public-domain-ebooks.json', id: 'shelfbridge-public-domain-ebooks-v1', name: 'ShelfBridge — Public-domain Ebooks', version: V, language: 'en', contentType: 'ebook', contentTypes: ['ebook'], downloadMethod: 'direct', sources: ['standardebooks', 'gutenberg'], limit: 30, threshold: 0.4, status: 'pilot', description: "English ebooks from Standard Ebooks and Project Gutenberg.", compatNote: 'Direct files only.' },
  { file: 'ebooks-kindle.json', id: 'shelfbridge-ebooks-kindle-v1', name: 'ShelfBridge — Kindle formats', version: V, language: 'en', contentType: 'ebook', contentTypes: ['ebook'], downloadMethod: 'direct', sources: ['libgenli', 'standardebooks'], limit: 60, threshold: 0.35, format: 'kindle', status: 'pilot', description: "MOBI, AZW and AZW3 results for sideloading. Other ebook formats are excluded.", compatNote: 'Direct files only. MOBI/AZW/AZW3 exclusively.' },
  { file: 'ebooks-pdf.json', id: 'shelfbridge-ebooks-pdf-v1', name: 'ShelfBridge — PDF', version: V, language: 'en', contentType: 'ebook', contentTypes: ['ebook'], downloadMethod: 'direct', routing: 'explicit', sources: ['libgenli'], limit: 60, threshold: 0.35, format: 'pdf', status: 'pilot', description: "PDF results. Other ebook formats are excluded.", compatNote: 'Direct PDF files only.' },
  { file: 'ebooks-zlib.json', id: 'shelfbridge-ebooks-zlib-v1', name: 'ShelfBridge — Z-Library', version: V, routing: 'explicit', language: 'any', languageMode: 'any', contentType: 'ebook', contentTypes: ['ebook'], downloadMethod: 'direct', sources: ['zlib'], limit: 60, threshold: 0.4, status: 'pilot', description: 'Z-Library search and downloads through the hosted backend shared-access door.', compatNote: 'Direct downloads through the hosted backend.' },
  { file: 'ebooks-libgen.json', id: 'shelfbridge-ebooks-libgen-v1', name: 'ShelfBridge — LibGen', version: V, language: 'en', contentType: 'ebook', contentTypes: ['ebook'], downloadMethod: 'direct', sources: ['libgenli'], limit: 60, threshold: 0.4, status: 'pilot', description: "Search LibGen separately.", compatNote: 'Direct files only.' },
  { file: 'ebooks-standardebooks.json', id: 'shelfbridge-ebooks-standardebooks-v1', name: 'ShelfBridge — Standard Ebooks', version: V, language: 'en', contentType: 'ebook', contentTypes: ['ebook'], downloadMethod: 'direct', sources: ['standardebooks'], limit: 20, threshold: 0.45, status: 'pilot', description: "EPUB editions from Standard Ebooks.", compatNote: 'Direct EPUB files only.' },
  { file: 'ebooks-gutenberg.json', id: 'shelfbridge-ebooks-gutenberg-v1', name: 'ShelfBridge — Project Gutenberg', version: V, language: 'en', contentType: 'ebook', contentTypes: ['ebook'], downloadMethod: 'direct', sources: ['gutenberg'], limit: 20, threshold: 0.45, status: 'pilot', description: "EPUB editions from Project Gutenberg.", compatNote: 'Direct EPUB files only.' },
  { file: 'ebooks-es.json', id: 'shelfbridge-ebooks-es-v1', name: 'ShelfBridge — Ebooks (Spanish)', version: V, language: 'es', contentType: 'ebook', contentTypes: ['ebook'], downloadMethod: 'direct', sources: ['zlib', 'libgenli', 'standardebooks', 'gutenberg'], limit: 60, threshold: 0.3, status: 'candidate', description: 'Spanish-language ebooks from the configured direct sources. Strict Spanish; untranslated English editions excluded.', compatNote: 'Direct files only. Spanish only.' },
  { file: 'ebooks-fr.json', id: 'shelfbridge-ebooks-fr-v1', name: 'ShelfBridge — Ebooks (French)', version: V, language: 'fr', contentType: 'ebook', contentTypes: ['ebook'], downloadMethod: 'direct', sources: ['zlib', 'libgenli', 'standardebooks', 'gutenberg'], limit: 60, threshold: 0.3, status: 'candidate', description: 'French-language ebooks from the configured direct sources. Strict French; untranslated English editions excluded.', compatNote: 'Direct files only. French only.' },
  { file: 'ebooks-de.json', id: 'shelfbridge-ebooks-de-v1', name: 'ShelfBridge — Ebooks (German)', version: V, language: 'de', contentType: 'ebook', contentTypes: ['ebook'], downloadMethod: 'direct', sources: ['zlib', 'libgenli', 'standardebooks', 'gutenberg'], limit: 60, threshold: 0.3, status: 'candidate', description: 'German-language ebooks from the configured direct sources. Strict German; untranslated English editions excluded.', compatNote: 'Direct files only. German only.' },
  { file: 'ebooks-ro.json', id: 'shelfbridge-ebooks-ro-v1', name: 'ShelfBridge — Ebooks (Romanian)', version: V, language: 'ro', contentType: 'ebook', contentTypes: ['ebook'], downloadMethod: 'direct', sources: ['zlib', 'libgenli', 'standardebooks', 'gutenberg'], limit: 60, threshold: 0.3, status: 'candidate', description: 'Romanian-language ebooks across Z-Library and LibGen. Strict Romanian; other languages excluded.', compatNote: 'Direct files only. Romanian only. Coverage is thinner than English.' },
  { file: 'ebooks-ar.json', id: 'shelfbridge-ebooks-ar-v1', name: 'ShelfBridge — Ebooks (Arabic)', version: V, language: 'ar', contentType: 'ebook', contentTypes: ['ebook'], downloadMethod: 'direct', sources: ['zlib', 'libgenli', 'standardebooks', 'gutenberg'], limit: 60, threshold: 0.3, status: 'candidate', description: 'Arabic-language ebooks across Z-Library and LibGen. Strict Arabic; other languages excluded.', compatNote: 'Direct files only. Arabic only. Coverage varies by title.' },
  { file: 'ebooks-any.json', id: 'shelfbridge-ebooks-any-v1', name: 'ShelfBridge — Ebooks (Any language)', version: V, language: 'any', languageMode: 'any', contentType: 'ebook', contentTypes: ['ebook'], downloadMethod: 'direct', sources: ['zlib', 'libgenli', 'standardebooks', 'gutenberg'], limit: 80, threshold: 0.3, status: 'pilot', description: 'Direct ebooks with no language filter. Use when you want Romanian, Arabic, or mixed-language hits in one search.', compatNote: 'Direct files only. All languages.' },
  { file: 'audiobooks.json', routing: 'explicit', id: 'shared-library-audiobooks-v1', name: 'ShelfBridge — Audiobooks', version: V, language: 'en', contentType: 'audiobook', contentTypes: ['audiobook'], downloadMethod: 'torbox', sources: ['abb'], limit: 60, threshold: 0.3, status: 'pilot', description: 'English audiobook torrents from AudioBookBay.', compatNote: 'Magnet links and info hashes. The reader handles torrent resolution and downloads.' },
  { file: 'audiobooks-ro.json', routing: 'explicit', id: 'shelfbridge-audiobooks-ro-v1', name: 'ShelfBridge — Audiobooks (Romanian)', version: V, language: 'ro', contentType: 'audiobook', contentTypes: ['audiobook'], downloadMethod: 'torbox', sources: ['abb'], limit: 60, threshold: 0.3, status: 'candidate', description: 'Romanian audiobook torrents from AudioBookBay. Results require confirmed Romanian metadata.', compatNote: 'Magnet links and info hashes. The reader handles torrent resolution and downloads.' },
  { file: 'audiobooks-ar.json', routing: 'explicit', id: 'shelfbridge-audiobooks-ar-v1', name: 'ShelfBridge — Audiobooks (Arabic)', version: V, language: 'ar', contentType: 'audiobook', contentTypes: ['audiobook'], downloadMethod: 'torbox', sources: ['abb'], limit: 60, threshold: 0.3, status: 'candidate', description: 'Arabic audiobook torrents from AudioBookBay. Results require confirmed Arabic metadata.', compatNote: 'Magnet links and info hashes. The reader handles torrent resolution and downloads.' },
  { file: 'audiobooks-any.json', routing: 'explicit', id: 'shelfbridge-audiobooks-any-v1', name: 'ShelfBridge — Audiobooks (Any language)', version: V, language: 'any', languageMode: 'any', contentType: 'audiobook', contentTypes: ['audiobook'], downloadMethod: 'torbox', sources: ['abb', 'knaben'], limit: 80, threshold: 0.3, status: 'pilot', description: 'Audiobook torrents from AudioBookBay and Knaben, with no language filter.', compatNote: 'Magnet links and info hashes. The reader handles torrent resolution and downloads.' },
  { file: 'fast-audiobooks.json', id: 'shelfbridge-fast-audiobooks-v1', name: 'ShelfBridge — Fast Audiobooks', version: V, language: 'en', contentType: 'audiobook', contentTypes: ['audiobook'], downloadMethod: 'torbox', sources: ['abb'], limit: 40, threshold: 0.35, profile: 'fast', status: 'pilot', description: "AudioBookBay using the fast search profile. A torrent resolver is required.", compatNote: 'Torrent results only. TorBox or compatible resolver required.' },
  { file: 'audiobooks-abb.json', id: 'shelfbridge-audiobooks-abb-v1', name: 'ShelfBridge — AudioBookBay', version: V, routing: 'explicit', language: 'any', languageMode: 'any', contentType: 'audiobook', contentTypes: ['audiobook'], downloadMethod: 'torbox', sources: ['abb'], limit: 40, threshold: 0.4, status: 'pilot', description: "AudioBookBay torrent results, with available size and swarm metadata.", compatNote: 'Torrent results only. Resolver required.' },
  { file: 'audiobooks-m4b.json', id: 'shelfbridge-audiobooks-m4b-v1', name: 'ShelfBridge — M4B Audiobooks', version: V, language: 'en', contentType: 'audiobook', contentTypes: ['audiobook'], downloadMethod: 'torbox', sources: ['abb'], limit: 40, threshold: 0.4, format: 'm4b', status: 'pilot', description: "M4B audiobook torrent results. A resolver is required; chapter metadata depends on the file.", compatNote: 'Torrent results only. M4B exclusively.' },
  { file: 'audiobooks-atmos-m4b.json', id: 'shelfbridge-audiobooks-atmos-m4b-v1', name: 'ShelfBridge — Dolby Atmos M4B', version: V, language: 'en', contentType: 'audiobook', contentTypes: ['audiobook'], downloadMethod: 'torbox', sources: ['abb'], limit: 80, threshold: 0.35, format: 'm4b', audioFormat: 'dolby-atmos', audioVerification: 'source', status: 'pilot', requestTimeout: 30000, description: 'Dolby Atmos spatial audiobooks as M4B from AudioBookBay (source-reported Atmos labels). Needs TorBox (or compatible debrid) and an Atmos-capable player/headphones.', compatNote: 'Torrent results only. Source-reported Dolby Atmos M4B. Resolver required.' },
  { file: 'audiobooks-full-cast.json', id: 'shelfbridge-audiobooks-full-cast-v1', name: 'ShelfBridge — Full-Cast Audiobooks', version: V, language: 'en', contentType: 'audiobook', contentTypes: ['audiobook'], downloadMethod: 'torbox', sources: ['abb'], limit: 40, threshold: 0.4, status: 'pilot', requestTimeout: 30000, requireTag: 'full-cast', description: 'Full-cast and dramatized audiobook editions from AudioBookBay — title-declared multi-voice productions only (GraphicAudio-style full casts, BBC radio dramas). A torrent resolver is required.', compatNote: 'Torrent results only. Title-declared full-cast editions; resolver required.' },
  { file: 'librivox-audiobooks.json', id: 'shelfbridge-librivox-audiobooks-v1', name: 'ShelfBridge — LibriVox Audiobook Archives', version: V, language: 'en', contentType: 'audiobook', contentTypes: ['audiobook'], downloadMethod: 'direct', sources: ['librivox'], limit: 20, threshold: 0.45, status: 'pilot', description: 'Public-domain LibriVox audiobooks as ZIP bundles. Requires extraction; not a single playable stream. No TorBox required.', compatNote: 'Direct ZIP archives only. Extraction required.' },
  { file: 'magazines.json', routing: 'explicit', id: 'shelfbridge-magazines-v1', name: 'ShelfBridge — Magazines', version: V, language: 'any', contentType: 'magazine', contentTypes: ['magazine'], downloadMethod: 'direct', sources: ['freemagazines'], limit: 40, threshold: 0.4, status: 'pilot', description: 'PDF magazines served through the hosted download route. Language is not reported by the source.', compatNote: 'Direct PDF files only. No account required.' },
  { file: 'manga.json', routing: 'explicit', id: 'shelfbridge-manga-v1', name: 'ShelfBridge — Manga', version: V, language: 'en', contentType: 'manga', contentTypes: ['manga'], downloadMethod: 'torbox', sources: ['nyaa'], limit: 60, threshold: 0.3, status: 'pilot', comicShelf: 'manga', requestTimeout: 30000, description: 'Manga, manhwa and manhua as CBZ/CBR torrents from Nyaa Literature. Needs TorBox (or compatible debrid) and a comic reader.', compatNote: 'Torrent CBZ/CBR. TorBox or compatible resolver required.' },
  { file: 'comics.json', routing: 'explicit', id: 'shelfbridge-comics-v1', name: 'ShelfBridge — Comics', version: V, language: 'en', contentType: 'comic', contentTypes: ['comic'], downloadMethod: 'direct', sources: ['getcomics'], limit: 60, threshold: 0.3, status: 'pilot', comicShelf: 'comics', requestTimeout: 120000, description: "Complete available GetComics search catalog, including issues and collected volumes. A comic reader is required.", compatNote: 'Direct GetComics /dls/ links. Comic reader required.' },
  { file: 'comics-manga.json', routing: 'explicit', id: 'shelfbridge-comics-manga-v1', name: 'ShelfBridge — Comics + Manga', version: V, language: 'en', contentType: 'comic', contentTypes: ['comic', 'manga'], downloadMethod: 'torbox', sources: ['nyaa'], limit: 80, threshold: 0.3, status: 'pilot', comicShelf: 'both', requestTimeout: 30000, description: 'Comics and manga torrents from Nyaa. Import comics.json too if you want GetComics direct issues.', compatNote: 'Torrent CBZ/CBR. TorBox or compatible resolver required.' },
  { file: 'ebooks-dbooks.json', id: 'shelfbridge-ebooks-dbooks-v1', name: 'ShelfBridge — DBooks', version: V, language: 'any', contentType: 'ebook', contentTypes: ['ebook'], downloadMethod: 'direct', sources: ['dbooks'], limit: 40, threshold: 0.4, routing: 'explicit', status: 'pilot', description: 'Open-access technical books from DBooks. Upstream language labels are unavailable.', compatNote: 'Direct files only.' },
  { file: 'audiobooks-golden.json', id: 'shelfbridge-audiobooks-golden-v1', name: 'ShelfBridge — Golden Audiobooks', version: V, language: 'any', contentType: 'audiobook', contentTypes: ['audiobook'], downloadMethod: 'direct', routing: 'explicit', sources: ['goldenaudiobooks'], limit: 40, threshold: 0.4, status: 'candidate', description: 'GoldenAudiobooks chapter ZIP archives. Search and archive headers verified; full transfers remain unverified. Language labels are unavailable.', compatNote: 'Direct files only.' },
  { file: 'audiobooks-fulllength.json', id: 'shelfbridge-audiobooks-fulllength-v1', name: 'ShelfBridge — FullLengthAudiobooks', version: V, language: 'any', contentType: 'audiobook', contentTypes: ['audiobook'], downloadMethod: 'direct', sources: ['fulllengthaudiobooks'], limit: 40, threshold: 0.4, routing: 'explicit', status: 'pilot', description: 'FullLengthAudiobooks chapters packaged as ZIP archives. Source language labels are unavailable.', compatNote: 'Direct files only.' },
  { file: 'audiobooks-iamgoingtoread.json', id: 'shelfbridge-audiobooks-iamgoingtoread-v1', name: 'ShelfBridge — IamGoingToRead', version: V, language: 'any', contentType: 'audiobook', contentTypes: ['audiobook'], downloadMethod: 'direct', routing: 'explicit', sources: ['iamgoingtoread'], limit: 8, threshold: 0.4, status: 'candidate', description: 'Full-length M4B audiobooks from IamGoingToRead. Single-file direct downloads with signed links; the community file hosts carry no uptime guarantee.', compatNote: 'Direct files only.' },
];

// Additional views over existing backend providers.
const variants = [
  ['best-manga.json','manga.json',{name:'ShelfBridge — Best Manga',sources:['tcbscans','mangapill','comick'],downloadMethod:'direct',profile:'fast',routing:'explicit',language:'any',requestTimeout:45000,description:'Recent CBZ chapters from TCB Scans, MangaPill and Comick. Fast search profile.',compatNote:'Direct CBZ chapters. Real-Debrid and TorBox are available service options. English chapter sources.'}],
 ['best-comics.json','comics-manga.json',{name:'ShelfBridge — Best Comics',sources:['getcomics'],downloadMethod:'direct',comicShelf:'comics',profile:'fast',routing:'explicit',language:'any',requestTimeout:120000,description:'Complete available GetComics search catalog, including issues and collected volumes.',compatNote:'Direct comic files. Real-Debrid and TorBox are available service options. Comic reader required.'}],
 ['best-audiobooks.json','audiobooks.json',{name:'ShelfBridge — Best Audiobooks',sources:['abb','knaben'],profile:'fast',routing:'explicit',language:'any',requestTimeout:45000,description:'Audiobook torrents from AudioBookBay and Knaben. Fast search profile.',compatNote:'Real-Debrid or TorBox resolves torrents. Check narrator, edition and language.'}],
 ['best-ebooks.json','direct-ebooks.json',{name:'ShelfBridge — Best Ebooks',sources:['torrentcsv','knaben'],downloadMethod:'torbox',profile:'fast',routing:'explicit',language:'any',requestTimeout:45000,description:'Ebook torrents from TorrentCSV and Knaben. Fast search profile.',compatNote:'Real-Debrid or TorBox resolves torrents. Check edition, format and language.'}],
 ['manga-mangapill.json','manga.json',{name:'ShelfBridge — MangaPill',sources:['mangapill'],downloadMethod:'direct',routing:'explicit',description:'MangaPill English manga chapters as CBZ files. Returns the complete available chapter list.',compatNote:'Direct CBZ chapters. Comic reader required.'}],
 ['manga-mangapark.json','manga.json',{name:'ShelfBridge — MangaPark (18+)',sources:['mangapark'],downloadMethod:'direct',routing:'explicit',description:'MangaPark (mangapark.tv) manhwa chapters as CBZ files. Adult catalogue, mostly 18+ BL. Returns the complete available chapter list.',compatNote:'Direct CBZ chapters. Comic reader required. Adult content.'}],
 ['manga-tcbscans.json','manga.json',{name:'ShelfBridge — TCB Scans',sources:['tcbscans'],downloadMethod:'direct',routing:'explicit',description:'TCB Scans English manga chapters as CBZ files. Returns the complete available chapter list.',compatNote:'Direct CBZ chapters. Comic reader required.'}],
 ['manga-nyaa.json','manga.json',{name:'ShelfBridge — Nyaa Manga',sources:['nyaa'],routing:'explicit',description:'Manga torrents from Nyaa Literature. The reader app resolves magnets.'}],
 ['ebooks-torrents.json','ebooks-libgen.json',{name:'ShelfBridge — EPUB Torrents',sources:['torrentcsv','knaben'],downloadMethod:'torbox',language:'any',format:'epub',routing:'explicit',description:'EPUB torrent results from TorrentCSV and Knaben. Check the edition and language.'}],
  ['manga-mangadex.json','manga.json',{name:'ShelfBridge — MangaDex',sources:['mangadex'],downloadMethod:'direct',routing:'explicit',description:'English MangaDex chapters packaged as CBZ files. Returns the complete available chapter list.',compatNote:'Direct CBZ chapters. A comic reader is required.'}],
  ['manga-comick.json','manga.json',{name:'ShelfBridge — Comick',sources:['comick'],downloadMethod:'direct',routing:'explicit',description:'English Comick chapters packaged as CBZ files. Returns the complete available chapter list.',compatNote:'Direct CBZ chapters. A comic reader is required.'}],
  ['manga-weebcentral.json','manga.json',{name:'ShelfBridge — WeebCentral',sources:['weebcentral'],downloadMethod:'direct',routing:'explicit',description:'English WeebCentral manga chapters packaged as CBZ files. Returns the complete available chapter list.',compatNote:'Direct CBZ chapters. A comic reader is required.'}],
  ['ebooks-torrentcsv.json', 'ebooks-libgen.json', {
    name: 'ShelfBridge — TorrentCSV EPUBs', sources: ['torrentcsv'], downloadMethod: 'torbox', routing: 'explicit', language: 'any', languageMode: 'any', format: 'epub',
    description: 'EPUB torrents from TorrentCSV. Language is not reported by the source.',
    compatNote: 'The reader app resolves the torrent. Check the edition and language.'
  }],
  ['ebooks-nyaa.json', 'ebooks-libgen.json', {
    name: 'ShelfBridge — Nyaa Light Novels', sources: ['nyaa'], downloadMethod: 'torbox', routing: 'explicit', language: 'any', languageMode: 'any', format: 'epub',
    description: 'EPUB torrents from Nyaa’s English-translated literature category.',
    compatNote: 'The reader app resolves the torrent. EPUB results only.'
  }],
  ['ebooks-epub.json', 'direct-ebooks.json', {
    name: 'ShelfBridge — EPUB Ebooks', format: 'epub',
    sources: ['standardebooks','gutenberg'],
    description: 'English EPUB editions from Standard Ebooks and Project Gutenberg.',
    compatNote: 'Direct EPUB files. No torrent resolver required.'
  }],
  ['public-domain-all.json', 'all.json', {
    name: 'ShelfBridge — Public-domain Books and Audio',
    sources: ['standardebooks','gutenberg','librivox'],
    description: 'English ebooks from Standard Ebooks and Gutenberg, plus LibriVox audiobook archives.',
    compatNote: 'LibriVox results are ZIP archives and require extraction.'
  }],
  ['public-domain-ebooks-any.json', 'public-domain-ebooks.json', {
    name: 'ShelfBridge — Public-domain Ebooks, Any Language', language: 'any', languageMode: 'any',
    description: 'Standard Ebooks and Gutenberg with no language restriction.',
    compatNote: 'Direct EPUB files. Language availability depends on the catalog.'
  }],
  ['ebooks-knaben.json', 'ebooks-libgen.json', {
    name: 'ShelfBridge — Knaben Ebooks', sources: ['knaben'], downloadMethod: 'torbox', language: 'any', languageMode: 'any',
    description: 'Ebook torrent results from Knaben. All languages; upstream language labels are often missing.',
    compatNote: 'Requires a torrent resolver. Verify the language before downloading.'
  }],
  ['ebooks-ru.json', 'ebooks-ro.json', {
    name: 'ShelfBridge — Ebooks (Russian)', language: 'ru', routing: 'explicit',
    sources: ['zlib'], format: 'epub', limit: 20,
    description: "Russian EPUB search across Z-Library.",
    compatNote: 'Direct EPUB downloads. Availability depends on the source.'
  }],
  ['audiobooks-ru.json', 'audiobooks-ro.json', {
    name: 'ShelfBridge — Audiobooks (Russian)', language: 'ru', sources: ['rutor'],
    description: 'Russian audiobook torrents from RuTor.',
    compatNote: 'Requires TorBox or Real-Debrid. Availability depends on the swarm or resolver cache.'
  }],
  ['audiobooks-extto.json', 'audiobooks-abb.json', {
    name: 'ShelfBridge — EXT Torrents', sources: ['extto'],
    description: 'Search the EXT Torrents Books category through Prowlarr.',
    compatNote: 'Torrent results. Requires a torrent resolver.'
  }],
  ['audiobooks-knaben.json', 'audiobooks-abb.json', {
    name: 'ShelfBridge — Knaben Audiobooks', sources: ['knaben'], language: 'any', languageMode: 'any',
    description: 'Audiobook torrent results from Knaben. All languages; upstream language labels are often missing.',
    compatNote: 'Requires a torrent resolver. Verify the language before downloading.'
  }],
  ['comics-knaben.json', 'comics-manga.json', {
    name: 'ShelfBridge — Knaben Comics and Manga', sources: ['knaben'], language: 'any', languageMode: 'any',
    description: 'Comic and manga torrent results from Knaben, without a language restriction.',
    compatNote: 'Requires a torrent resolver and support for the resolved comic format.'
  }]
];
for (const [file, base, overrides] of variants) {
  const template = PRESETS.find(p => p.file === base);
  if (!template) throw new Error('Missing base preset: ' + base);
  PRESETS.push({ ...template, ...overrides, file, id: 'shelfbridge-' + file.replace(/\.json$/, '') + '-v1' });
}
