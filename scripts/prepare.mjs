import { readFileSync, writeFileSync, readdirSync } from 'fs';
import { join } from 'path';
const dir = 'src/app-parts';
const files = readdirSync(dir).filter(f => f.startsWith('part') && f.endsWith('.txt')).sort((a,b) => {
  const na = parseInt(a.replace(/\D/g,''), 10);
  const nb = parseInt(b.replace(/\D/g,''), 10);
  return na - nb;
});
const body = files.map(f => readFileSync(join(dir, f), 'utf8')).join('');
writeFileSync('src/App.tsx', body);
console.log('Assembled src/App.tsx from', files.length, 'parts (', body.length, 'chars)');
