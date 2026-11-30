import {
  clamp,
  mix,
  sampleRibbon,
  sceneState,
  smooth,
} from "./motion-study/choreography.mjs";
import { createFluidCurtain } from "./fluid-curtain.js";

// Subtle tonal harmonies for the gray silk curtain per scene (always stays
// decisively architectural gray silk — mix capped softly <= 0.14).
const SCENE_TINTS = [
  [0.64, 0.65, 0.67, 0.0], // 00 Hero
  [0.60, 0.64, 0.70, 0.05], // 01 Beyond the interface
  [0.65, 0.64, 0.61, 0.04], // 02 Understand
  [0.61, 0.65, 0.69, 0.05], // 03 Clarify
  [0.66, 0.64, 0.60, 0.04], // 04 Deliver
  [0.66, 0.63, 0.59, 0.05], // 05 Selected work
  [0.78, 0.54, 0.42, 0.12], // 06 RustBot
  [0.42, 0.70, 0.58, 0.14], // 07 Tally
  [0.62, 0.50, 0.80, 0.14], // 08 GraviPop
  [0.46, 0.62, 0.78, 0.12], // 09 Degree Verification
  [0.80, 0.66, 0.44, 0.12], // 10 CHRONOS
  [0.78, 0.62, 0.40, 0.12], // 11 Bunetto
  [0.60, 0.65, 0.70, 0.05], // 12 Capabilities
  [0.66, 0.65, 0.62, 0.02], // 13 Let's talk
];

export function createRibbonStory(host, story) {
  if (!host) return null;
  const art = host.querySelector(".ribbon-atmosphere"),
    curtainHost = host.querySelector(".fluid-curtain-host"),
    backdropsWrap = host.querySelector(".ribbon-backdrops"),
    backdrops = [...host.querySelectorAll(".project-backdrop")],
    stage = host.querySelector(".ribbon-stage"),
    svg = host.querySelector(".ribbon-filament"),
    path = svg.querySelector("path"),
    panels = [...host.querySelectorAll(".ribbon-panel")];

  const curve = new Float32Array(771),
    frames = [],
    costs = [];

  const isWallPreview =
    typeof window !== "undefined" &&
    new URLSearchParams(window.location.search).get("preview") === "1";

  const curtain =
    !isWallPreview && curtainHost ? createFluidCurtain(curtainHost) : null;

  let renderer = null,
    attempted = false,
    loading = false,
    raf = 0,
    last = 0,
    lastInput = performance.now(),
    idle = 0,
    phase = 0,
    disposed = false;

  const active = () =>
    !isWallPreview &&
    document.documentElement.classList.contains("motion-full");
  const paused = () =>
    document.hidden || disposed || Boolean(document.querySelector("dialog[open]"));

  function updateBackdrops(currentPhase) {
    if (!backdropsWrap) return;
    const isHoriz = Boolean(story?.isHorizontal());
    if (!isHoriz) {
      backdropsWrap.style.opacity = "0";
      backdropsWrap.style.visibility = "hidden";
      return;
    }
    backdropsWrap.style.opacity = "1";
    backdropsWrap.style.visibility = "visible";

    for (const el of backdrops) {
      const idx = Number(el.dataset.sceneIndex);
      const delta = currentPhase - idx;
      const dist = Math.abs(delta);
      const weight = dist >= 0.96 ? 0 : 1 - smooth(0.14, 0.94, dist);
      el.style.opacity = weight.toFixed(4);
      el.style.visibility = weight > 0.004 ? "visible" : "hidden";
      if (weight > 0.004) {
        const media = el.querySelector(".backdrop-media");
        if (media) {
          media.style.transform = `translate3d(${(delta * -34).toFixed(2)}px, 0, 0) scale(1.045)`;
        }
      }
    }
  }

  function syncCurtainScene(currentPhase) {
    if (!curtain) return;
    const p = clamp(currentPhase, 0, SCENE_TINTS.length - 1);
    const iA = Math.min(SCENE_TINTS.length - 2, Math.floor(p));
    const u = smooth(0, 1, p - iA);
    const a = SCENE_TINTS[iA];
    const b = SCENE_TINTS[iA + 1];
    curtain.setScrollOffset(p);
    curtain.setTint(
      mix(a[0], b[0], u),
      mix(a[1], b[1], u),
      mix(a[2], b[2], u),
      mix(a[3], b[3], u),
    );
  }

  function filament(opts) {
    sampleRibbon(phase, { ...opts, out: curve });
    const w = innerWidth,
      h = innerHeight,
      s = sceneState(phase),
      xy = (i) => [
        (curve[i] / ((8 * w) / h) + 0.5) * w,
        (0.5 - curve[i + 1] / 8) * h,
      ],
      first = xy(0),
      end = xy(curve.length - 3);
    const y0 = s.route[0] * h,
      y1 = s.route[1] * h;
    function arc(a, b, c, d, move = false) {
      let out = "";
      for (let i = 0; i <= 64; i++) {
        const t = i / 64,
          v = 1 - t,
          x =
            v * v * v * a[0] +
            3 * v * v * t * b[0] +
            3 * v * t * t * c[0] +
            t * t * t * d[0],
          y =
            v * v * v * a[1] +
            3 * v * v * t * b[1] +
            3 * v * t * t * c[1] +
            t * t * t * d[1],
          wave =
            Math.sin(t * Math.PI) ** 2 *
            (5 * Math.sin(t * Math.PI * 2 - opts.time * 0.65 + phase) +
              1.6 * Math.sin(t * Math.PI * 5 - opts.time * 1.13));
        out += `${i === 0 && move ? "M" : "L"}${x.toFixed(2)},${(y + wave).toFixed(2)}`;
      }
      return out;
    }
    let d = arc(
      [-30, y0],
      [w * 0.18, y0 - 25],
      [first[0] - w * 0.13, first[1] + 25],
      first,
      true,
    );
    for (let i = 3; i < curve.length; i += 3) {
      const [x, y] = xy(i);
      d += `L${x.toFixed(2)},${y.toFixed(2)}`;
    }
    const leftExit = 1 - smooth(0.4, 0.6, s.center[0]);
    d += arc(
      end,
      [end[0] + w * (0.08 - 0.105 * leftExit), end[1] + (y1 - end[1]) * 0.95],
      [w * (0.78 - 0.2 * leftExit), y1 + 25],
      [w + 30, y1],
    );
    svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
    path.setAttribute("d", d);
  }

  function tick(time) {
    raf = 0;
    if (!active() || paused() || !story?.isHorizontal()) {
      art.classList.remove("has-3d-stage");
      return;
    }
    const dt = time - last;
    last = time;
    phase = story.getProgress();

    updateBackdrops(phase);
    syncCurtainScene(phase);

    art.style.clipPath = "none";
    const opts = { aspect: innerWidth / Math.max(1, innerHeight), time: time / 1000 };
    const start = performance.now();
    filament(opts);
    renderer?.draw(phase, opts);
    art.classList.toggle("has-3d-stage", stage.classList.contains("ready"));
    if (renderer && costs.length < 2400) {
      costs.push(performance.now() - start);
      if (dt > 0 && dt < 250) frames.push(dt);
    }

    window.__ribbonStory.phase = phase;
    window.__ribbonStory.ready = Boolean(renderer);
    raf = requestAnimationFrame(tick);
  }

  function start() {
    if (!raf && active() && !paused() && story?.isHorizontal()) {
      last = 0;
      raf = requestAnimationFrame(tick);
    }
  }

  function update() {
    phase = story ? story.getProgress() : 0;
    syncCurtainScene(phase);
    if (story?.isHorizontal()) {
      start();
    } else {
      window.__ribbonStory.phase = phase;
    }
  }

  function queue() {
    clearTimeout(idle);
    if (
      renderer ||
      attempted ||
      loading ||
      !active() ||
      paused() ||
      !story?.isHorizontal()
    )
      return;
    idle = setTimeout(async () => {
      if (performance.now() - lastInput < 180) {
        queue();
        return;
      }
      if (!active() || paused() || !story?.isHorizontal()) return;
      attempted = true;
      loading = true;
      try {
        const module = await import("./motion-study/ribbon.js");
        renderer = await module.createRibbonRenderer(stage);
        if (!active() || !story?.isHorizontal()) {
          stage.classList.remove("ready");
          art.classList.remove("has-3d-stage");
        } else if (renderer) {
          art.classList.add("has-3d-stage");
        }
      } catch (e) {
        console.warn("Using filament fallback:", e.message);
      }
      loading = false;
    }, 120);
  }

  function refresh() {
    const isActive = active();
    const isPaused = paused();
    curtain?.setReduced(!isActive || isPaused);
    phase = story ? story.getProgress() : 0;
    updateBackdrops(phase);
    syncCurtainScene(phase);

    if (!isActive || isPaused || !story?.isHorizontal()) {
      cancelAnimationFrame(raf);
      raf = 0;
      clearTimeout(idle);
      art.classList.remove("has-3d-stage");
    } else {
      if (renderer) {
        stage.classList.add("ready");
        art.classList.add("has-3d-stage");
      }
      start();
      queue();
    }
  }

  window.addEventListener(
    "pointermove",
    (ev) => {
      if (ev.pointerType === "mouse" && renderer?.setPointer) {
        renderer.setPointer(
          ev.clientX / Math.max(1, innerWidth) - 0.5,
          ev.clientY / Math.max(1, innerHeight) - 0.5,
        );
      }
    },
    { passive: true },
  );

  for (const event of ["scroll", "wheel", "touchmove"])
    addEventListener(
      event,
      () => {
        lastInput = performance.now();
        if (!active() || !story?.isHorizontal()) {
          phase = story ? story.getProgress() : 0;
          syncCurtainScene(phase);
          updateBackdrops(phase);
        }
        queue();
      },
      { passive: true },
    );

  addEventListener(
    "resize",
    () => {
      story?.update(true);
      curtain?.resize();
      refresh();
    },
    { passive: true },
  );

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      cancelAnimationFrame(raf);
      raf = 0;
    } else refresh();
  });

  document
    .querySelectorAll("dialog")
    .forEach((dialog) => dialog.addEventListener("close", refresh));

  addEventListener("pagehide", () => {
    disposed = true;
    cancelAnimationFrame(raf);
    raf = 0;
    clearTimeout(idle);
    curtain?.setReduced(true);
  });

  addEventListener("pageshow", () => {
    disposed = false;
    refresh();
  });

  window.__ribbonStory = {
    phase: 0,
    ready: false,
    curve,
    frames,
    costs,
    triggerRipple: (x, y, strength) => curtain?.triggerRipple(x, y, strength),
  };

  // Ensure static frame and backdrop state match initial mode
  refresh();

  return { refresh, update };
}
