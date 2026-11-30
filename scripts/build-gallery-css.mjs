// Builds the purged Tailwind stylesheet for the 3D gallery (replaces the cdn.tailwindcss.com runtime).
import { mkdirSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import path from 'node:path';

mkdirSync('scratch', { recursive: true });
writeFileSync('scratch/tw-input.css', '@tailwind base;\n@tailwind components;\n@tailwind utilities;\n');
writeFileSync('scratch/tailwind.config.cjs', "module.exports = { content: ['./src/templates/gallery-3d.mjs'], theme: { extend: {} }, plugins: [] };\n");
const bin = path.join('node_modules', 'tailwindcss', 'lib', 'cli.js');
execFileSync(process.execPath, [bin, '-c', 'scratch/tailwind.config.cjs', '-i', 'scratch/tw-input.css', '-o', 'public/gallery.css', '--minify'], { stdio: 'inherit' });
console.log('Built public/gallery.css');
