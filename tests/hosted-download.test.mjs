import test from 'node:test';
import assert from 'node:assert/strict';
import {reviewedUrl} from '../lib/download-check.mjs';
test('reviews exact hosted MD5 file routes for supported providers',()=>{
 for(const source of ['annas','zlib','libgenli']) assert.equal(reviewedUrl('https://search.inkecho.duckdns.org/dl/md5/58353a826a5fd2bec2c4473af57bacf9.pdf',source,{filePath:true}).hostname,'search.inkecho.duckdns.org');
});
test('does not trust arbitrary hosted paths',()=>{
 assert.throws(()=>reviewedUrl('https://search.inkecho.duckdns.org/admin','annas',{filePath:true}));
});
test('trusts the first-party Standard Ebooks proxy route only for standardebooks',()=>{
 const u='https://search.inkecho.duckdns.org/dl/standardebooks/jane-austen/pride-and-prejudice/downloads/p-and-p.epub';
 assert.equal(reviewedUrl(u,'standardebooks',{filePath:true}).hostname,'search.inkecho.duckdns.org');
 assert.throws(()=>reviewedUrl(u,'libgenli',{filePath:true}));
 assert.throws(()=>reviewedUrl('https://search.inkecho.duckdns.org/dl/standardebooks/../../etc/passwd','standardebooks',{filePath:true}));
 assert.throws(()=>reviewedUrl('https://search.inkecho.duckdns.org/dl/standardebooks/a b.epub?x=1','standardebooks',{filePath:true}));
});
