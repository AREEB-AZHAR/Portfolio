const editions = [
  {
    number: "05",
    era: "CURRENT DESIGN / NOVEMBER 2026",
    source: "28fb767",
    title: "A living ribbon",
    description:
      "The latest cinematic portfolio: one continuous filament and sculptural forms carry the story from idea to work.",
    preview: "../portfolio/?preview=1",
    alt: "Current portfolio with a warm metallic filament crossing a dark editorial layout",
    href: "../portfolio/",
    action: "Enter the current design",
    accent: "#f3c969",
    current: true,
  },
  {
    number: "04",
    era: "CINEMATIC EDITION / OCTOBER 2026",
    source: "f81b386",
    title: "Sculpture in the story",
    description:
      "A spacious, top-to-bottom portfolio built around a metallic AA sculpture, project scenes, and quiet editorial typography.",
    preview: "../designs/cinematic-sculpture/",
    alt: "Earlier cinematic portfolio with a metallic monogram and spacious dark layout",
    href: "../designs/cinematic-sculpture/",
    action: "Open this design",
    accent: "#f2aeb9",
  },
  {
    number: "03",
    era: "PROJECT SHOWCASE / JULY–OCTOBER 2026",
    source: "a9d3640",
    title: "Ideas, put into practice",
    description:
      "The warm, light project showcase: an animated editorial introduction, featured work, capabilities, and a searchable archive.",
    preview: "../designs/project-showcase/",
    alt: "Warm ivory portfolio with a large editorial headline and project showcase",
    href: "../designs/project-showcase/",
    action: "Open this design",
    accent: "#e89a8c",
  },
  {
    number: "02",
    era: "VERSION 2.0 / APRIL 2026",
    source: "425829f",
    title: "Glass, code & systems",
    description:
      "A dark glass-panel interface with floating code windows, ambient neural linework, and a compact engineering dashboard feel.",
    preview: "../designs/glass-systems/",
    alt: "Dark glass-panel portfolio with code windows and neon accents",
    href: "../designs/glass-systems/",
    action: "Open this design",
    accent: "#efc29c",
  },
  {
    number: "01",
    era: "ORIGINAL EDITION / MARCH 2026",
    source: "16fbb13",
    title: "The first portfolio",
    description:
      "The original neon-accented AI and software portfolio: a custom cursor, technical canvas, and early project stories.",
    preview: "../designs/original-neon/",
    alt: "Original dark portfolio with neon mint accents, a custom cursor, and technical motifs",
    href: "../designs/original-neon/",
    action: "Open this design",
    accent: "#f6c2cb",
  },
];

const marbleThemes = [
  {
    id: "rose-agate",
    name: "Rose Agate",
    galleryLabel: "3D Rose Agate Gallery ↗",
    metaColor: "#1c0e14",
    orb: "linear-gradient(135deg,#ffe8ec 0%,#f3b8c0 45%,#f3c969 100%)",
  },
  {
    id: "prismatic",
    name: "Prismatic",
    galleryLabel: "3D Prismatic Gallery ↗",
    metaColor: "#0d0b18",
    orb: "conic-gradient(from 45deg,#00f5ff,#a855f7,#ff2e93,#ffd166,#00f5a0,#00f5ff)",
  },
  {
    id: "white-calacatta",
    name: "Calacatta",
    galleryLabel: "3D Calacatta Gallery ↗",
    metaColor: "#f3f0e9",
    orb: "linear-gradient(135deg,#ffffff 0%,#e8e4db 52%,#d6ae60 100%)",
  },
  {
    id: "obsidian-noir",
    name: "Obsidian",
    galleryLabel: "3D Obsidian Gallery ↗",
    metaColor: "#0b0c0b",
    orb: "linear-gradient(135deg,#1b2232 0%,#0d1018 52%,#d8b268 100%)",
  },
  {
    id: "emerald-malachite",
    name: "Malachite",
    galleryLabel: "3D Malachite Gallery ↗",
    metaColor: "#051611",
    orb: "linear-gradient(135deg,#0b4a35 0%,#249e70 48%,#ecc264 100%)",
  },
  {
    id: "sapphire-lapis",
    name: "Sapphire",
    galleryLabel: "3D Sapphire Gallery ↗",
    metaColor: "#071128",
    orb: "linear-gradient(135deg,#0d2666 0%,#2b64cf 50%,#e4f0ff 100%)",
  },
  {
    id: "nero-marquina",
    name: "Marquina",
    galleryLabel: "3D Marquina Gallery ↗",
    metaColor: "#070709",
    orb: "linear-gradient(135deg,#0b0b0e 0%,#1c1d22 50%,#f6cb61 100%)",
  },
  {
    id: "amethyst-pearl",
    name: "Amethyst",
    galleryLabel: "3D Amethyst Gallery ↗",
    metaColor: "#160c22",
    orb: "linear-gradient(135deg,#fbf4ff 0%,#b583de 52%,#f2c6a0 100%)",
  },
];

const themePills = marbleThemes
  .map(
    (t, idx) =>
      `<button type="button" class="theme-pill${idx === 0 ? " is-active" : ""}" data-theme-pill="${t.id}" aria-pressed="${idx === 0 ? "true" : "false"}"><span class="theme-orb" style="background:${t.orb}" aria-hidden="true"></span><span>${t.name}</span></button>`,
  )
  .join("");

const cards = editions
  .map(
    (edition) => `<article class="edition${edition.current ? " edition-current" : ""}" style="--ed-accent:${edition.accent}">
      <div class="edition-image">
        <iframe src="${edition.preview}" title="${edition.alt}" aria-hidden="true" tabindex="-1" loading="${edition.current ? "eager" : "lazy"}" width="1440" height="900"></iframe>
        <a class="edition-image-link" href="${edition.href}" aria-label="${edition.action}: ${edition.title}"></a>
        <span class="edition-image-label">${edition.current ? "LATEST" : `EDITION ${edition.number}`}</span>
        <span class="edition-image-arrow" aria-hidden="true">↗</span>
      </div>
      <div class="edition-copy">
        <div class="edition-meta"><span>${edition.number} / 05 · ${edition.source}</span><span>${edition.era}</span></div>
        <h2>${edition.title}</h2>
        <p>${edition.description}</p>
        <a class="edition-action" href="${edition.href}"><span>${edition.action}</span><span aria-hidden="true">↗</span></a>
      </div>
    </article>`,
  )
  .join("\n");

export const designGallery = `<!doctype html>
<html lang="en" data-theme="rose-agate">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#1c0e14">
  <meta name="description" content="Explore five real visual generations of Areeb Azhar’s portfolio, from the original neon engineering site to the living-ribbon redesign.">
  <title>Portfolio editions — Areeb Azhar</title>
  <link rel="icon" href="../mark.svg" type="image/svg+xml">
  <script>(function(){var k='portfolio_gallery_theme_v1',v=['rose-agate','prismatic','white-calacatta','obsidian-noir','emerald-malachite','sapphire-lapis','nero-marquina','amethyst-pearl'],id='';try{var q=new URLSearchParams(location.search).get('theme');if(q&&v.indexOf(q)!==-1)id=q}catch(e){}if(!id){try{var s=localStorage.getItem(k);if(s&&v.indexOf(s)!==-1)id=s}catch(e){}}if(id)document.documentElement.dataset.theme=id})()</script>
  <style>
    @font-face{font-family:Manrope;src:url('../fonts/manrope-light.ttf') format('truetype');font-weight:300;font-display:swap}
    @font-face{font-family:Manrope;src:url('../fonts/manrope-regular.ttf') format('truetype');font-weight:400;font-display:swap}
    :root{
      color-scheme:dark;
      --bg:#190c12;--panel:#25121a;--ink:#fff5f6;--muted:#dfc4ca;--quiet:#9e7d87;--rule:rgba(248,206,212,.18);
      --accent:#f3c969;--rosegold:linear-gradient(95deg,#ffe9ed 0%,#f5b6c0 34%,#f3c969 68%,#fff0c4 100%);
      --body-glow:radial-gradient(ellipse at 12% 6%,rgba(246,184,192,.26) 0,transparent 42rem),radial-gradient(ellipse at 86% 4%,rgba(243,201,105,.24) 0,transparent 44rem),radial-gradient(ellipse at 50% 56%,rgba(199,119,126,.18) 0,transparent 48rem);
      --cta-ink:#fff5f6;--cta-border:rgba(243,201,105,.62);--cta-bg:linear-gradient(100deg,rgba(246,184,192,.22),rgba(243,201,105,.20));--cta-glow:rgba(243,201,105,.24);
      --card-bg:#221017;--card-scrim:rgba(25,12,18,.70);--badge-bg:rgba(25,12,18,.90);--action-bg:#25121a;--action-hover-border:#ffe6a7;
      --pill-bg:rgba(255,255,255,.05);--pill-border:rgba(248,206,212,.22);--pill-ink:#f6e2e6;--pill-active-bg:rgba(243,201,105,.20);--pill-active-border:#f3c969;--pill-active-ink:#fff8e6;
      font-family:Manrope,Arial,sans-serif;background:var(--bg);color:var(--ink);font-synthesis:none;text-rendering:optimizeLegibility;-webkit-font-smoothing:antialiased
    }
    :root[data-theme="prismatic"]{
      color-scheme:dark;
      --bg:#0b0718;--panel:#150f2b;--ink:#faf8ff;--muted:#c7c1de;--quiet:#8d86ad;--rule:rgba(255,255,255,.15);
      --accent:#00f5ff;--rosegold:linear-gradient(95deg,#00f5a0 0%,#00e5ff 25%,#a855f7 50%,#ff2e93 75%,#ffd166 100%);
      --body-glow:radial-gradient(ellipse at 10% 6%,rgba(0,229,255,.32) 0,transparent 42rem),radial-gradient(ellipse at 88% 4%,rgba(255,46,147,.34) 0,transparent 44rem),radial-gradient(ellipse at 50% 52%,rgba(139,92,246,.24) 0,transparent 48rem),radial-gradient(ellipse at 18% 92%,rgba(255,183,3,.22) 0,transparent 42rem);
      --cta-ink:#ffffff;--cta-border:rgba(0,229,255,.68);--cta-bg:linear-gradient(100deg,rgba(0,229,255,.22),rgba(168,85,247,.22),rgba(255,46,147,.22));--cta-glow:rgba(255,46,147,.28);
      --card-bg:#140e28;--card-scrim:rgba(11,7,24,.72);--badge-bg:rgba(11,7,24,.92);--action-bg:#150f2b;--action-hover-border:#00f5ff;
      --pill-bg:rgba(255,255,255,.06);--pill-border:rgba(192,132,252,.28);--pill-ink:#ebe6ff;--pill-active-bg:rgba(0,229,255,.18);--pill-active-border:#00f5ff;--pill-active-ink:#ffffff;
    }
    :root[data-theme="white-calacatta"]{
      color-scheme:light;
      --bg:#f3f0e9;--panel:#fbfaf7;--ink:#14161e;--muted:#464a56;--quiet:#5e626f;--rule:rgba(20,22,30,.15);
      --accent:#8f651d;--rosegold:linear-gradient(95deg,#181a24 0%,#494d5a 32%,#8f651d 70%,#b88732 100%);
      --body-glow:radial-gradient(ellipse at 14% 8%,rgba(226,188,114,.28) 0,transparent 42rem),radial-gradient(ellipse at 86% 6%,rgba(255,255,255,.90) 0,transparent 44rem),radial-gradient(ellipse at 52% 62%,rgba(190,185,175,.22) 0,transparent 48rem);
      --cta-ink:#faf7f0;--cta-border:#9a7026;--cta-bg:linear-gradient(100deg,#161922,#252834);--cta-glow:rgba(143,101,29,.22);
      --card-bg:#e8e4db;--card-scrim:rgba(18,20,28,.45);--badge-bg:rgba(18,21,30,.92);--action-bg:#fbfaf7;--action-hover-border:#8f651d;
      --pill-bg:rgba(255,255,255,.78);--pill-border:rgba(20,22,30,.16);--pill-ink:#1d202b;--pill-active-bg:#161922;--pill-active-border:#8f651d;--pill-active-ink:#f6d98c;
      --meta-override:#8f651d;--card-border-override:rgba(143,101,29,.42);--badge-ink-override:#f5d584;--arrow-override:#8f651d;--action-hover-bg:#161922;--action-hover-ink:#faf7f0;
    }
    :root[data-theme="obsidian-noir"]{
      color-scheme:dark;
      --bg:#0b0c0b;--panel:#121310;--ink:#e8e5dd;--muted:#b2b0a6;--quiet:#83847a;--rule:#34352f;
      --accent:#e0bc72;--rosegold:linear-gradient(95deg,#f4f2eb 0%,#c7c4ba 36%,#e0bc72 72%,#fff0c4 100%);
      --body-glow:radial-gradient(ellipse at 80% 0%,rgba(54,56,44,.75) 0,transparent 38rem),radial-gradient(ellipse at 14% 20%,rgba(141,185,255,.12) 0,transparent 40rem);
      --cta-ink:#f4f2eb;--cta-border:rgba(224,188,114,.58);--cta-bg:linear-gradient(100deg,rgba(224,188,114,.16),rgba(24,26,34,.85));--cta-glow:rgba(224,188,114,.18);
      --card-bg:#171813;--card-scrim:rgba(8,9,7,.65);--badge-bg:rgba(11,12,11,.92);--action-bg:#171813;--action-hover-border:#e0bc72;
      --pill-bg:rgba(255,255,255,.04);--pill-border:rgba(224,188,114,.24);--pill-ink:#dcd9cf;--pill-active-bg:rgba(224,188,114,.18);--pill-active-border:#e0bc72;--pill-active-ink:#fff4d4;
    }
    :root[data-theme="emerald-malachite"]{
      color-scheme:dark;
      --bg:#051611;--panel:#0a241c;--ink:#f2fff9;--muted:#b4e0cb;--quiet:#72a38d;--rule:rgba(82,224,165,.20);
      --accent:#ecc264;--rosegold:linear-gradient(95deg,#c9ffe6 0%,#52e0a5 34%,#ecc264 72%,#fff0bd 100%);
      --body-glow:radial-gradient(ellipse at 12% 8%,rgba(36,158,112,.32) 0,transparent 42rem),radial-gradient(ellipse at 86% 6%,rgba(236,194,100,.24) 0,transparent 44rem),radial-gradient(ellipse at 50% 60%,rgba(14,82,58,.30) 0,transparent 48rem);
      --cta-ink:#f2fff9;--cta-border:rgba(236,194,100,.65);--cta-bg:linear-gradient(100deg,rgba(82,224,165,.20),rgba(236,194,100,.20));--cta-glow:rgba(236,194,100,.24);
      --card-bg:#082018;--card-scrim:rgba(4,18,13,.72);--badge-bg:rgba(5,20,15,.92);--action-bg:#0a241c;--action-hover-border:#ecc264;
      --pill-bg:rgba(82,224,165,.07);--pill-border:rgba(82,224,165,.24);--pill-ink:#d8faea;--pill-active-bg:rgba(236,194,100,.20);--pill-active-border:#ecc264;--pill-active-ink:#fff5d6;
    }
    :root[data-theme="sapphire-lapis"]{
      color-scheme:dark;
      --bg:#071128;--panel:#0d1c40;--ink:#f4f8ff;--muted:#b8d0f2;--quiet:#7b99c4;--rule:rgba(168,206,255,.20);
      --accent:#dceaff;--rosegold:linear-gradient(95deg,#ffffff 0%,#cfe4ff 36%,#7cb8ff 72%,#eef6ff 100%);
      --body-glow:radial-gradient(ellipse at 12% 6%,rgba(43,100,207,.38) 0,transparent 44rem),radial-gradient(ellipse at 86% 6%,rgba(180,214,255,.22) 0,transparent 42rem),radial-gradient(ellipse at 50% 58%,rgba(24,58,138,.30) 0,transparent 48rem);
      --cta-ink:#f4f8ff;--cta-border:rgba(186,218,255,.68);--cta-bg:linear-gradient(100deg,rgba(110,179,255,.24),rgba(220,234,255,.16));--cta-glow:rgba(110,179,255,.28);
      --card-bg:#0b1838;--card-scrim:rgba(6,14,34,.74);--badge-bg:rgba(7,16,38,.92);--action-bg:#0d1c40;--action-hover-border:#dceaff;
      --pill-bg:rgba(146,194,255,.08);--pill-border:rgba(168,206,255,.24);--pill-ink:#ddeaff;--pill-active-bg:rgba(110,179,255,.24);--pill-active-border:#dceaff;--pill-active-ink:#ffffff;
    }
    :root[data-theme="nero-marquina"]{
      color-scheme:dark;
      --bg:#060608;--panel:#101014;--ink:#faf8f2;--muted:#ccc2ae;--quiet:#8d8472;--rule:rgba(246,203,97,.22);
      --accent:#f6cb61;--rosegold:linear-gradient(95deg,#fff8e2 0%,#f6cb61 45%,#d69c2e 78%,#fff0bd 100%);
      --body-glow:radial-gradient(ellipse at 14% 6%,rgba(246,203,97,.20) 0,transparent 40rem),radial-gradient(ellipse at 86% 8%,rgba(196,140,36,.16) 0,transparent 42rem);
      --cta-ink:#fffaf0;--cta-border:rgba(246,203,97,.72);--cta-bg:linear-gradient(100deg,rgba(246,203,97,.22),rgba(18,17,20,.90));--cta-glow:rgba(246,203,97,.28);
      --card-bg:#0d0d11;--card-scrim:rgba(5,5,7,.76);--badge-bg:rgba(7,7,9,.94);--action-bg:#101014;--action-hover-border:#ffebaa;
      --pill-bg:rgba(246,203,97,.06);--pill-border:rgba(246,203,97,.24);--pill-ink:#ede4cf;--pill-active-bg:rgba(246,203,97,.22);--pill-active-border:#f6cb61;--pill-active-ink:#fff7dc;
    }
    :root[data-theme="amethyst-pearl"]{
      color-scheme:dark;
      --bg:#160c22;--panel:#221334;--ink:#fcf7ff;--muted:#d9c4ed;--quiet:#9b82b5;--rule:rgba(226,198,250,.20);
      --accent:#f4cda4;--rosegold:linear-gradient(95deg,#fff5ff 0%,#dbb2fa 36%,#f4cda4 72%,#fff2df 100%);
      --body-glow:radial-gradient(ellipse at 12% 6%,rgba(202,148,246,.28) 0,transparent 42rem),radial-gradient(ellipse at 86% 6%,rgba(244,205,164,.24) 0,transparent 44rem),radial-gradient(ellipse at 50% 58%,rgba(130,82,178,.22) 0,transparent 48rem);
      --cta-ink:#fcf7ff;--cta-border:rgba(244,205,164,.65);--cta-bg:linear-gradient(100deg,rgba(216,174,248,.22),rgba(244,205,164,.20));--cta-glow:rgba(216,174,248,.26);
      --card-bg:#1f1130;--card-scrim:rgba(20,10,32,.72);--badge-bg:rgba(22,12,34,.92);--action-bg:#221334;--action-hover-border:#f4cda4;
      --pill-bg:rgba(226,198,250,.07);--pill-border:rgba(226,198,250,.24);--pill-ink:#eedefc;--pill-active-bg:rgba(244,205,164,.20);--pill-active-border:#f4cda4;--pill-active-ink:#fff6eb;
    }

    *{box-sizing:border-box}
    html{min-width:320px;background:var(--bg);transition:background-color .3s ease,color .3s ease}
    body{margin:0;min-height:100vh;background:var(--body-glow),var(--bg);color:var(--ink)}
    body::before{content:"";display:block;height:4px;width:100%;background:var(--rosegold)}
    a{color:inherit;text-decoration:none}
    .gallery{width:min(1360px,calc(100% - 80px));margin:auto}

    .masthead{min-height:82px;padding:12px 0;display:flex;align-items:center;justify-content:space-between;gap:14px;border-bottom:1px solid var(--rule);font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:var(--muted)}
    .mast-brand{display:flex;align-items:center;gap:15px;min-width:0}
    .mast-mark{font-size:26px;font-weight:500;letter-spacing:-.12em;background:var(--rosegold);-webkit-background-clip:text;background-clip:text;color:transparent;flex-shrink:0}
    .mast-brand small{font-size:10px;line-height:1.6;letter-spacing:.1em}
    .mast-index{color:var(--cta-ink);padding:9px 16px;border-radius:999px;border:1px solid var(--cta-border);background:var(--cta-bg);box-shadow:0 0 24px var(--cta-glow);transition:border-color .25s,transform .25s,box-shadow .25s;white-space:nowrap;flex-shrink:0}
    .mast-index:hover{border-color:var(--action-hover-border);transform:translateY(-1px);box-shadow:0 0 32px var(--cta-glow)}

    /* Synced Marble Shade Switcher Bar */
    .theme-bar{display:flex;align-items:center;justify-content:space-between;gap:14px;padding:14px 0;border-bottom:1px solid var(--rule)}
    .theme-bar-head{display:flex;align-items:center;gap:10px;flex-shrink:0;font-size:10px;letter-spacing:.14em;text-transform:uppercase;color:var(--muted)}
    .theme-bar-head strong{color:var(--accent);font-weight:500}
    .theme-pills{display:flex;align-items:center;flex-wrap:wrap;justify-content:flex-end;gap:7px}
    .theme-pill{display:inline-flex;align-items:center;gap:7px;min-height:34px;padding:5px 12px 5px 8px;border-radius:999px;border:1px solid var(--pill-border);background:var(--pill-bg);color:var(--pill-ink);font-family:inherit;font-size:11px;letter-spacing:.04em;cursor:pointer;transition:transform .2s ease,border-color .2s ease,background-color .2s ease,color .2s ease;white-space:nowrap}
    .theme-pill:hover{border-color:var(--pill-active-border);transform:translateY(-1px)}
    .theme-pill.is-active{background:var(--pill-active-bg);border-color:var(--pill-active-border);color:var(--pill-active-ink);box-shadow:0 0 0 1px var(--pill-active-border)}
    .theme-pill:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
    .theme-orb{width:14px;height:14px;border-radius:999px;border:1px solid rgba(255,255,255,.45);flex-shrink:0;box-shadow:inset 0 1px 2px rgba(255,255,255,.35)}

    .intro{display:grid;grid-template-columns:1fr minmax(260px,430px);gap:32px;align-items:end;padding:74px 0 52px}
    .kicker,.edition-meta,.edition-image-label,.gallery-foot{font-size:10px;letter-spacing:.11em;text-transform:uppercase;color:var(--muted)}
    .kicker{background:var(--rosegold);-webkit-background-clip:text;background-clip:text;color:transparent;font-weight:500}
    h1{margin:18px 0 0;font-size:clamp(52px,8vw,112px);line-height:.9;letter-spacing:-.075em;font-weight:300}
    h1 span{background:var(--rosegold);-webkit-background-clip:text;background-clip:text;color:transparent}
    .intro-copy{margin:0 0 4px;max-width:390px;color:var(--muted);font-size:14px;line-height:1.8}
    .intro-copy strong{display:block;margin-top:15px;color:var(--accent);font-size:11px;font-weight:400;letter-spacing:.04em}

    .editions{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:48px 24px;padding-bottom:86px}
    .edition{min-width:0}
    .edition-current{grid-column:1/-1;display:grid;grid-template-columns:minmax(0,1.42fr) minmax(300px,.8fr);gap:30px;align-items:end}
    .edition-image{position:relative;display:block;aspect-ratio:1.65;background:var(--card-bg);overflow:hidden;border:1.5px solid var(--card-border-override,color-mix(in srgb,var(--ed-accent,var(--accent)) 62%,rgba(255,255,255,.16)));box-shadow:0 16px 42px rgba(0,0,0,.32);transition:border-color .3s,transform .45s cubic-bezier(.2,.7,.2,1),box-shadow .3s}
    .edition-image iframe{position:absolute;left:0;top:0;width:240%;height:240%;border:0;pointer-events:none;transform:scale(.4166667);transform-origin:top left}
    .edition-image-link{position:absolute;inset:0;z-index:2}
    .edition-image::after{content:"";position:absolute;inset:42% 0 0;background:linear-gradient(transparent,var(--card-scrim));pointer-events:none}
    .edition-image-label{position:absolute;left:16px;top:16px;z-index:3;padding:8px 11px;background:var(--badge-bg);border:1.5px solid var(--badge-ink-override,var(--ed-accent,var(--accent)));color:var(--badge-ink-override,var(--ed-accent,#fff5f6));font-size:9px;box-shadow:0 0 18px color-mix(in srgb,var(--ed-accent,var(--accent)) 30%,transparent)}
    .edition-image-arrow{position:absolute;z-index:3;right:16px;bottom:14px;font-size:23px;color:var(--badge-ink-override,var(--ed-accent,#fff5f6));transition:transform .25s}
    .edition-image:hover,.edition-image:focus-within{border-color:var(--meta-override,var(--ed-accent,var(--accent)));transform:translateY(-4px);box-shadow:0 22px 56px rgba(0,0,0,.38)}
    .edition-image:hover iframe,.edition-image:focus-within iframe{filter:saturate(1.08)}
    .edition-image:hover .edition-image-arrow{transform:translate(3px,-3px)}
    .edition-copy{padding:15px 2px 0}
    .edition-current .edition-copy{padding:0 0 3px}
    .edition-meta{display:flex;justify-content:space-between;gap:16px;padding-bottom:14px;border-bottom:1px solid var(--rule);font-size:9px}
    .edition-meta span:first-child{color:var(--meta-override,var(--ed-accent,var(--accent)));font-weight:500}
    .edition h2{margin:16px 0 8px;font-size:clamp(24px,3vw,38px);font-weight:300;letter-spacing:-.055em}
    .edition p{min-height:48px;margin:0;color:var(--muted);font-size:12px;line-height:1.7}
    .edition-current h2{font-size:clamp(38px,5.3vw,68px);line-height:.98}
    .edition-current p{max-width:440px;font-size:14px}
    .edition-action{display:flex;align-items:center;justify-content:space-between;min-height:50px;margin-top:21px;padding:0 15px;border:1.5px solid var(--card-border-override,color-mix(in srgb,var(--ed-accent,var(--accent)) 58%,rgba(255,255,255,.15)));background:linear-gradient(100deg,color-mix(in srgb,var(--ed-accent,var(--accent)) 14%,var(--action-bg)),var(--action-bg));color:var(--ink);font-size:11px;letter-spacing:.035em;transition:background .2s,border-color .2s,transform .2s,box-shadow .2s,color .2s}
    .edition-action span:last-child{font-size:17px;color:var(--arrow-override,var(--ed-accent,var(--accent)))}
    .edition-action:hover,.edition-action:focus-visible{background:var(--action-hover-bg,color-mix(in srgb,var(--ed-accent,var(--accent)) 28%,var(--action-bg)));color:var(--action-hover-ink,var(--ink));border-color:var(--action-hover-border);box-shadow:0 10px 30px rgba(0,0,0,.28);transform:translateY(-2px)}
    a:focus-visible{outline:2px solid var(--accent);outline-offset:4px}
    .gallery-foot{display:flex;justify-content:space-between;gap:20px;padding:20px 0 26px;border-top:1px solid var(--rule);font-size:9px;line-height:1.7;color:var(--quiet)}
    .gallery-foot strong{color:var(--muted);font-weight:400}
    .gallery-foot span:last-child{text-align:right}

    @media(max-width:920px){
      .theme-bar{flex-direction:column;align-items:flex-start;gap:10px}
      .theme-pills{width:100%;justify-content:flex-start;flex-wrap:nowrap;overflow-x:auto;padding-bottom:4px;-webkit-overflow-scrolling:touch;scrollbar-width:none}
      .theme-pills::-webkit-scrollbar{display:none}
    }
    @media(max-width:760px){
      .gallery{width:calc(100% - 36px)}
      .masthead{min-height:68px}
      .mast-brand{gap:11px}
      .mast-index{font-size:9px;padding:7px 11px}
      .intro{grid-template-columns:1fr;gap:23px;padding:48px 0 34px}
      h1{font-size:clamp(50px,13vw,88px)}
      .intro-copy{max-width:560px;font-size:13px}
      .editions{grid-template-columns:1fr;gap:34px;padding-bottom:56px}
      .edition-current{grid-column:auto;grid-template-columns:1fr;gap:16px}
      .edition-current .edition-copy{padding:0 2px}
      .edition-image,.edition-current .edition-image{aspect-ratio:1.45}
      .edition-meta{font-size:8px}
      .edition h2{font-size:29px}
      .edition-current h2{font-size:42px}
      .edition p{min-height:0}
      .gallery-foot{flex-direction:column}
      .gallery-foot span:last-child{text-align:left}
    }
    @media(max-width:390px){
      .gallery{width:calc(100% - 28px)}
      .masthead{font-size:9px}
      .mast-brand small{font-size:9px}
      .mast-index{font-size:8.5px;padding:6px 9px}
      h1{font-size:48px}
      .edition-meta{align-items:flex-start}
      .edition-meta span:last-child{text-align:right}
      .edition-action{min-height:48px}
    }
    @media(prefers-reduced-motion:reduce){*,*::before,*::after{scroll-behavior:auto!important;transition-duration:.01ms!important;animation-duration:.01ms!important;animation-iteration-count:1!important}}
  </style>
</head>
<body>
  <div class="gallery">
    <header class="masthead"><a class="mast-brand" href="../" aria-label="Return to 3D portfolio gallery"><span class="mast-mark">AA</span><small>AREEB AZHAR<br>SOFTWARE ENGINEERING</small></a><a id="editions-gallery-link" class="mast-index" href="../">3D Rose Agate Gallery ↗</a></header>
    <section class="theme-bar" aria-label="Marble pavilion theme switcher">
      <div class="theme-bar-head"><span>Marble Shade</span><span>·</span><strong id="active-shade-label">Rose Agate</strong></div>
      <div class="theme-pills" role="group" aria-label="Choose marble pavilion theme">${themePills}</div>
    </section>
    <main>
      <section class="intro" aria-labelledby="gallery-title"><div><p class="kicker">A visual history / 2026</p><h1 id="gallery-title">Five designs.<br><span>One journey.</span></h1></div><p class="intro-copy">This portfolio has taken a few different shapes as I learned what I wanted it to say. These are the actual designs from that journey—not motion presets. Choose one to open it.<strong>Each edition is a separate, working page.</strong></p></section>
      <section class="editions" aria-label="Portfolio design editions">${cards}</section>
    </main>
    <footer class="gallery-foot"><span><strong>AREEB AZHAR</strong> / SOFTWARE ENGINEERING & CREATIVE DEVELOPMENT</span><span>Historical designs are preserved from the project’s Git history.<br>Choose a version above to continue exploring.</span></footer>
  </div>
  <script>
    (function () {
      'use strict';
      const STORAGE_KEY = 'portfolio_gallery_theme_v1';
      const THEMES = ${JSON.stringify(
        Object.fromEntries(
          marbleThemes.map((t) => [
            t.id,
            { name: t.name, galleryLabel: t.galleryLabel, metaColor: t.metaColor },
          ]),
        ),
      )};
      const DEFAULT_ID = 'rose-agate';

      function resolveId(candidate) {
        return candidate && Object.prototype.hasOwnProperty.call(THEMES, candidate)
          ? candidate
          : DEFAULT_ID;
      }

      function applyEditionsTheme(themeId, persist) {
        const id = resolveId(themeId);
        const info = THEMES[id];
        document.documentElement.dataset.theme = id;
        if (persist) {
          try {
            localStorage.setItem(STORAGE_KEY, id);
          } catch (e) { /* ignore */ }
        }
        const meta = document.querySelector('meta[name="theme-color"]');
        if (meta) meta.setAttribute('content', info.metaColor);
        const link = document.getElementById('editions-gallery-link');
        if (link) link.textContent = info.galleryLabel;
        const activeLabel = document.getElementById('active-shade-label');
        if (activeLabel) activeLabel.textContent = info.name;
        document.querySelectorAll('[data-theme-pill]').forEach(function (btn) {
          const active = btn.dataset.themePill === id;
          btn.classList.toggle('is-active', active);
          btn.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
      }

      const initialId = resolveId(document.documentElement.dataset.theme);
      applyEditionsTheme(initialId, false);

      document.querySelectorAll('[data-theme-pill]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          applyEditionsTheme(btn.dataset.themePill, true);
        });
      });

      window.addEventListener('storage', function (ev) {
        if (ev.key === STORAGE_KEY && ev.newValue) {
          applyEditionsTheme(ev.newValue, false);
        }
      });
    })();
  </script>
</body>
</html>`;
