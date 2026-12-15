// Optional preflight for GitHub Pages. No dependencies or network calls.
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';
import { runInNewContext } from 'node:vm';

const docs = fileURLToPath(new URL('../docs/', import.meta.url));
const read = path => readFileSync(join(docs, path), 'utf8');
const inventory = new Map();
function inspect(dir = '') {
  for (const entry of readdirSync(join(docs, dir), {withFileTypes: true})) {
    const name = dir + entry.name;
    assert(!entry.isSymbolicLink() && (name === '.nojekyll' || !entry.name.startsWith('.')), 'Unexpected entry ' + name);
    if (entry.isDirectory()) { inspect(name + '/'); continue; }
    assert(entry.isFile());
    assert(/^(?:CNAME|\.nojekyll|favicon\.ico|[\w/-]+\.(?:txt|html|js|css|svg|vtt|png|jpg|webp|mp4|pdf))$/.test(name), 'Unexpected file ' + name);
    const size = statSync(join(docs, name)).size;
    if (name === '.nojekyll') assert.equal(size, 0, 'Keep docs/.nojekyll empty');
    else assert(size > 0 && size <= 100 * 1024 * 1024, 'File empty or larger than 100 MiB: ' + name);
    inventory.set(name, size);
    if (name.endsWith('.js')) execFileSync(process.execPath, ['--check', join(docs, name)]);
  }
}
inspect();
const total = [...inventory.values()].reduce((a,b) => a+b, 0);
assert(total <= 1_000_000_000, 'Site exceeds 1 GB');
const domain = 'arisvelonis.com';
assert.equal(read('CNAME').trim(), domain, 'CNAME must contain just the production hostname');
const index = read('index.html');
const origin = 'https://' + domain + '/';
assert(index.includes('rel="canonical" href="' + origin + '"'), 'Canonical URL mismatch');
assert(index.includes('property="og:url" content="' + origin + '"'), 'Open Graph URL mismatch');
const refs = new Set(['index.html', '404.html', 'robots.txt', 'CNAME', '.nojekyll']);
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
assert.equal(projects[0]?.slug, 'the-names-we-pass', 'The documentary series leads the portfolio');
assert(index.includes('href="#projects/' + projects[0].slug + '"'), 'Home must link to the featured project');
const [series, ...designs] = projects;
assert(index.includes('id="graphic-design"') && index.includes('href="#graphic-design"'), 'Missing design catalogue');
assert(designs.every(project => !project.films && !project.independent));
assert.equal(series.films.length, 3, 'Expected three selected films');
assert.equal(new Set(series.films.map(film => film.youtube)).size, series.films.length);
assert.equal(new Set(series.films.map(film => film.id)).size, series.films.length);
for (const film of series.films) {
  assert(/^[a-z0-9-]+$/.test(film.id) && /^[a-zA-Z0-9_-]{11}$/.test(film.youtube));
  assert(film.method && film.note && film.topic && film.title && film.duration);
  const clip = 'assets/' + film.id + '.mp4', captions = 'assets/' + film.id + '-en.vtt';
  local(clip);
  local(captions);
  local('assets/' + film.poster);
  assert.equal(film.stills.length, 2, 'AI keyframes for ' + film.id);
  for (const [file, alt, width, height] of film.stills) {
    assert(alt && width > 0 && height > 0);
    local('assets/' + file);
  }
  assert(read(captions).startsWith('WEBVTT') && read(captions).includes(' --> '));
  const media = readFileSync(join(docs, clip));
  assert(media.subarray(4,8).toString() === 'ftyp' && media.includes('avc1'), 'Expected H.264 MP4');
  assert(media.indexOf('moov') > 0 && media.indexOf('moov') < media.indexOf('mdat'), 'MP4 needs fast start');
}
const slugs = new Set();
for (const project of projects) {
  assert(/^[a-z0-9-]+$/.test(project.slug) && !slugs.has(project.slug), 'Invalid or repeated project ' + project.slug);
  slugs.add(project.slug);
  for (const group of project.groups) {
    if (group.captions) assert.equal(group.images.length, group.captions.length, 'Caption count mismatch');
  }
  for (const [file, alt, width, height] of [project.cover, ...project.groups.flatMap(g => g.images)]) {
    assert(alt && width > 0 && height > 0, 'Missing image metadata: ' + file);
    local('assets/' + file);
  }
}
for (const [_,slug] of read('index.html').matchAll(/href="#projects\/([^"]+)"/g)) assert(slugs.has(slug), 'Missing project ' + slug);
for (const url of refs) assert(inventory.has(url), 'Missing file or wrong letter case: ' + url);
for (const file of inventory.keys()) assert(refs.has(file), 'Unused file: ' + file);
const downloads = [...index.matchAll(/href="([^"]+\.pdf)" download/g)];
assert.equal(downloads.length, 1, 'Expected one portfolio download');
const pdf = downloads[0][1];
assert(inventory.has(pdf), 'Missing PDF download');
const bytes = readFileSync(join(docs,pdf));
assert(bytes.subarray(0,5).toString() === '%PDF-' && bytes.subarray(-128).includes('%%EOF'), 'Invalid PDF');
const [file,size] = [...inventory].sort((a,b) => b[1] - a[1])[0];
const mib = v => (v/1048576).toFixed(2) + ' MiB';
console.log('PASS', projects.length, 'projects,', inventory.size, 'files,', mib(total));
console.log('Largest file:', file, mib(size));
