// Optional preflight for the static Pages deployment. No dependencies or network calls.
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';
import { runInNewContext } from 'node:vm';

const dist = fileURLToPath(new URL('../dist/', import.meta.url));
const read = path => readFileSync(join(dist, path), 'utf8');
const inventory = new Map();
function inspect(dir = '') {
  for (const entry of readdirSync(join(dist, dir), {withFileTypes: true})) {
    const name = dir + entry.name;
    assert(!entry.isSymbolicLink() && !entry.name.startsWith('.'), 'Unexpected entry ' + name);
    if (entry.isDirectory()) { inspect(name + '/'); continue; }
    assert(entry.isFile());
    assert(/^(?:_headers|[\w/-]+\.(?:txt|html|js|css|svg|vtt|png|jpg|webp|mp4|pdf))$/.test(name), 'Unexpected file ' + name);
    assert(!name.endsWith('_worker.js'), 'A Worker is not part of this deployment');
    const size = statSync(join(dist, name)).size;
    assert(size > 0 && size <= 25 * 1024 * 1024, 'File empty or larger than 25 MiB: ' + name);
    inventory.set(name, size);
    if (name.endsWith('.js')) execFileSync(process.execPath, ['--check', join(dist, name)]);
  }
}
inspect();
assert(inventory.size <= 20000, 'Exceeded Pages Free file limit');
const refs = new Set(['index.html', '404.html', 'robots.txt', '_headers']);
function local(url) {
  if (/^(#|https:\/\/|mailto:)/.test(url)) return;
  const path = url.split(/[?#]/)[0].replace(/^\/+/, '') || 'index.html';
  refs.add(path);
}
for (const path of ['index.html','404.html','site.js']) {
  for (const [,url] of read(path).matchAll(/\b(?:href|src|poster)="([^"]+)"/g)) {
    if (!url.includes("'")) local(url);
  }
}
for (const [,url] of read('style.css').matchAll(/url\(['"]?([^)'"]+)['"]?\)/g)) local(url);
const projects = runInNewContext(read('projects.js') + '\nprojects', {}, {timeout: 1000});
assert(projects.length > 0);
const slugs = new Set();
for (const project of projects) {
  assert(/^[a-z0-9-]+$/.test(project.slug) && !slugs.has(project.slug), 'Invalid or repeated project ' + project.slug);
  slugs.add(project.slug);
  for (const [file, alt, width, height] of [project.cover, ...project.groups.flatMap(g => g.images)]) {
    assert(alt && width > 0 && height > 0, 'Missing image metadata: ' + file);
    local('assets/' + file);
  }
}
for (const [_,slug] of read('index.html').matchAll(/href="#projects\/([^"]+)"/g)) assert(slugs.has(slug), 'Missing project ' + slug);
for (const url of refs) assert(inventory.has(url), 'Missing file or wrong letter case: ' + url);
for (const file of inventory.keys()) assert(refs.has(file), 'Unused file: ' + file);
const pdf = read('index.html').match(/href="([^"]+\.pdf)" download/)[1];
assert(read('_headers').includes('/' + pdf + '\n'), 'Check the PDF download path in _headers');
const bytes = readFileSync(join(dist,pdf));
assert(bytes.subarray(0,5).toString() === '%PDF-' && bytes.subarray(-128).includes('%%EOF'), 'Invalid PDF');
assert(read('assets/white-tower-en.vtt').startsWith('WEBVTT'));
assert(readFileSync(join(dist,'assets/white-tower.mp4')).subarray(4,8).toString() === 'ftyp');
const [file,size] = [...inventory].sort((a,b) => b[1] - a[1])[0];
const mib = v => (v/1048576).toFixed(2) + ' MiB';
console.log('PASS', projects.length, 'projects,', inventory.size, 'files,', mib([...inventory.values()].reduce((a,b)=>a+b,0)));
console.log('Largest file:', file, mib(size));
