// Replaces <i data-lucide="name" class="..."></i> with inline SVG (no lucide runtime, no unpkg request).
import { readFileSync } from 'node:fs';

const cache = new Map();
function inner(name) {
  if (!cache.has(name)) {
    const svg = readFileSync(new URL(`../node_modules/lucide-static/icons/${name}.svg`, import.meta.url), 'utf8');
    cache.set(name, svg.replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '').trim());
  }
  return cache.get(name);
}

export function inlineLucide(html) {
  return html.replace(/<i data-lucide="([a-z0-9-]+)"(?: class="([^"]*)")?><\/i>/g, (_, name, cls = '') =>
    `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${inner(name)}</svg>`);
}
