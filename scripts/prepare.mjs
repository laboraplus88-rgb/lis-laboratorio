import { readFileSync, writeFileSync, readdirSync, existsSync } from 'fs';
import { join } from 'path';
import { inflateSync, gunzipSync } from 'zlib';

const zlibDir = 'src/app-zlib';
if (existsSync(zlibDir)) {
  const files = readdirSync(zlibDir)
    .filter((f) => f.startsWith('z') && f.endsWith('.txt'))
    .sort((a, b) => parseInt(a.replace(/\D/g, ''), 10) - parseInt(b.replace(/\D/g, ''), 10));
  if (files.length) {
    const b64 = files.map((f) => readFileSync(join(zlibDir, f), 'utf8')).join('');
    const out = inflateSync(Buffer.from(b64, 'base64'));
    writeFileSync('src/App.tsx', out);
    console.log('Inflated src/App.tsx', out.length, 'bytes from', files.length, 'zlib parts');
    process.exit(0);
  }
}

const partsDir = 'src/app-parts';
if (existsSync(partsDir)) {
  const files = readdirSync(partsDir)
    .filter((f) => f.startsWith('part') && f.endsWith('.txt'))
    .sort((a, b) => parseInt(a.replace(/\D/g, ''), 10) - parseInt(b.replace(/\D/g, ''), 10));
  if (files.length) {
    const body = files.map((f) => readFileSync(join(partsDir, f), 'utf8')).join('');
    writeFileSync('src/App.tsx', body);
    console.log('Assembled src/App.tsx from', files.length, 'text parts');
    process.exit(0);
  }
}

if (existsSync('src/App.tsx') && readFileSync('src/App.tsx', 'utf8').length > 1000) {
  console.log('src/App.tsx already present');
  process.exit(0);
}

console.error('ERROR: no App source parts found. Upload src/App.tsx or src/app-zlib/z*.txt');
process.exit(1);
