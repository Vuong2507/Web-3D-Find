import sharp from 'sharp';
import { readdir, mkdir } from 'fs/promises';
import { existsSync } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const publicDir = path.join(__dirname, '..', 'public');

const pngFiles = (await readdir(publicDir)).filter(f => f.endsWith('.png'));

console.log(`Found ${pngFiles.length} PNG files. Converting to WebP...\n`);

for (const file of pngFiles) {
  const input = path.join(publicDir, file);
  const output = path.join(publicDir, file.replace('.png', '.webp'));

  const before = (await import('fs')).statSync(input).size;
  await sharp(input).webp({ quality: 82 }).toFile(output);
  const after = (await import('fs')).statSync(output).size;

  const saved = (((before - after) / before) * 100).toFixed(1);
  console.log(`  ${file} → ${file.replace('.png', '.webp')}  |  ${(before/1024).toFixed(0)} KB → ${(after/1024).toFixed(0)} KB  (-${saved}%)`);
}

console.log('\nDone. PNG files are kept as fallback.');
