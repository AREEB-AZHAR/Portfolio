# Areeb Azhar — 3D Luxury Marble Portfolio Archive Gallery & Creative Development

An interactive **8-Pavilion Luxury Marble 3D Portfolio Archive Gallery** (Three.js architectural exhibition hall with a **public 8-shade Marble Pavilion Theme Switcher** synced live with the **2D Editions Index** at `/editions/`, **bookmatched `MirroredRepeatWrapping` 1024×1024 POT stone slabs**, **Pointer Lock FPS camera controls**, **custom GLSL theme-reactive iridescent sculptures**, and **live embedded website wall canvases**) fronting five genuinely different historical portfolio generations, the redesigned **Live Portfolio (`/portfolio/`)** featuring a **silky WebGL fluid gray draped silk curtain with physical click/button wave ripples**, **sharp editorial & studio-lit project backdrops**, and **3D beveled obsidian/metallic-glass scroll-morphing visual plates**, plus 19 canonical engineering project briefings (including **CHRONOS — The Story of Everything**). Built with semantic HTML, CSS, JavaScript, Vite 8, and Three.js.

**[Visit the live portfolio (GitHub Pages)](https://areeb-azhar.github.io/Portfolio/)** · **[Vercel Deployment](https://portfolio-nu-one-roywdtcqw8.vercel.app/)** · **[GitHub](https://github.com/AREEB-AZHAR)** · **[Contact](mailto:areebazhar3@gmail.com)**

## What’s New

### 0. 3D Gallery & Site-Wide Performance Overhaul (Lighthouse 97 Desktop / 86 Mobile)
- **On-Demand Live Walls + Real WebP Wall Posters (`public/posters/ed-01..06.webp`)**: Zero embedded iframes load at startup. Each 3D monolith immediately displays a crisp `1024×640` WebP screenshot poster (17–36 KB each). On desktop, only the single nearest wall you walk up to (within `6.5 m`, idle `400 ms`) mounts live; on touch/mobile devices, walls stay crisp posters and tapping opens the full-screen live modal. Framed previews (`/portfolio/?preview=1` and `src/sculpture.js`) also skip redundant WebGL/cubemap overhead.
- **Site-Wide WebP Image Pipeline (`scripts/optimize-images.mjs`, `npm run optimize`, `npm run posters`)**: Converted 56 heavy PNG/JPG visuals across `public/projects/`, `public/designs/`, and `public/textures/` to WebP (saving >19 MB while keeping originals intact for OG/social cards).
- **Zero Render-Blocking Resources & Facade-First 3D Boot**: Replaced the `cdn.tailwindcss.com` runtime with prebuilt purged CSS (`scripts/build-gallery-css.mjs`, inlined during `npm run generate`), inlined all 30 Lucide icons as static SVGs (`scripts/inline-icons.mjs`), self-hosted `public/vendor/three.r128.min.js` loaded lazily on first interaction or idle, deduplicated `createBookmatchedMarbleSet` (2 decodes instead of 5) with deferred low-cost bump/emissive extraction, and added automatic device **Quality Tiers** (`low`/`medium`/`high`) with adaptive DPR and splash/idle 30 fps throttling.
- **Accessibility 100 / SEO 100 / Long-Term Caching**: Removed `user-scalable=no` (relying on `touch-action: none` on the canvas), added `role="application"` to `#canvas-container`, added `public/robots.txt`, and configured immutable/SWR cache headers in `vercel.json`.

| Lighthouse Metric | Before (Desktop) | After (Desktop) | After (Mobile, 4× CPU / 4G) |
| --- | --- | --- | --- |
| **Performance Score** | **31** | **97** | **86** |
| **Accessibility / SEO** | 88 / 100 | **100 / 100** | **100 / 100** |
| **Largest Contentful Paint (LCP)** | 10.7 s | **1.0 s** | **3.2 s** |
| **Total Blocking Time (TBT)** | 1,490 ms | **0 ms** | **0 ms** |
| **Speed Index** | 6.5 s | **1.0 s** | **3.2 s** |
| **Transfer Size / Requests** | 16,387 KiB / 95 req | **178 KiB / 6 req** | **178 KiB / 6 req** |

### 1. Public 8-Pavilion Marble Theme Switcher (`/` & `/editions/`)
- **8 Curated Luxury Stone Pavilions**: Visitors on any deployment (public Vercel, GitHub Pages, or localhost) can switch instantaneously between 4 preserved **Archive Editions** and 4 curated **Atelier Collection** marble halls via the top HUD **Marble Shade** selector (`#btn-marble-theme`) or the splash pill (`#btn-splash-theme`):
  - **Archive Editions**: `rose-agate` *(Default — bookmatched `rose-agate-gold.jpg` & `rose-gold-silk.jpg`)*, `prismatic` *(62ad2f5 — fluid-acrylic marble + cosine dichroic shader + neon bays)*, `white-calacatta` *(5c9ff3c — sunlit Italian Carrara/Calacatta marble + brushed brass + dark terrazzo)*, `obsidian-noir` *(1cc7104 — original dark basalt & champagne gold museum)*.
  - **Atelier Collection**: `emerald-malachite` *(Verde Alpi / malachite with molten antique brass veins & jade floor)*, `sapphire-lapis` *(ultramarine lapis lazuli with pearlescent white & brushed silver veins)*, `nero-marquina` *(glossy jet-black Italian marble with 24K liquid-gold veins)*, `amethyst-pearl` *(translucent lavender-amethyst & mother-of-pearl agate with champagne shimmer)*.
- **Zero-Leak GPU Texture Cache & Cross-Page Sync**: Generated `1024×1024` POT textures (`THREE.MirroredRepeatWrapping`) are cached per theme ID in `themeTextureCache` (plaques cleanly disposed on swap), dynamically updating walls, ceiling, floor, benches/pedestals, pillars, trim, fog, volumetric skylight rays, dichroic shader uniforms, dust motes, minimap radar, and `:root[data-theme]` HUD contrast variables. Selections persist in `localStorage` (`portfolio_gallery_theme_v1`) and sync live across tabs with `/editions/` (which also supports `?theme=<id>` and includes a matching 8-shade pill bar).
- **Security Guarantee**: Exhibit metadata editing (`Customize` button, edit form, and exhibit `localStorage` overrides) remains **strictly localhost-only** (`isLocalHost`) and is stripped from DOM on all public deployments — only the visual marble theme switcher is exposed publicly.

![3D Museum Gallery with the 8-Pavilion Public Marble Shade Picker open](docs/screenshots/museum-theme-picker.png)

![Emerald Malachite and Antique Brass 3D Marble Pavilion](docs/screenshots/museum-emerald-malachite.png)

![Nero Marquina and Liquid 24K Gold 3D Marble Pavilion](docs/screenshots/museum-nero-marquina.png)

![Mobile 390px 3D Museum HUD, Theme Picker popover, and unbroken Edition Dock](docs/screenshots/museum-mobile-theme-picker.png)

![Synced 2D Editions Index (/editions/) with matching 8-Shade Marble Pill Bar](docs/screenshots/editions-synced-themes.png)

### 2. Redesigned Live Portfolio (`/portfolio/`)
- **Silky Fluid Gray Draped Curtain & Interactive Wave Ripples (`src/fluid-curtain.js`)**: Custom WebGL fragment shader (with crisp 2D canvas fallback) renders architectural charcoal, pewter, slate, and silver-gray vertical pleated silk drapery billowing to continuous wind waves. Pointer movement and touch dragging smoothly part the folds with damped inertia, while clicking/tapping anywhere or hovering/focusing/pressing interactive buttons injects layered expanding **physical wave ripples** (16-slot ring buffer) plus synchronized CSS button sheen. Honors `prefers-reduced-motion` / `motion-reduced` (single static frame) and pauses cleanly when `document.hidden`.
- **Sharp Full-Bleed & Studio-Lit Project Backdrops**: Scroll-synced crossfading backdrops display every featured project’s local visual from `public/projects/` with multi-stop directional readability scrims guaranteeing >= 7:1 text contrast. Widescreen captures (`rustbot`, `degree-verification`, `chronos`, `bunetto`) frame cleanly edge-to-edge, while `tally` (`512×512` icon) and `gravipop` (`454×848` portrait, top window bar cropped) render on bespoke studio-lit backdrops with native-resolution focal plates (zero blurry upscaling).
- **Upgraded 3D Sculpted Editorial Showcase Stage (`src/motion-study/ribbon.js`)**: Beveled obsidian & metallic-glass 3D visual plates with max-anisotropy `1:1` virtual-aspect POT textures across all 14 scenes (all 6 featured projects + 8 procedural architectural diagrams), optical diagonal glass wipe crossfades, gentle pointer parallax tilt, strict negative-space clamping opposite text, and graceful `webglcontextlost` / static fallback.
- **Responsive Desktop & Mobile Craft**: Collision-proof typography across `1920×1080`, `1440×900`, `1440×650`, `1024×768`, `768×1024`, `390×844`, and `320×844`, >= 44px responsive header touch targets, and a dedicated vertical editorial layout below `860px` with zero horizontal overflow.

![Live Portfolio hero with silky fluid gray vertical draped curtain folds](docs/screenshots/portfolio-curtain-hero.png)

![Interactive physical wave ripple radiating across the gray silk curtain on CTA click](docs/screenshots/portfolio-curtain-ripple.png)

![CHRONOS project showcase scene with sharp full-bleed backdrop and 3D beveled plate](docs/screenshots/portfolio-project-chronos.png)

![Tally project showcase scene with bespoke emerald studio backdrop and crisp native-res 3D plate](docs/screenshots/portfolio-project-tally.png)

![GraviPop project showcase scene with bespoke arcade studio backdrop and cropped portrait 3D plate](docs/screenshots/portfolio-project-gravipop.png)

![Mobile 390px Live Portfolio hero with frosted editorial surface and full-width touch CTAs](docs/screenshots/portfolio-mobile-hero.png)

![Mobile 390px Live Portfolio vertical project card layout](docs/screenshots/portfolio-mobile-project.png)

![Rose-Quartz & 24K Gold Agate Marble 3D Gallery with live embedded websites](docs/screenshots/gallery-rosegold-hall.png)

![Rose-Gold Inspector Modal displaying the live interactive website and canonical case-study chips](docs/screenshots/gallery-rosegold-inspector.png)

![CHRONOS — The Story of Everything canonical project briefing](docs/screenshots/chronos-briefing.png)

## 3D Archive Gallery & portfolio design history

The root page (`index.html`, generated from `src/templates/gallery-3d.mjs`) presents six live interactive 3D website monoliths inside a customizable 8-shade luxury marble pavilion connecting all five visual generations plus the canonical 19-project index, while `/editions/` (`src/templates/design-gallery.mjs`) offers the theme-synced 2D card grid with live iframes:

| Monolith / Edition | Source | Route | What opens |
| --- | --- | --- | --- |
| `ED. 06` A Living Ribbon | `28fb767` | `./portfolio/` | Current 14-scene portfolio with fluid gray silk curtain, sharp project backdrops, 3D showcase plates, and animation choice |
| `ED. 05` Sculpture in the Story | `f81b386` | `./designs/cinematic-sculpture/` | The first near-black, editorial, sculptural redesign |
| `ED. 04` Project Archive Lab | Canonical | `./projects/` | Searchable index of all 19 engineering projects and technical briefings |
| `ED. 03` Ideas, Put Into Practice | `a9d3640` | `./designs/project-showcase/` | The warm project-showcase redesign, including certificate and project-media refresh |
| `ED. 02` Glass, Code & Systems | `425829f` | `./designs/glass-systems/` | The dark glass-panel engineering portfolio |
| `ED. 01` The First Portfolio | `16fbb13` | `./designs/original-neon/` | The original neon-accented AI and software portfolio |

### 3D Gallery Highlights, Controls & Security
- **8-Pavilion Marble Architecture (`themeTextureCache`)**: Power-of-two `1024×1024` bookmatched `THREE.MirroredRepeatWrapping` marble slabs (`public/textures/rose-agate-gold.jpg` + `public/textures/rose-gold-silk.jpg` for the default `rose-agate` pavilion, plus 7 cached domain-warped procedural stone & terrazzo pavilions), with tactile `bumpMap` relief and metallic-vein `emissiveMap` shimmer.
- **Theme-Reactive GLSL Sculptures & Skylights**: Native Three.js `r128` Fresnel iridescence shader (`createDichroicMaterial`, supporting both luxury 4-stop gradients and cosine prismatic dispersion) on all three rotating center sculptures and the Monument Wall frame, paired with theme-tuned volumetric skylight cones (`createVolumetricRayMaterial`) and 300 floating ambient dust motes.
- **Live Website Wall Canvases (Hybrid CSS3D + WebGL Cutouts)**: Each 3D monolith displays the real working website (`1280×800`) projected directly into 3D space behind an alpha-cutout WebGL plane (`THREE.NoBlending`, `fog: false`) so benches, pillars, and sculptures naturally occlude the live pages. Includes a **Live Walls / Art Mode** HUD toggle and automatic nearest-2 mobile iframe throttling.
- **Public Theme Picker vs. Localhost-Only Customizer**: Every visitor can switch among all 8 marble themes (`#btn-marble-theme` / `#theme-popover`, persisted via `portfolio_gallery_theme_v1` and synced with `/editions/`), while exhibit metadata customization (`#btn-modal-edit-toggle`, `#modal-edit-form`, and exhibit `localStorage` overrides) is strictly gated to `localhost`, `127.0.0.1`, `[::1]`, and `file:` origins and removed from DOM on public deployments.
- **Desktop FPS Mouse-Look (Pointer Lock)**: Clicking **Enter Gallery** binds the mouse cursor directly to camera yaw/pitch (`movementX`/`movementY` clamped at `±120px`). Opening the Theme Picker cleanly releases and pauses Pointer Lock until dismissed. Aim the center reticle at any monolith and click (or press `E`) to open the Live Interactive Inspector Modal; press `Esc` at any time to free the cursor.
- **Mobile & Touch**: Responsive HUD across `320px`, `390px`, and `768px`, touch-drag camera look (`touch-action: none`), on-screen D-Pad movement, unbroken rounded-pill horizontal edition dock, and live interactive previews + quick-jump case-study pills inside the inspector modal.
- **GPU & Runtime Governance**: Caches marble texture bundles per theme ID, disposes replaced plaque/screen textures, hoists per-frame `THREE.Vector3` scratch objects outside `animate()`, pauses rendering on background tabs via `visibilitychange`, and cleanly reveals working 2D fallback links if WebGL is unavailable.

Archived editions retain their original visual implementation and bundled local assets under `public/designs/`. A small return link leads back to the chooser; project-detail links from those older pages use the current canonical project briefings. `npm run archive:designs` rebuilds those snapshots from the pinned Git commits when the repository history is available. Normal install, local development, and production builds use the already-committed snapshots and do not require Git history at build time.

## The redesign

### Living filament — full homepage

The approved direction now spans **all fourteen scenes**, from the opening AA signature through the introduction, three working principles, selected-work introduction, six projects, capabilities, and contact/footer. The same fixed-topology ribbon evolves into loops, folded frames, a figure-eight, communicating loops, stepped folds, an orbital coil, interlocking forms, a helix, a canopy, and a lattice before thinning into the filament. Artwork travels through alternating negative-space compositions; screenshots remain inside the project briefings.

- Desktop retains right-to-left storytelling driven by native scroll. Mobile keeps natural vertical scrolling with reserved artwork areas.
- One shared scroll value controls the artwork and text. The filament is 1 CSS pixel at 32% opacity, with travelling ripples rather than a bright cable outline.
- The existing first-visit choice, labeled motion control, smooth intro skip, full-screen menu, project links, and full-name footer remain available.
- No new packages, APIs, accounts, environment variables, or paid services are needed.

**Evidence:** [full story recording](docs/ribbon-home/story.webm) · [artwork-only recording](docs/ribbon-home/artwork.webm) · [composition report](docs/ribbon-home/composition.json) · [interaction report](docs/ribbon-home/flow.json). These are local browser results, not a claim that a deployment was inspected.

The desktop regression samples all 14 settled scenes at 768×900, 1024×768, 1440×900, 1920×1080, and 1440×650, plus 131 intermediate scroll positions at 1440×900. It checks the filament and padded ribbon centerline against rendered text above 5% opacity, including the fixed header/progress rail; the final run reported zero intersections and zero browser errors. Mobile checks cover all 14 sections at 320 and 390 pixels. The local unrecorded run measured 18 ms median / 18.1 ms p95 frame intervals and 2.4 ms median / 3.9 ms p95 CPU draw submission. This is local evidence, not a promise of identical performance on every device or a proof over every possible viewport.

Both production builds passed the same browser interaction checks: smooth intro navigation, refresh scrolling, menu Escape/close-on-navigation, motion-toggle restoration, keyboard navigation, project-page refresh/Back, reduced motion, and forced WebGL fallback. Local first-scroll response measured 82 ms for the root output and 95 ms for the [Pages output](docs/ribbon-home/flow-pages.json). Vite retains its warning about the deferred Three.js chunk exceeding 500 kB; the initial page does not wait for that bundle. Production deployment status is deliberately not polled.

The homepage markup is authored in `src/templates/living-home.mjs` and generated by `scripts/generate.mjs`. Edit scene poses/routes in `src/motion-study/choreography.mjs`, responsive layouts in `src/ribbon-home.css`, and rendering/lifecycle coordination in `src/ribbon-home.js`. The shared beveled-ribbon renderer is `src/motion-study/ribbon.js`; project content remains in `src/content/projects.mjs`.

For local verification, start `npm run dev -- --port 5184`, then run `node scripts/check-ribbon-study.mjs`, `node scripts/verify-ribbon-home.mjs`, and `node scripts/check-ribbon-home-flow.mjs`. The browser scripts use Playwright and installed Microsoft Edge. Set `PLAYWRIGHT_MODULE` if using an existing Playwright installation. Captures go to ignored `tmp/` folders. Run `node scripts/record-ribbon-home.mjs` for motion evidence; Playwright's FFmpeg helper must be installed (`npx playwright install ffmpeg`).

### Approved four-scene study — historical checkpoint

The original approval checkpoint remains at **`/motion-study/`**. Its recorded evidence below documents the four-scene prototype before full homepage integration; the current homepage uses the expanded shared choreography.

- One fixed-topology beveled ribbon releases the AA signature into an open loop, folded frame, and nested curves. Parallel-transported frames keep the cross-section coherent while its centerline deforms.
- A **1 CSS-pixel, 32%-opacity warm-grey filament** follows the same motion field. There is no bloom or white cable outline.
- Artwork alternates between right, lower-left, upper-right, and left-center compositions. Text has a shorter lateral travel path to preserve its reading space.
- Desktop uses native scrolling with a short visual interpolation; mobile uses vertical layouts with dedicated artwork space. Deferred WebGL initialization never gates scrolling.
- Cached poses and preallocated geometry buffers avoid rebuilding meshes. This prototype uses CPU deformation rather than claiming GPU morph-target interpolation.

**Review:** [full browser recording](docs/motion-study/ribbon-study.webm) · [artwork-only recording](docs/motion-study/ribbon-isolated.webm) · [browser test report](docs/motion-study/results.json).

![Actual browser capture of the ribbon prototype](docs/motion-study/scene-0.png)

To try it locally, follow the Node.js 24 setup below, run `npm run dev`, then open `http://localhost:5173/motion-study/`. Scroll normally, reverse direction, try **Skip to introduction**, and toggle **Motion on/off**. No accounts, environment variables, new backend, or paid services are required.

Prototype source:

| File | Responsibility |
| --- | --- |
| `motion-study/index.html` / `study.css` | Four editorial layouts and responsive negative space |
| `src/motion-study/choreography.mjs` | Cached poses, scene anchors, travel curves, and shared gust field |
| `src/motion-study/ribbon.js` | Fixed-topology beveled surface and studio lighting |
| `src/motion-study/main.js` | Native-scroll timeline, filament, controls, and deferred rendering |

Checks: `node scripts/check-ribbon-study.mjs` tests continuity and reversibility. With Playwright installed and Microsoft Edge available, run `node scripts/check-study-controls.mjs`, `node scripts/check-study-clearance.mjs`, and `node scripts/verify-ribbon-study.mjs` against the local server on port 5184 (`npm run dev -- --port 5184`). For recordings, install Playwright's FFmpeg helper (`npx playwright install ffmpeg`). `PLAYWRIGHT_MODULE` can point to an existing Playwright installation; `PLAYWRIGHT_BROWSERS_PATH` can select its browser/helper cache. Captures default to ignored `tmp/ribbon-study/`.

The user approved this direction before the remaining scenes were implemented. Browser captures are evidence of local behavior, not deployment verification.

Local verification covered 320, 390, 768, 1024, 1440, and 1920-pixel widths plus a 1440×650 laptop view. The 61-position desktop sweep found no ribbon/filament intersections with visible text at its tested opacity threshold (25%). The refresh test observed the first scroll in 72 ms; intro skipping progressed through eight distinct scroll positions. Unrecorded rendering measured 17.7 ms median / 18.3 ms p95 animation-frame intervals and 5.3 ms median / 8.4 ms p95 CPU draw submission time on this machine. These are local measurements, not a cross-device frame-rate guarantee. Keyboard controls, toggle restoration, OS reduced motion, and forced WebGL fallback passed. Both root and `/Portfolio/` builds passed; Vite still reports the deferred Three.js chunk above 500 kB.

### Earlier design notes — superseded animation, retained site features

- **Latest update:** a gently eased, layered **right-to-left** desktop story connects **14 scenes, including the complete footer**. Native scroll input remains immediate, with no opening hold or reload entrance animation. Mobile uses natural **bottom-to-top** scrolling instead of a horizontal track.
- **Text-safe scene composition:** the hero now reserves separate areas for its headline, biography, controls, and artwork in both motion modes. Each section has its own formation position and cable route; long headings wrap before entering the artwork area. Mobile uses smaller formations above the reading area. The artwork gently recedes before the footer wordmark.
- **Living wire + restored chrome AA:** the cable itself unwinds, travels, and gathers into drawings using a shared SVG/WebGL curve. Stronger layered waves keep it moving between formations. A separate beveled metallic AA sculpture bends vertex-by-vertex under smooth, irregular gusts, with independently moving letters and studio reflections. Its movement complements the string rather than replacing the string's deformation.
- **Skip to introduction** is a raised, filled button with hover/press/focus states. Clicking it smoothly glides to the next section on desktop and mobile; reduced-motion mode, refresh restoration, and keyboard focus remain immediate.
- Native cross-document View Transitions connect project titles and linework to their briefing pages, while keeping the header anchored. Other page changes share the same lateral visual language (vertical on mobile). Navigation begins immediately; wheel, touch, or keyboard input can interrupt a handoff. Unsupported browsers use regular links.
- Project screenshots and artwork appear inside their briefing pages, not on the homepage or project index. The landing showcase uses oversized titles, project stacks, and original line illustrations.
- A first-visit animation chooser explains both modes. The always-visible **Animations on/off** control includes a keyboard-accessible information label. The choice is retained across refreshes and navigation for the current browsing session.
- Optional WebGL setup waits until after consent and scroll idle; only visible sculptures initialize. The initial page and scrolling never wait for the 3D bundle. Shader compilation completes asynchronously before the sculpture appears.
- The shared footer now displays the complete **AREEB AZHAR** wordmark.
- A near-black and warm-ivory visual system with self-hosted Manrope typography.
- An original procedural metallic AA sculpture and continuous cable share one renderer and precomputed studio reflections. Supporting pages retain their AA identity sculpture.
- Geometric transformations follow the same eased story position on desktop and the document’s natural section progression on mobile.
- Six expansive, typography-led project showcases with distinct line illustrations; real project media lives in the briefings.
- **24 generated content pages:** the current `/portfolio/` home, About/Approach, Projects, Capabilities, Contact, and **19 canonical project briefings**.
- A root design gallery plus four earlier visual generations directly navigable under `/designs/<edition>/`.
- An opaque full-screen navigation menu with keyboard focus management, Escape dismissal, and scroll restoration.
- A searchable archive, direct project URLs, browser Back support, and next-project navigation.
- The latest four-year education/building history and GitHub profile identity, retained on the About page.
- Session-persistent motion preferences, system reduced-motion support, a static SVG fallback, and offscreen rendering suspension.

The visual direction is inspired by [Mohamed Elgazzar’s portfolio](https://www.thisisgazzar.com/en). The AA identity, geometry, wording, project information, and implementation belong to this portfolio; the reference’s branding and assets are not included.

![First-visit animation choice, captured from the running portfolio](docs/screenshots/animation-choice.png)

![Twelve actual frames: the wire releases a frame, flows, and gathers into a ring as the visitor scrolls](docs/screenshots/living-wire-scroll-sequence.png)

The [local behavior test report](docs/verification/living-wire-results.json) records the intro glide positions, rendered pixel differences, idle motion, refresh response, and mobile checks. It does not claim deployment verification.

![Text-safe approach scene with the restored metallic AA](docs/screenshots/wind-approach.png)

The composition regression checks cover 33 desktop scene/width combinations at 1920, 1440, and 1024 pixels, plus six additional project/capability combinations and mobile captures. They check actual text bounds, cable samples, sculpture clearance, and hero controls. Motion tests also verify twelve rendered deformation frames, smooth intro navigation, reduced motion, and an ungated first scroll after refresh.

## Explore the work

| Project             | Engineering focus                                                      | Source                                                              |
| ------------------- | ---------------------------------------------------------------------- | ------------------------------------------------------------------- |
| RustBot             | Rust server, chatbot knowledge matching, browser UI, and external APIs | [Repository](https://github.com/AREEB-AZHAR/RustBot)                |
| Tally               | Flutter finance ledger, SQLite, analytics, Firebase integration        | [Repository](https://github.com/AREEB-AZHAR/flutter_calculator_new) |
| GraviPop            | Rust game loop, physics, rendering, and cross-platform input           | [Repository](https://github.com/AREEB-AZHAR/gravipop-mobile)        |
| Degree Verification | Hyperledger Fabric, credential issuance, and public verification       | [Repository](https://github.com/AREEB-AZHAR/Degree-blockchain)      |
| CHRONOS             | 3D cosmic scroll-through-time experience (Next.js 16, Three.js, GLSL)  | [Repository](https://github.com/AREEB-AZHAR/CHRONOS-The-Story-of-Everything) · [Live](https://chronos-the-story-of-everything.vercel.app) |
| Bunetto             | Ecommerce presentation, configurable cart, and WhatsApp order handoff  | [Repository](https://github.com/AREEB-AZHAR/Bunetto)                |

The archive retains Unity work, ChainShield, a trading-bot foundation, coursework, freelance Shopify work, cryptography experiments, indicators, AI game agents, architecture tooling, and personal web experiments. Earlier names and supporting work resolve to their canonical project and relevant section.

Project pages distinguish application screenshots, icons, supporting artwork, and conceptual diagrams. GraviPop and Bunetto use the supplied gameplay and website captures. Local-only work remains discoverable without invented repository links or production claims.

![Project briefing with the supplied Bunetto website capture](docs/screenshots/bunetto-briefing.png)

## Internship certificate

The About page includes the actual [completion certificate](public/certificates/rust-internship-areeb-azhar.pdf) for the **nine-week hybrid internship in Blockchain Technology and Rust Programming**, jointly delivered by **Hazara University, Mansehra, and Rockstable**, awarded in **September 2026**. RustBot’s briefing explains the associated backend, API, and frontend work.

## Run locally

### Prerequisites

- **Node.js 24.x**, as specified in `package.json`; install the matching Node release with npm included.
- Git and a modern browser. WebGL is optional: the site has an SVG fallback.
- No API keys, database, SDK, JDK, or `.env` file are required.

```bash
git clone https://github.com/AREEB-AZHAR/Portfolio.git
cd Portfolio
npm ci
npm run dev
```

Open the URL printed by Vite, normally `http://localhost:5173/`. The predev command generates all pages automatically. If a port is occupied, Vite prints the alternative port it selected.

### Build and preview

For a domain-root deployment, including Vercel:

```bash
npm run build
npm run preview
```

For GitHub Pages under `/Portfolio/`:

```bash
npm run build:pages
npm run preview -- --base=/Portfolio/
```

Open the printed preview URL, including `/Portfolio/` for the Pages build. Both builds generate `dist/`. Their prebuild hooks regenerate pages and validate the project content before bundling.

## Architecture

```text
src/
  content/projects.mjs     Project records, case-study content, capabilities
  templates/gallery-3d.mjs Interactive Three.js 3D 8-pavilion marble gallery with Pointer Lock & public theme picker
  templates/design-gallery.mjs  Synced 2D five-edition portfolio selector at /editions/ with 8-shade pill bar
  fluid-curtain.js         WebGL vertical pleated gray silk curtain shader, wind/pointer sway, 16-ripple ring buffer & 2D fallback
  sculpture.js             Procedural Three.js scenes and rendering lifecycle
  horizontal.js            Native vertical-scroll to negative-X story mapping
  templates/living-home.mjs Fourteen-scene editorial homepage template with project backdrops & responsive cards
  ribbon-home.js           Shared timeline, fluid curtain tint sync, backdrop parallax, filament & 3D stage coordinator
  ribbon-home.css          Desktop horizontal (>=861px), short-laptop, reduced-motion, and mobile (<=860px) compositions
  motion-study/choreography.mjs Cached ribbon poses and authored travel routes
  motion-study/ribbon.js   3D beveled obsidian/metallic-glass showcase plates (14 scenes) & studio lighting
  thread.js                Earlier wire renderer (retained historical implementation)
  living-strand.mjs        Earlier curve sampler (retained regression reference)
  continuous-sculpture.js  Earlier fixed-camera wire renderer
  wind-sculpture.mjs       Beveled chrome AA with vertex-level bending
  wind-field.mjs           Continuous irregular gusts and layered sway
  strand-geometry.mjs      Dynamic open-tube vertices and normals
  page-transitions.mjs     Early native page-handoff and shared-title setup
scripts/
  generate.mjs             Shared templates and static HTML generation
  archive-designs.mjs      Rebuild four historical pages from pinned Git commits
  check-design-gallery.mjs Static route, 8-theme switcher, localhost security, fluid curtain, archive & asset validation
  check-content.mjs        Content, route, related-link, and media validation
  check-ribbon-study.mjs   All-scene fixed-topology and continuity checks
  verify-ribbon-home.mjs   Responsive text/art clearance and transition sweep
  check-ribbon-home-flow.mjs Menu, motion, project routes, mobile and fallback checks
  record-ribbon-home.mjs   Full-story and artwork-only browser recordings
  check-strand.mjs         Real deformation, endpoint, continuity and buffer checks
  verify-browser.mjs       Browser regression checks and screenshot capture
  verify-horizontal.mjs    Desktop scenes, mobile flow, startup, page-handoff QA
  verify-living-wire.mjs   Pixel-level scroll deformation and smooth-button QA
  verify-scene-composition.mjs  Text/art clearance and responsive scene captures
  bake-studio.mjs          Optional offline studio reflection precomputation
public/
  textures/                Rose-quartz agate & rose-gold silk bookmatched marble slabs
  designs/                 Four self-contained historical portfolio snapshots
  projects/                Original screenshots and project artwork
  certificates/            Actual internship PDF and preview
  fonts/                   Self-hosted Manrope files and SIL Open Font License
  lighting/                Precomputed studio reflections; no runtime PMREM bake
docs/screenshots/           Real desktop & mobile screenshots of the 3D museum, /editions/, and /portfolio/
docs/ribbon-home/           Homepage captures and verification evidence
main.js                    Menu, scrolling, motion controls (>860px horizontal), search, email composer
style.css                  Shared visual system, responsive header (>=44px targets), and layouts
vite.config.js             Multi-page entries and split 3D bundle
```

`scripts/generate.mjs` renders the 3D archive gallery root (`/`), the preserved 2D five-edition selector (`/editions/`), and the shared header, navigation, footer, and current portfolio pages into real HTML entry points. Vite then produces static files, so gallery choices, project links, direct routes, and refreshes work without an SPA rewrite rule. `vite.config.js` includes `/`, `/editions/`, and `/portfolio/` as HTML entry points.

The generated `editions/`, `portfolio/`, `about/`, `projects/`, `capabilities/`, and `contact/` source folders are ignored by Git. They are recreated by the npm scripts. The root `index.html` is generated from `src/templates/gallery-3d.mjs` and retained as the landing-page entry. Historical pages and their assets are committed under `public/designs/`; the regular build does not need access to old Git objects. **Edit the manifest or templates, not generated HTML.**

To deliberately refresh the archived editions from their recorded commits, run `npm run archive:designs` before `npm run generate`. This requires those pinned commits to exist in the local Git history.

### Update a project

1. Edit its record in `src/content/projects.mjs`. Each project has a stable slug, context, stack, challenge, implementation, decisions, outcome, and workflow.
2. Put real media in `public/projects/`, and set its path, alternative text, and media kind in the record. Preserve the difference between artwork and an actual interface capture.
3. Add optional sections for earlier versions, supporting tools, or related source repositories. Keep claims grounded in the project itself.
4. Run `npm run generate`, `npm test`, and the relevant production build. The generator adds the project to the index and produces `/projects/<slug>/` automatically.

Six records are marked `featured`; those appear in the homepage story. Capabilities link to project slugs in the same manifest. Update the image dimension map in `scripts/generate.mjs` when adding imagery to preserve reserved layout space.

## Interaction and accessibility

- The base HTML contains the content and navigation; animation progressively enhances it.
- Before animation consent, the page uses the static SVG and does not initialize WebGL. Three.js loads in a separate bundle after an idle interval; rendering pauses offscreen and in background tabs, pixel density is capped, and touch layouts use a lighter scene cadence. Studio reflections are baked from the original Three.js RoomEnvironment once, avoiding synchronous reflection generation in each visitor’s browser.
- Native document scrolling drives a **right-to-left** desktop track with a short frame-rate-independent presentation ease, layered title/linework depth, and a final full-name footer scene. The document itself is never smoothed or wheel-intercepted. Clicked section shortcuts glide with native smooth scrolling; refresh restoration and keyboard-focus jumps remain immediate. Left advances and Right returns to the previous scene. Supporting pages keep editorial content vertical and join a matching right-to-left footer finale. Below 768px, all sections and footers remain naturally vertical.
- Early, inline `pageswap`/`pagereveal` listeners enable native multi-page transitions without a render-blocking script request or a client-side router. Project titles and geometry become shared elements. Reloads do not run a handoff, reduced-motion mode skips it, and browser Back restores the original scene.
- The root gallery selects a **design generation**; it is separate from the animation chooser shown by the current `/portfolio/` design. Motion choice survives refreshes and internal navigation through `sessionStorage`; a new session asks again. The device’s reduced-motion setting recommends the static option, and Escape chooses it. Without JavaScript, the gallery and content remain usable.
- Turning animations off restores the vertical document and stops GPU rendering. Turning them on preserves the current scene. The header button always states its status, and its information label appears on hover or keyboard focus.
- Native modal navigation provides focus containment. Closing restores focus and document scrolling.
- The contact form validates locally and opens a **mailto draft**. It does not transmit a message or claim that an email was sent; the visitor reviews and sends it in their email application.
- Images reserve their dimensions, retain their aspect ratios, and load lazily. Fonts are served locally.

## Verification

```bash
npm test
```

This regenerates the site and checks unique routes, required content, asset existence, HTTPS source links, related-project references, and the six featured records. The wire check validates fixed offscreen endpoints, actual vertex deformation, reversible poses, finite buffers, and continuity for small scroll steps across three aspect ratios. Both prebuild hooks include it.

The required gallery check validates the five choices, each historical snapshot, return links, and local resources. The optional browser suite checks the 24 current-content routes and their internal resources, five viewport widths, menu dismissal/focus/scroll restoration, archive filtering, project refresh/Back/Next behavior, certificate access, motion persistence, and WebGL fallback. It also captures screenshots.

To run it with your own Chromium installation:

```bash
npm install --no-save --package-lock=false playwright
npx playwright install chromium
# Start npm run dev in another terminal, then:
node scripts/verify-browser.mjs http://localhost:5173/portfolio/
node scripts/verify-horizontal.mjs http://localhost:5173/portfolio/
node scripts/verify-living-wire.mjs http://localhost:5173/portfolio/
node scripts/verify-scene-composition.mjs http://localhost:5173/portfolio/
```

Use the actual server port if Vite selected a different one. For a Pages preview, supply its complete base URL, for example `http://localhost:4173/Portfolio/`. Screenshots go to ignored `tmp/qa/` (general suite) or `tmp/horizontal-qa/` (horizontal suite). `SCREENSHOT_DIR` changes that location, `BROWSER_CHANNEL=msedge` selects installed Edge, and `PLAYWRIGHT_MODULE` can point to an existing Playwright package. `QA_LIGHT=1` runs the alternate-build layout checks at 390px and 1440px while retaining route and resource checks.

The focused living-wire suite takes **12 actual rendered frames during small wheel scrolls**, with page text hidden to isolate the wire. It compares pixel changes, checks that scroll-driven deformation exceeds idle motion, verifies the SVG path changes, and writes a motion contact sheet plus `results.json`. It also samples the intro button’s intermediate scroll positions, checks its filled/raised appearance, and exercises mobile SVG fallback and smooth skipping. It needs the optional `sharp` package (`npm install --no-save --package-lock=false playwright sharp`); `SHARP_MODULE` can point to an existing installation. These are local behavior tests, not deployment-status checks.

The broader cinematic suite retains layout, navigation, and reduced-motion checks. Set `QA_SHORT=1` for short phones, or `QA_LANDSCAPE=1` for compact desktop heights. Timing output is a local smoke-test measurement, not a universal performance guarantee.

### Rebuild studio lighting (optional)

The precomputed lighting asset is committed; ordinary setup and deployment do **not** require Playwright or an asset bake. Only regenerate it after intentionally changing the studio environment or compatible Three.js texture layout. With the dev server running and the optional browser-test prerequisites installed:

```bash
node scripts/bake-studio.mjs http://localhost:5173/scripts/studio-bake.html
```

This writes `public/lighting/studio.cubeuv.bin.gz`: a gzip-compressed, little-endian width/height header followed by RGBA half-float CubeUV pixels. Runtime loading handles both raw gzip bytes and hosts that transparently decode gzip. Rebuild and visually verify the sculpture after regenerating it.

## Deployment

**Vercel:** `vercel.json` runs `npm ci` and `npm run build`, serves `dist/`, and uses Node.js 24.x from `package.json`. Import the repository with its root as the project root. Real static page directories provide nested URLs without a catch-all rewrite.

**GitHub Pages:** pushes to `main` trigger `.github/workflows/deploy.yml`. It installs locked dependencies, runs `npm run build:pages`, uploads `dist/`, and deploys to Pages. Asset URLs use `/Portfolio/`; internal navigation and certificate links remain relative to the current deployment.

For a release, validate content, build both variants, run the browser checks against the built files, and then commit and push. To roll back, revert the release commit and let the same workflow publish the previous version.

## Credits and contact

Manrope is distributed under the [SIL Open Font License](public/fonts/OFL.txt). Project screenshots and the internship certificate were supplied for this portfolio. The sculpture and line illustrations are generated in code.

**Areeb Azhar** · Karachi, Pakistan · [areebazhar3@gmail.com](mailto:areebazhar3@gmail.com)
