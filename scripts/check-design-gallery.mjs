import assert from "node:assert/strict";
import { access, readFile, stat } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const read = (path) => readFile(resolve(root, path), "utf8");
const rootGallery3d = await read("index.html");
const gallery2d = await read("editions/index.html");
const currentHome = await read("portfolio/index.html");
const manifest = await read("src/templates/design-gallery.mjs");
const gallery3dTemplate = await read("src/templates/gallery-3d.mjs");
const archiveBuilder = await read("scripts/archive-designs.mjs");
const entries = [
  ["living-ribbon", "portfolio/index.html", "./portfolio/", "../portfolio/"],
  [
    "cinematic-sculpture",
    "public/designs/cinematic-sculpture/index.html",
    "./designs/cinematic-sculpture/",
    "../designs/cinematic-sculpture/",
  ],
  [
    "project-showcase",
    "public/designs/project-showcase/index.html",
    "./designs/project-showcase/",
    "../designs/project-showcase/",
  ],
  [
    "glass-systems",
    "public/designs/glass-systems/index.html",
    "./designs/glass-systems/",
    "../designs/glass-systems/",
  ],
  [
    "original-neon",
    "public/designs/original-neon/index.html",
    "./designs/original-neon/",
    "../designs/original-neon/",
  ],
];

// Validate 3D Archive Gallery root landing page
assert.match(rootGallery3d, /id="canvas-container"/);
assert.match(rootGallery3d, /id="css3d-container"/);
assert.match(rootGallery3d, /THREE\.NoBlending/);
assert.match(rootGallery3d, /createBookmatchedMarbleSet/);
assert.match(rootGallery3d, /MirroredRepeatWrapping/);
assert.match(rootGallery3d, /\.\/textures\/rose-agate-gold\.webp/);
assert.match(rootGallery3d, /\.\/textures\/rose-gold-silk\.webp/);
assert.doesNotMatch(rootGallery3d, /cdn\.tailwindcss\.com/);
assert.doesNotMatch(rootGallery3d, /unpkg\.com\/lucide/);
assert.doesNotMatch(rootGallery3d, /user-scalable=no/);
assert.match(rootGallery3d, /role="application"/);
assert.match(rootGallery3d, /id="gallery-tw"/);
assert.match(rootGallery3d, /\.\/vendor\/three\.r128\.min\.js/);
assert.match(rootGallery3d, /const MAX_LIVE_WALLS =/);
assert.match(rootGallery3d, /const QUALITY_TIER =/);
assert.match(rootGallery3d, /createDichroicMaterial/);
assert.match(rootGallery3d, /createVolumetricRayMaterial/);
assert.doesNotMatch(rootGallery3d, /btn-toggle-palette/);
assert.match(rootGallery3d, /const isLocalHost =/);
assert.match(rootGallery3d, /if \(!isLocalHost\) return;/);
assert.match(rootGallery3d, /if \(editBtn\) editBtn\.remove\(\);/);
assert.match(rootGallery3d, /if \(editForm\) editForm\.remove\(\);/);
assert.match(rootGallery3d, /id="btn-marble-theme"/);
assert.match(rootGallery3d, /id="theme-popover"/);
assert.match(rootGallery3d, /const themeTextureCache =/);
assert.match(rootGallery3d, /portfolio_gallery_theme_v1/);
assert.doesNotMatch(rootGallery3d, /themeBtnEl\.remove\(\)/);
await access(resolve(root, "public/textures/rose-agate-gold.webp"));
await access(resolve(root, "public/textures/rose-gold-silk.webp"));
await access(resolve(root, "public/gallery.css"));
await access(resolve(root, "public/vendor/three.r128.min.js"));
for (const edId of ["ed-01", "ed-02", "ed-03", "ed-04", "ed-05", "ed-06"]) {
  await access(resolve(root, `public/posters/${edId}.webp`));
}
assert.match(rootGallery3d, /\.\/portfolio\/\?preview=1/);
assert.match(rootGallery3d, /\.\/projects\/chronos\//);
assert.match(rootGallery3d, /requestPointerLock/);
assert.match(rootGallery3d, /pointerlockchange/);
assert.match(rootGallery3d, /ev\.movementX/);
assert.match(rootGallery3d, /href="\.\/editions\/"/);
assert.match(rootGallery3d, /const monumentTex = createMonumentTexture\(\)/);
assert.match(rootGallery3d, /oldScreenTex\.dispose\(\)/);
assert.match(rootGallery3d, /const forwardVec = new THREE\.Vector3\(\)/);
assert.match(rootGallery3d, /visibilitychange/);
assert.match(gallery3dTemplate, /export const gallery3d/);

const marbleThemes = [
  "rose-agate",
  "prismatic",
  "white-calacatta",
  "obsidian-noir",
  "emerald-malachite",
  "sapphire-lapis",
  "nero-marquina",
  "amethyst-pearl",
];
for (const themeId of marbleThemes) {
  assert(
    rootGallery3d.includes(`'${themeId}'`),
    `3D gallery is missing marble theme ${themeId}`,
  );
  assert(
    rootGallery3d.includes(`data-theme="${themeId}"`) || themeId === "rose-agate",
    `3D gallery CSS is missing data-theme="${themeId}"`,
  );
  assert(
    gallery2d.includes(`data-theme-pill="${themeId}"`),
    `2D /editions/ gallery is missing theme pill for ${themeId}`,
  );
}

// Validate inline JS syntax of generated 3D gallery and 2D editions gallery
const inlineScript = rootGallery3d.match(/<script>\s*([\s\S]*?)<\/script>/);
assert(inlineScript, "3D gallery root is missing its inline script");
new Function(inlineScript[1]);

const editionsScripts = [...gallery2d.matchAll(/<script>([\s\S]*?)<\/script>/g)];
assert(editionsScripts.length >= 2, "2D /editions/ gallery is missing its theme sync scripts");
for (const [, code] of editionsScripts) new Function(code);

// Validate preserved 2D five-edition gallery at /editions/
assert.equal((gallery2d.match(/class="edition(?: edition-current)?"/g) || []).length, 5);
assert.equal((gallery2d.match(/class="edition-action"/g) || []).length, 5);
assert.match(gallery2d, /portfolio_gallery_theme_v1/);
assert.match(gallery2d, /addEventListener\('storage'/);
assert.match(gallery2d, /These are the actual designs from that journey—not motion presets/);
assert.match(currentHome, /id="animation-gate"/);
assert.match(currentHome, /class="fluid-curtain-host"/);
assert.match(currentHome, /class="ribbon-backdrops"/);
for (const slug of [
  "rustbot",
  "tally",
  "gravipop",
  "degree-verification",
  "chronos",
  "bunetto",
]) {
  assert(
    currentHome.includes(`data-backdrop-project="${slug}"`),
    `/portfolio/ is missing project backdrop for ${slug}`,
  );
}
const fluidCurtainSrc = await read("src/fluid-curtain.js");
assert.match(fluidCurtainSrc, /const MAX_RIPPLES = 16/);
assert.match(fluidCurtainSrc, /document\.hidden/);
assert.match(fluidCurtainSrc, /getContext\("2d"\)/);
const ribbonSrc = await read("src/motion-study/ribbon.js");
assert.match(ribbonSrc, /getMaxAnisotropy\(\)/);
assert.match(ribbonSrc, /import\.meta\.env\.BASE_URL/);
assert.doesNotMatch(ribbonSrc, /import\.meta\.env\?\.BASE_URL/);
assert.match(await read("main.js"), /embeddedPreview/);
assert.match(archiveBuilder, /16fbb13/);
assert.match(archiveBuilder, /425829f/);
assert.match(archiveBuilder, /a9d3640/);
assert.match(archiveBuilder, /f81b386/);

for (const [slug, file, href3d, href2d] of entries) {
  await access(resolve(root, file));
  assert(manifest.includes(slug), `Gallery metadata is missing ${slug}`);
  assert(rootGallery3d.includes(href3d), `3D gallery has no link for ${slug} (${href3d})`);
  assert(gallery2d.includes(`href="${href2d}"`), `2D gallery has no action for ${slug}`);
  assert(
    gallery2d.includes(`src="${slug === "living-ribbon" ? "../portfolio/?preview=1" : href2d}"`),
    `2D gallery preview missing for ${slug}`,
  );
  if (slug === "living-ribbon") continue;
  const page = await read(file);
  const base = resolve(root, `public/designs/${slug}`);
  const backLink = page.match(/class="portfolio-archive-return" href="([^"]+)"/);
  assert(backLink, `${slug} is missing its return-to-gallery action`);
  assert.equal(backLink[1], "../../");
  await access(resolve(base, "style.css"));
  if (slug !== "cinematic-sculpture") await access(resolve(base, "main.js"));
  assert(!/<script\s+type="module"\s+src="\/main\.js"/.test(page), `${slug} has a broken root module path`);

  for (const [, _quote, raw] of page.matchAll(/\b(?:href|src)=(['"])(.*?)\1/gi)) {
    if (!raw || raw.startsWith("#") || raw.startsWith("//") || /^[a-z][a-z\d+.-]*:/i.test(raw)) continue;
    const pathname = raw.split(/[?#]/, 1)[0];
    if (!pathname) continue;
    const target = resolve(base, pathname);
    if (pathname.startsWith("../../")) {
      const relativeRoute = pathname.slice(6);
      const canonical = relativeRoute
        ? resolve(root, relativeRoute, "index.html")
        : resolve(root, "index.html");
      assert(canonical.startsWith(root), `${slug} escapes the portfolio root: ${raw}`);
      if (await access(canonical).then(() => true, () => false)) continue;
      if (relativeRoute)
        assert.fail(`${slug} has a missing canonical route: ${raw}`);
      continue;
    }
    if (pathname.startsWith("./") || !pathname.startsWith("/")) {
      try {
        await access(target);
      } catch {
        assert.match(pathname, /^\.\/?(?:#|$)/, `${slug} has a missing local resource: ${raw}`);
      }
    }
  }
}

const snapshotBytes = await Promise.all(
  entries.slice(1).map(async ([, file]) => (await stat(resolve(root, file))).size),
);
assert(snapshotBytes.every((bytes) => bytes > 5000), "Expected real historical HTML snapshots");
console.log("Design gallery checks passed: 3D Pointer Lock landing, 2D five-edition index, four history-backed pages, previews, back-links, and local assets.");
