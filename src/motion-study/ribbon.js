import * as THREE from "three";
import { loadStudio } from "../sculpture.js";
import {
  clamp,
  mix,
  sampleRibbon,
  sceneState,
  smooth,
} from "./choreography.mjs";

function resolveAssetUrl(relPath) {
  return `${import.meta.env.BASE_URL}${relPath.replace(/^\/+/, "")}`;
}

// 14 scene configurations aligned 1:1 with choreography.mjs scenes[0..13].
// Anchors keep the 3D beveled showcase strictly inside the open visual half
// opposite each scene's text column across all desktop aspect ratios.
const SCENE_SPECS = [
  {
    id: "hero",
    kicker: "01 / MONOGRAM STUDY",
    title: "AA · ARCHITECTURAL CORE",
    aspect: 1.24,
    anchor: [0.75, 0.50],
    maxH: 4.5,
    accent: [0.85, 0.82, 0.76],
    kind: "procedural",
    texSize: [1024, 1024],
  },
  {
    id: "about",
    kicker: "02 / SYSTEMS LAYER",
    title: "STACK ARCHITECTURE",
    aspect: 1.26,
    anchor: [0.25, 0.54],
    maxH: 4.4,
    accent: [0.72, 0.78, 0.86],
    kind: "procedural",
    texSize: [1024, 1024],
  },
  {
    id: "understand",
    kicker: "03 / SYSTEM TOPOLOGY",
    title: "DEPENDENCY GRAPH",
    aspect: 1.32,
    anchor: [0.73, 0.42],
    maxH: 4.2,
    accent: [0.78, 0.76, 0.69],
    kind: "procedural",
    texSize: [1024, 1024],
  },
  {
    id: "clarify",
    kicker: "04 / TIMING & STATE",
    title: "INTERACTION CURVE",
    aspect: 1.32,
    anchor: [0.26, 0.50],
    maxH: 4.2,
    accent: [0.76, 0.81, 0.86],
    kind: "procedural",
    texSize: [1024, 1024],
  },
  {
    id: "deliver",
    kicker: "05 / CLOSED LOOP",
    title: "MODEL → LOGIC → EXPERIENCE",
    aspect: 1.92,
    anchor: [0.50, 0.72],
    maxH: 2.45,
    wideCap: 0.54,
    accent: [0.84, 0.80, 0.72],
    kind: "procedural",
    texSize: [2048, 1024],
  },
  {
    id: "work-intro",
    kicker: "06 / EXHIBITION INDEX",
    title: "SIX FEATURED BUILDS",
    aspect: 1.36,
    anchor: [0.26, 0.49],
    maxH: 4.25,
    accent: [0.85, 0.79, 0.68],
    kind: "procedural",
    texSize: [1024, 1024],
  },
  {
    id: "rustbot",
    kicker: "07 / RUST · FULL-STACK",
    title: "RUSTBOT",
    aspect: 1.58,
    anchor: [0.74, 0.50],
    maxH: 4.0,
    accent: [0.89, 0.48, 0.26],
    kind: "image",
    image: "projects/rustbot-og.webp",
    fit: "cover",
    focusX: 0.64,
    texSize: [2048, 1024],
  },
  {
    id: "tally",
    kicker: "08 / MOBILE · FINANCE",
    title: "TALLY LEDGER",
    aspect: 1.04,
    anchor: [0.26, 0.50],
    maxH: 4.35,
    accent: [0.22, 0.68, 0.49],
    kind: "image",
    image: "projects/tally-ledger-512.png",
    fit: "studio-icon",
    texSize: [1024, 1024],
  },
  {
    id: "gravipop",
    kicker: "09 / RUST · GAME DEV",
    title: "GRAVIPOP",
    aspect: 0.62,
    anchor: [0.74, 0.48],
    maxH: 5.0,
    accent: [0.68, 0.45, 0.96],
    kind: "image",
    image: "projects/gravipop-gameplay.webp",
    fit: "portrait-crop",
    texSize: [512, 1024],
  },
  {
    id: "degree-verification",
    kicker: "10 / BLOCKCHAIN · TRUST",
    title: "DEGREE VERIFICATION",
    aspect: 1.76,
    anchor: [0.74, 0.50],
    maxH: 3.85,
    accent: [0.32, 0.64, 0.92],
    kind: "image",
    image: "projects/degree-verification.webp",
    fit: "contain-portal",
    texSize: [2048, 1024],
  },
  {
    id: "chronos",
    kicker: "11 / WEB · 3D COSMOS",
    title: "CHRONOS",
    aspect: 1.56,
    anchor: [0.26, 0.50],
    maxH: 4.05,
    accent: [0.95, 0.72, 0.34],
    kind: "image",
    image: "projects/chronos-cosmos.webp",
    fit: "cover",
    focusX: 0.50,
    texSize: [2048, 1024],
  },
  {
    id: "bunetto",
    kicker: "12 / ECOMMERCE · WEB",
    title: "BUNETTO",
    aspect: 1.58,
    anchor: [0.74, 0.46],
    maxH: 4.0,
    accent: [0.92, 0.66, 0.24],
    kind: "image",
    image: "projects/bunetto-showcase.webp",
    fit: "cover",
    focusX: 0.54,
    texSize: [2048, 1024],
  },
  {
    id: "capabilities",
    kicker: "13 / CAPABILITIES",
    title: "MULTI-STACK MATRIX",
    aspect: 1.24,
    anchor: [0.26, 0.50],
    maxH: 4.35,
    accent: [0.72, 0.79, 0.84],
    kind: "procedural",
    texSize: [1024, 1024],
  },
  {
    id: "contact",
    kicker: "14 / DIRECT STUDIO",
    title: "KARACHI · PKT",
    aspect: 1.48,
    anchor: [0.76, 0.28],
    maxH: 1.85,
    accent: [0.87, 0.83, 0.74],
    kind: "procedural",
    texSize: [1024, 1024],
  },
];

// Preserved & refined sculptural ribbon spline — slim brushed champagne-titanium
// architectural filament flowing gracefully behind the 3D glass showcase stage.
export function makeRibbonGeometry(count = 256, sides = 16) {
  const geometry = new THREE.BufferGeometry(),
    position = new Float32Array((count + 1) * sides * 3),
    uv = new Float32Array((count + 1) * sides * 2),
    indices = [];
  for (let i = 0; i <= count; i++)
    for (let j = 0; j < sides; j++) {
      const v = i * sides + j;
      uv[v * 2] = i / count;
      uv[v * 2 + 1] = j / sides;
      if (i < count) {
        const n = i * sides + ((j + 1) % sides);
        indices.push(v, v + sides, n, n, v + sides, n + sides);
      }
    }
  for (let j = 1; j < sides - 1; j++) {
    indices.push(0, j + 1, j);
    const end = count * sides;
    indices.push(end, end + j, end + j + 1);
  }
  geometry.setAttribute(
    "position",
    new THREE.BufferAttribute(position, 3).setUsage(THREE.DynamicDrawUsage),
  );
  geometry.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
  geometry.setIndex(indices);
  geometry.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 30);
  const line = new Float32Array((count + 1) * 3),
    tangent = new THREE.Vector3(),
    normal = new THREE.Vector3(),
    binormal = new THREE.Vector3(),
    previousT = new THREE.Vector3(),
    q = new THREE.Quaternion();
  function update(phase, opts) {
    sampleRibbon(phase, { ...opts, count, out: line });
    const state = sceneState(phase);
    for (let i = 0; i <= count; i++) {
      const a = Math.max(0, i - 1) * 3,
        b = Math.min(count, i + 1) * 3;
      tangent
        .set(
          line[b] - line[a],
          line[b + 1] - line[a + 1],
          line[b + 2] - line[a + 2],
        )
        .normalize();
      if (i === 0) {
        normal.set(0, 0, 1).cross(tangent).normalize();
        if (normal.lengthSq() < 0.001) normal.set(1, 0, 0);
      } else {
        q.setFromUnitVectors(previousT, tangent);
        normal.applyQuaternion(q);
        normal.addScaledVector(tangent, -normal.dot(tangent)).normalize();
      }
      previousT.copy(tangent);
      binormal.crossVectors(tangent, normal).normalize();
      const s = i / count,
        twist =
          0.18 * Math.sin(s * Math.PI * 3 + state.t * 0.5) +
          Math.sin(phase * Math.PI * 0.7) * s * 0.48;
      const c = Math.cos(twist),
        sn = Math.sin(twist),
        taper = 0.14 + 0.86 * Math.sin(Math.PI * s) ** 0.42;
      const size =
        opts.scale ?? state.scale * Math.min(1, (opts.aspect || 1.6) / 1.6);
      const release = 1 - 0.85 * smooth(12.25, 13, phase);
      // Sleek refined metallic filament framing the 3D gallery stage
      const width = 0.105 * taper * size * release,
        depth = 0.024 * taper * size * release;
      for (let j = 0; j < sides; j++) {
        const angle = (j / sides) * Math.PI * 2,
          co = Math.cos(angle),
          si = Math.sin(angle);
        const x = (Math.sign(co) * Math.abs(co) ** 0.42 * width) / 2,
          y = (Math.sign(si) * Math.abs(si) ** 0.42 * depth) / 2;
        const nx = x * c - y * sn,
          ny = x * sn + y * c,
          v = (i * sides + j) * 3;
        position[v] = line[i * 3] + normal.x * nx + binormal.x * ny;
        position[v + 1] = line[i * 3 + 1] + normal.y * nx + binormal.y * ny;
        position[v + 2] = line[i * 3 + 2] - 1.1 + normal.z * nx + binormal.z * ny;
      }
    }
    geometry.attributes.position.needsUpdate = true;
    geometry.computeVertexNormals();
    return line;
  }
  update(0, { aspect: 1.6, time: 0 });
  return { geometry, update, line };
}

function roundedRectPath(ctx, x, y, w, h, r) {
  const rad = Math.min(r, w * 0.5, h * 0.5);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

function rgbCss([r, g, b], a = 1) {
  return `rgba(${Math.round(r * 255)}, ${Math.round(g * 255)}, ${Math.round(b * 255)}, ${a})`;
}

// Crisp high-DPI procedural architectural & editorial artwork plates.
// Draws in exact 1:1 virtual proportions [0..spec.aspect*th] x [0..th]
// mapped cleanly onto the POT canvas (tw x th) so circles & typography never stretch.
function paintProceduralPlate(ctx, tw, th, spec) {
  const h = th;
  const w = spec.aspect * th;
  const accent = spec.accent;

  ctx.save();
  ctx.scale(tw / w, 1);

  // Deep architectural obsidian gallery gradient base
  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, "#121419");
  bg.addColorStop(0.48, "#0c0e12");
  bg.addColorStop(1, "#161920");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Subtle architectural studio spotlight
  const spot = ctx.createRadialGradient(
    w * 0.5,
    h * 0.42,
    w * 0.04,
    w * 0.5,
    h * 0.46,
    w * 0.64,
  );
  spot.addColorStop(0, rgbCss(accent, 0.2));
  spot.addColorStop(0.55, rgbCss(accent, 0.05));
  spot.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = spot;
  ctx.fillRect(0, 0, w, h);

  // Fine precision architectural reference grid
  ctx.strokeStyle = "rgba(220, 226, 236, 0.055)";
  ctx.lineWidth = 1;
  const cols = 12,
    rows = 12;
  for (let i = 1; i < cols; i++) {
    const x = Math.round((w * i) / cols) + 0.5;
    ctx.beginPath();
    ctx.moveTo(x, h * 0.08);
    ctx.lineTo(x, h * 0.88);
    ctx.stroke();
  }
  for (let j = 1; j < rows; j++) {
    const y = Math.round((h * j) / rows) + 0.5;
    ctx.beginPath();
    ctx.moveTo(w * 0.07, y);
    ctx.lineTo(w * 0.93, y);
    ctx.stroke();
  }

  // Inner calibrated hair-frame
  ctx.strokeStyle = "rgba(225, 228, 235, 0.16)";
  ctx.lineWidth = 1.5;
  ctx.strokeRect(w * 0.06, h * 0.07, w * 0.88, h * 0.86);

  // Corner registration ticks
  const tk = Math.min(w, h) * 0.025;
  ctx.strokeStyle = rgbCss(accent, 0.65);
  ctx.lineWidth = 2;
  for (const [cx, cy, dx, dy] of [
    [w * 0.06, h * 0.07, 1, 1],
    [w * 0.94, h * 0.07, -1, 1],
    [w * 0.06, h * 0.93, 1, -1],
    [w * 0.94, h * 0.93, -1, -1],
  ]) {
    ctx.beginPath();
    ctx.moveTo(cx + dx * tk, cy);
    ctx.lineTo(cx, cy);
    ctx.lineTo(cx, cy + dy * tk);
    ctx.stroke();
  }

  const cx = w * 0.5,
    cy = h * 0.47,
    r = Math.min(w, h) * 0.28;

  ctx.save();
  if (spec.id === "hero") {
    // Sculpted Architectural AA Monogram Study + Compass Arcs
    for (const k of [0.68, 0.95, 1.24]) {
      ctx.strokeStyle =
        k === 0.95 ? rgbCss(accent, 0.34) : "rgba(218, 222, 230, 0.13)";
      ctx.lineWidth = k === 0.95 ? 2 : 1.2;
      ctx.beginPath();
      ctx.arc(cx, cy, r * k, 0, Math.PI * 2);
      ctx.stroke();
    }
    // Degree ticks around outer compass
    ctx.strokeStyle = "rgba(220, 224, 232, 0.28)";
    for (let i = 0; i < 36; i++) {
      const a = (i / 36) * Math.PI * 2;
      const r0 = r * 1.24;
      const r1 = r * (i % 3 === 0 ? 1.32 : 1.28);
      ctx.lineWidth = i % 3 === 0 ? 2 : 1;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
      ctx.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
      ctx.stroke();
    }
    // Precision beveled metallic AA letterforms
    const grad = ctx.createLinearGradient(cx - r, cy - r, cx + r, cy + r);
    grad.addColorStop(0, "#f5f2ea");
    grad.addColorStop(0.5, "#b5b8bf");
    grad.addColorStop(1, "#ece7d9");
    ctx.strokeStyle = grad;
    ctx.lineWidth = Math.max(8, r * 0.082);
    ctx.lineJoin = "miter";
    ctx.lineCap = "square";
    // First A
    ctx.beginPath();
    ctx.moveTo(cx - r * 0.72, cy + r * 0.54);
    ctx.lineTo(cx - r * 0.24, cy - r * 0.56);
    ctx.lineTo(cx + r * 0.24, cy + r * 0.54);
    ctx.moveTo(cx - r * 0.54, cy + r * 0.16);
    ctx.lineTo(cx + r * 0.06, cy + r * 0.16);
    ctx.stroke();
    // Second A offset with sculptural depth
    ctx.strokeStyle = rgbCss(accent, 0.85);
    ctx.lineWidth = Math.max(6, r * 0.064);
    ctx.beginPath();
    ctx.moveTo(cx - r * 0.18, cy + r * 0.54);
    ctx.lineTo(cx + r * 0.30, cy - r * 0.56);
    ctx.lineTo(cx + r * 0.78, cy + r * 0.54);
    ctx.moveTo(cx + r * 0.02, cy + r * 0.16);
    ctx.lineTo(cx + r * 0.60, cy + r * 0.16);
    ctx.stroke();
  } else if (spec.id === "about") {
    // Exploded Isometric Systems Stack (Experience / Interaction / Logic / Data)
    const layers = [
      { dy: -0.78, label: "EXPERIENCE", alpha: 0.92 },
      { dy: -0.26, label: "INTERACTION", alpha: 0.68 },
      { dy: 0.26, label: "SYSTEM LOGIC", alpha: 0.48 },
      { dy: 0.78, label: "DATA MODEL", alpha: 0.34 },
    ];
    const rx = r * 1.08,
      ry = r * 0.36;
    // Vertical signal axis
    ctx.strokeStyle = rgbCss(accent, 0.45);
    ctx.setLineDash([6, 6]);
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(cx, cy - r * 1.1);
    ctx.lineTo(cx, cy + r * 1.1);
    ctx.stroke();
    ctx.setLineDash([]);
    layers.reverse().forEach((L) => {
      const y = cy + L.dy * r * 0.88;
      ctx.beginPath();
      ctx.moveTo(cx, y - ry);
      ctx.lineTo(cx + rx, y);
      ctx.lineTo(cx, y + ry);
      ctx.lineTo(cx - rx, y);
      ctx.closePath();
      ctx.fillStyle = `rgba(34, 39, 48, ${0.42 + L.alpha * 0.36})`;
      ctx.fill();
      ctx.strokeStyle = rgbCss(accent, 0.28 + L.alpha * 0.56);
      ctx.lineWidth = L.alpha > 0.8 ? 2.6 : 1.6;
      ctx.stroke();
      ctx.fillStyle = `rgba(236, 239, 245, ${0.45 + L.alpha * 0.5})`;
      ctx.font = `500 ${Math.round(w * 0.017)}px Manrope, sans-serif`;
      ctx.textAlign = "left";
      ctx.fillText(L.label, cx + rx * 0.38, y - ry * 0.32);
    });
  } else if (spec.id === "understand") {
    // Dependency Topology Graph inside Calibrated Quadrants
    ctx.strokeStyle = "rgba(218, 224, 232, 0.16)";
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(cx, cy, r * 1.12, 0, Math.PI * 2);
    ctx.arc(cx, cy, r * 0.56, 0, Math.PI * 2);
    ctx.stroke();
    const nodes = [
      [0, 0, 14, true],
      [-0.78, -0.45, 9, false],
      [0.72, -0.58, 10, true],
      [0.92, 0.28, 8, false],
      [-0.64, 0.62, 10, false],
      [0.18, 0.86, 8, false],
      [-0.22, -0.88, 7, false],
    ];
    const edges = [
      [0, 1],
      [0, 2],
      [0, 3],
      [0, 4],
      [0, 5],
      [1, 6],
      [2, 6],
      [2, 3],
      [4, 5],
      [3, 5],
    ];
    edges.forEach(([a, b]) => {
      ctx.strokeStyle =
        a === 0 ? rgbCss(accent, 0.55) : "rgba(212, 218, 228, 0.24)";
      ctx.lineWidth = a === 0 ? 2.2 : 1.4;
      ctx.beginPath();
      ctx.moveTo(cx + nodes[a][0] * r, cy + nodes[a][1] * r);
      ctx.lineTo(cx + nodes[b][0] * r, cy + nodes[b][1] * r);
      ctx.stroke();
    });
    nodes.forEach(([nx, ny, rad, hot]) => {
      const px = cx + nx * r,
        py = cy + ny * r;
      if (hot) {
        ctx.fillStyle = rgbCss(accent, 0.22);
        ctx.beginPath();
        ctx.arc(px, py, rad * 2.4, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = hot ? "#f4f1e8" : "#252932";
      ctx.strokeStyle = hot ? rgbCss(accent, 0.95) : "rgba(220,224,232,0.7)";
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.arc(px, py, rad, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    });
  } else if (spec.id === "clarify") {
    // Swiss Timing & Cubic-Bezier Interaction Curve Plate
    const x0 = w * 0.16,
      x1 = w * 0.84,
      y0 = h * 0.71,
      y1 = h * 0.22;
    ctx.strokeStyle = "rgba(224, 228, 236, 0.24)";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(x0, y1);
    ctx.lineTo(x0, y0);
    ctx.lineTo(x1, y0);
    ctx.stroke();
    // Tangents
    const c1x = x0 + (x1 - x0) * 0.22,
      c1y = y0 - (y0 - y1) * 0.06;
    const c2x = x0 + (x1 - x0) * 0.48,
      c2y = y1 + (y0 - y1) * 0.04;
    ctx.strokeStyle = "rgba(220, 224, 232, 0.26)";
    ctx.setLineDash([6, 6]);
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.lineTo(c1x, c1y);
    ctx.moveTo(x1, y1);
    ctx.lineTo(c2x, c2y);
    ctx.stroke();
    ctx.setLineDash([]);
    // Glow shadow under curve
    ctx.strokeStyle = rgbCss(accent, 0.22);
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.bezierCurveTo(c1x, c1y, c2x, c2y, x1, y1);
    ctx.stroke();
    // Main crisp curve
    ctx.strokeStyle = "#f2efe7";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.bezierCurveTo(c1x, c1y, c2x, c2y, x1, y1);
    ctx.stroke();
    // Keyframe control handles
    for (const [px, py, filled] of [
      [x0, y0, true],
      [c1x, c1y, false],
      [c2x, c2y, false],
      [x1, y1, true],
    ]) {
      ctx.fillStyle = filled ? "#f4f1e8" : "#12151c";
      ctx.strokeStyle = rgbCss(accent, 0.95);
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(px, py, filled ? 9 : 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
    ctx.fillStyle = "rgba(226, 230, 238, 0.68)";
    ctx.font = `500 ${Math.round(w * 0.018)}px Manrope, sans-serif`;
    ctx.textAlign = "right";
    ctx.fillText("CUBIC-BEZIER (0.22, 0.80, 0.20, 1.00)", x1, y0 + h * 0.06);
  } else if (spec.id === "deliver") {
    // Wide Panoramic Closed-Loop Infinity Architecture
    const rx = w * 0.34,
      ry = h * 0.22;
    ctx.strokeStyle = rgbCss(accent, 0.22);
    ctx.lineWidth = 22;
    ctx.beginPath();
    for (let i = 0; i <= 140; i++) {
      const t = (i / 140) * Math.PI * 2;
      const px = cx + Math.sin(t) * rx;
      const py = cy + Math.sin(t * 2) * ry;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();
    ctx.strokeStyle = "#f0ede4";
    ctx.lineWidth = 5;
    ctx.stroke();
    const stations = [
      [cx - rx * 0.96, cy, "01 MODEL"],
      [cx, cy, "02 LOGIC"],
      [cx + rx * 0.96, cy, "03 INTERFACE"],
    ];
    stations.forEach(([sx, sy, lbl]) => {
      ctx.fillStyle = "#0e1015";
      ctx.strokeStyle = rgbCss(accent, 0.95);
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(sx, sy, 16, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#eef0f4";
      ctx.font = `500 ${Math.round(h * 0.036)}px Manrope, sans-serif`;
      ctx.textAlign = "center";
      ctx.fillText(lbl, sx, sy - 30);
    });
  } else if (spec.id === "work-intro") {
    // Exhibition Contact Sheet Grid (06 Selected Builds)
    const items = [
      ["07", "RUSTBOT", "#e07842"],
      ["08", "TALLY", "#35a87a"],
      ["09", "GRAVIPOP", "#a96bff"],
      ["10", "VERIFICATION", "#4da3e8"],
      ["11", "CHRONOS", "#f2b955"],
      ["12", "BUNETTO", "#e8a83c"],
    ];
    const gx = w * 0.13,
      gy = h * 0.17,
      gw = w * 0.74,
      gh = h * 0.58;
    const gap = w * 0.026;
    const cw = (gw - gap * 2) / 3,
      ch = (gh - gap) / 2;
    items.forEach(([num, name, col], idx) => {
      const colIdx = idx % 3,
        rowIdx = Math.floor(idx / 3);
      const x = gx + colIdx * (cw + gap),
        y = gy + rowIdx * (ch + gap);
      ctx.fillStyle = "rgba(22, 25, 31, 0.92)";
      ctx.strokeStyle = "rgba(224, 228, 236, 0.22)";
      ctx.lineWidth = 1.6;
      ctx.fillRect(x, y, cw, ch);
      ctx.strokeRect(x, y, cw, ch);
      // Accent top bar
      ctx.fillStyle = col;
      ctx.fillRect(x, y, cw, 5);
      ctx.fillStyle = "rgba(220, 224, 232, 0.55)";
      ctx.font = `500 ${Math.round(w * 0.02)}px Manrope, sans-serif`;
      ctx.textAlign = "left";
      ctx.fillText(num, x + cw * 0.1, y + ch * 0.28);
      ctx.fillStyle = "#f2efe7";
      ctx.font = `400 ${Math.round(w * 0.022)}px Manrope, sans-serif`;
      ctx.fillText(name, x + cw * 0.1, y + ch * 0.78);
    });
  } else if (spec.id === "capabilities") {
    // Six-Axis Capabilities Architectural Radar
    const axes = ["RUST", "WEB · 3D", "MOBILE", "FABRIC", "GAMES", "AI"];
    const levels = [0.35, 0.65, 0.95, 1.2];
    levels.forEach((lv) => {
      ctx.strokeStyle = "rgba(218, 224, 234, 0.16)";
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      for (let i = 0; i <= 6; i++) {
        const a = (i / 6) * Math.PI * 2 - Math.PI / 2;
        const px = cx + Math.cos(a) * r * lv,
          py = cy + Math.sin(a) * r * lv;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
    });
    const scores = [0.92, 0.96, 0.84, 0.82, 0.88, 0.76];
    ctx.beginPath();
    scores.forEach((sc, i) => {
      const a = (i / 6) * Math.PI * 2 - Math.PI / 2;
      const px = cx + Math.cos(a) * r * sc * 1.15,
        py = cy + Math.sin(a) * r * sc * 1.15;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    });
    ctx.closePath();
    ctx.fillStyle = rgbCss(accent, 0.22);
    ctx.fill();
    ctx.strokeStyle = "#f2efe7";
    ctx.lineWidth = 2.6;
    ctx.stroke();
    axes.forEach((lbl, i) => {
      const a = (i / 6) * Math.PI * 2 - Math.PI / 2;
      const lx = cx + Math.cos(a) * r * 1.38,
        ly = cy + Math.sin(a) * r * 1.38;
      ctx.fillStyle = "#e3e6ec";
      ctx.font = `500 ${Math.round(w * 0.022)}px Manrope, sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(lbl, lx, ly);
    });
  } else {
    // Scene 13 Contact — Engraved Studio Seal
    ctx.strokeStyle = rgbCss(accent, 0.45);
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, cy, r * 0.78, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = "#f4f1e8";
    ctx.font = `300 ${Math.round(w * 0.12)}px Manrope, sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("AA", cx, cy);
    // Availability indicator dot
    ctx.fillStyle = "#5ee09b";
    ctx.beginPath();
    ctx.arc(cx - w * 0.14, cy + r * 1.12, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#dfe3ea";
    ctx.font = `500 ${Math.round(w * 0.025)}px Manrope, sans-serif`;
    ctx.textAlign = "left";
    ctx.fillText("OPEN FOR OPPORTUNITIES", cx - w * 0.11, cy + r * 1.12);
  }
  ctx.restore();

  // Crisp architectural gallery metadata footer strip
  ctx.fillStyle = "rgba(9, 10, 13, 0.78)";
  ctx.fillRect(0, h * 0.87, w, h * 0.13);
  ctx.strokeStyle = "rgba(226, 230, 238, 0.16)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(0, h * 0.87);
  ctx.lineTo(w, h * 0.87);
  ctx.stroke();

  const fontSize = Math.round(Math.min(w, h) * 0.028);
  ctx.fillStyle = rgbCss(accent, 0.92);
  ctx.font = `500 ${fontSize}px Manrope, sans-serif`;
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillText(spec.kicker, w * 0.06, h * 0.935);

  ctx.fillStyle = "#ece9e0";
  ctx.textAlign = "right";
  ctx.fillText(spec.title, w * 0.94, h * 0.935);
  ctx.restore();
}

// Composite real project image cleanly onto a POT studio plate canvas with exact 1:1 proportions
function paintProjectImagePlate(ctx, tw, th, spec, img) {
  const h = th;
  const w = spec.aspect * th;

  ctx.save();
  ctx.scale(tw / w, 1);

  ctx.fillStyle = "#0b0d11";
  ctx.fillRect(0, 0, w, h);

  const footerH = Math.round(h * 0.105);
  const viewH = h - footerH;

  if (spec.fit === "studio-icon") {
    // Tally 512x512 icon: studio-lit emerald-obsidian plinth, crisp 1:1 square sharpness
    const bg = ctx.createRadialGradient(
      w * 0.5,
      viewH * 0.48,
      w * 0.06,
      w * 0.5,
      viewH * 0.5,
      w * 0.7,
    );
    bg.addColorStop(0, "#1c5641");
    bg.addColorStop(0.45, "#0f2b22");
    bg.addColorStop(1, "#090d0c");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, viewH);

    // Subtle architectural ledger grid lines
    ctx.strokeStyle = "rgba(225, 240, 232, 0.07)";
    ctx.lineWidth = 1.5;
    for (let i = 1; i < 8; i++) {
      const p = Math.round((w * i) / 8) + 0.5;
      ctx.beginPath();
      ctx.moveTo(p, 0);
      ctx.lineTo(p, viewH);
      ctx.stroke();
    }
    for (let j = 1; j < 7; j++) {
      const q = Math.round((viewH * j) / 7) + 0.5;
      ctx.beginPath();
      ctx.moveTo(0, q);
      ctx.lineTo(w, q);
      ctx.stroke();
    }

    // Soft architectural concentric frame rings
    ctx.strokeStyle = "rgba(235, 242, 236, 0.14)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(w * 0.5, viewH * 0.5, Math.min(w, viewH) * 0.36, 0, Math.PI * 2);
    ctx.stroke();

    // Draw native-resolution 512x512 Tally squircle icon crisp & centered (never upscaled!)
    const iconSize = Math.min(512, Math.round(Math.min(w, viewH) * 0.54));
    const ix = Math.round((w - iconSize) * 0.5);
    const iy = Math.round((viewH - iconSize) * 0.5);
    ctx.save();
    ctx.shadowColor = "rgba(0, 0, 0, 0.65)";
    ctx.shadowBlur = 48;
    ctx.shadowOffsetY = 24;
    ctx.drawImage(img, ix, iy, iconSize, iconSize);
    ctx.restore();
  } else if (spec.fit === "portrait-crop") {
    // GraviPop 454x848 portrait: cleanly crop out the top ~46px white Windows title bar!
    const bg = ctx.createRadialGradient(
      w * 0.5,
      viewH * 0.45,
      w * 0.05,
      w * 0.5,
      viewH * 0.5,
      h * 0.65,
    );
    bg.addColorStop(0, "#1c1538");
    bg.addColorStop(0.55, "#0d0b1a");
    bg.addColorStop(1, "#07070e");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, viewH);

    const cropTop = Math.round(img.naturalHeight * 0.056);
    const srcW = img.naturalWidth;
    const srcH = img.naturalHeight - cropTop;
    const padX = Math.round(w * 0.06);
    const padY = Math.round(viewH * 0.032);
    const maxDstW = w - padX * 2;
    const maxDstH = viewH - padY * 2;
    // Strict 1:1 aspect-preserving fit inside inner obsidian arcade bezel (zero horizontal stretch!)
    const srcRatio = srcW / srcH;
    let dstW = maxDstW;
    let dstH = dstW / srcRatio;
    if (dstH > maxDstH) {
      dstH = maxDstH;
      dstW = dstH * srcRatio;
    }
    const dx = Math.round((w - dstW) * 0.5);
    const dy = Math.round((viewH - dstH) * 0.5);
    ctx.save();
    roundedRectPath(ctx, dx, dy, dstW, dstH, 18);
    ctx.clip();
    ctx.drawImage(img, 0, cropTop, srcW, srcH, dx, dy, dstW, dstH);
    ctx.restore();
    ctx.strokeStyle = "rgba(165, 198, 255, 0.36)";
    ctx.lineWidth = 2.5;
    roundedRectPath(ctx, dx, dy, dstW, dstH, 18);
    ctx.stroke();
  } else if (spec.fit === "contain-portal") {
    // Ultra-wide web portal screenshot (1920x878): frame uncropped inside matching
    // deep midnight-navy architectural obsidian viewport so top badges never clip.
    const bg = ctx.createLinearGradient(0, 0, 0, viewH);
    bg.addColorStop(0, "#080d18");
    bg.addColorStop(0.5, "#0b1222");
    bg.addColorStop(1, "#090d16");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, viewH);

    const padX = Math.round(w * 0.028);
    const padY = Math.round(viewH * 0.045);
    const maxDstW = w - padX * 2;
    const maxDstH = viewH - padY * 2;
    const srcRatio = img.naturalWidth / img.naturalHeight;
    let dstW = maxDstW;
    let dstH = dstW / srcRatio;
    if (dstH > maxDstH) {
      dstH = maxDstH;
      dstW = dstH * srcRatio;
    }
    const dx = Math.round((w - dstW) * 0.5);
    const dy = Math.round((viewH - dstH) * 0.5);
    ctx.save();
    roundedRectPath(ctx, dx, dy, dstW, dstH, 14);
    ctx.clip();
    ctx.drawImage(img, dx, dy, dstW, dstH);
    ctx.restore();
    ctx.strokeStyle = "rgba(116, 174, 240, 0.28)";
    ctx.lineWidth = 2;
    roundedRectPath(ctx, dx, dy, dstW, dstH, 14);
    ctx.stroke();
  } else {
    // Widescreen high-res photography/UI (rustbot, degree-verification, chronos, bunetto)
    const srcW = img.naturalWidth;
    const srcH = img.naturalHeight;
    const planeViewAspect = w / viewH;
    const srcAspect = srcW / srcH;
    let sx = 0,
      sy = 0,
      sw = srcW,
      sh = srcH;
    if (srcAspect > planeViewAspect) {
      sw = srcH * planeViewAspect;
      sx = (srcW - sw) * (spec.focusX ?? 0.5);
    } else {
      sh = srcW / planeViewAspect;
      sy = (srcH - sh) * 0.5;
    }
    ctx.drawImage(img, sx, sy, sw, sh, 0, 0, w, viewH);
  }

  // Subtle dark editorial museum footer strip (exact 1:1 typography)
  ctx.fillStyle = "rgba(10, 11, 15, 0.92)";
  ctx.fillRect(0, viewH, w, footerH);
  ctx.strokeStyle = rgbCss(spec.accent, 0.45);
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, viewH);
  ctx.lineTo(w, viewH);
  ctx.stroke();

  const fSize = Math.round(footerH * 0.34);
  ctx.font = `500 ${fSize}px Manrope, sans-serif`;
  ctx.textBaseline = "middle";
  ctx.fillStyle = rgbCss(spec.accent, 0.95);
  ctx.textAlign = "left";
  ctx.fillText(spec.kicker, w * 0.045, viewH + footerH * 0.52);
  ctx.fillStyle = "#f2efe7";
  ctx.textAlign = "right";
  ctx.fillText(spec.title, w * 0.955, viewH + footerH * 0.52);

  ctx.restore();
}

const PLATE_VERT = `
varying vec2 vUv;
varying float vCurveShade;
uniform float uBend;
uniform float uWidth;
uniform float uHeight;
void main() {
  vUv = uv;
  vec3 pos = position;
  pos.x *= uWidth;
  pos.y *= uHeight;
  // Smooth cylindrical sculptural curve during scroll transitions
  float nx = position.x * 2.0; // -1..1
  float arch = (1.0 - nx * nx) * uBend * 0.42;
  float twist = nx * position.y * uBend * 0.28;
  pos.z += arch + twist;
  vCurveShade = nx * uBend;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
}
`;

const PLATE_FRAG = `
precision highp float;
varying vec2 vUv;
varying float vCurveShade;

uniform sampler2D uTexA;
uniform sampler2D uTexB;
uniform float uMix;
uniform vec2 uTilt;
uniform vec3 uAccent;
uniform float uTime;

void main() {
  vec4 colA = texture2D(uTexA, vUv);
  vec4 colB = texture2D(uTexB, vUv);

  // Silky optical diagonal glass wipe crossfade between consecutive scenes
  float wipe = smoothstep(0.0, 1.0, clamp(uMix * 1.28 - (vUv.x * 0.20 + (1.0 - vUv.y) * 0.08), 0.0, 1.0));
  vec3 color = mix(colA.rgb, colB.rgb, wipe);

  // Subtle curved specular glass glaze reflection reacting to pointer parallax & scroll
  float sheenCoord = (vUv.x * 0.78 + vUv.y * 0.52) - 0.62 - uTilt.x * 0.35 + uTilt.y * 0.22 + sin(uTime * 0.35) * 0.04;
  float softbox = exp(-pow(sheenCoord * 5.2, 2.0)) * 0.10;
  float edgeX = min(vUv.x, 1.0 - vUv.x);
  float edgeY = min(vUv.y, 1.0 - vUv.y);
  float rim = (1.0 - smoothstep(0.0, 0.022, min(edgeX, edgeY))) * 0.22;

  // Delicate architectural lighting gradient across curved surface
  color *= 0.96 + 0.07 * (1.0 - vUv.y * 0.35) + vCurveShade * 0.05;
  color += vec3(0.92, 0.94, 0.98) * softbox;
  color += mix(vec3(0.82, 0.85, 0.90), uAccent, 0.45) * rim;

  gl_FragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

export async function createRibbonRenderer(host) {
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "low-power",
    });
  } catch {
    return null;
  }
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.5));
  renderer.setClearColor(0x090909, 0);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.04;
  host.append(renderer.domElement);

  let contextLost = false;
  let disposed = false;
  renderer.domElement.addEventListener("webglcontextlost", (ev) => {
    ev.preventDefault();
    contextLost = true;
    host.classList.remove("ready");
  });
  renderer.domElement.addEventListener("webglcontextrestored", () => {
    contextLost = false;
    host.classList.add("ready");
  });

  const maxAniso = Math.min(16, renderer.capabilities.getMaxAnisotropy());
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-6.4, 6.4, 4, -4, 0.1, 100);
  camera.position.z = 14;

  try {
    scene.environment = await loadStudio();
  } catch {
    // Studio lighting is optional; directional lights still illuminate metallic frames cleanly
  }

  // 1. Slim brushed champagne-titanium orbital filament (driven by choreography.mjs)
  const ribbon = makeRibbonGeometry();
  const ribbonMaterial = new THREE.MeshPhysicalMaterial({
    color: 0x9b9588,
    metalness: 0.95,
    roughness: 0.22,
    envMapIntensity: 1.45,
    clearcoat: 0.32,
    clearcoatRoughness: 0.18,
    transparent: true,
    opacity: 0.58,
    side: THREE.DoubleSide,
  });
  const ribbonMesh = new THREE.Mesh(ribbon.geometry, ribbonMaterial);
  scene.add(ribbonMesh);

  // 2. Build all 14 high-DPI anisotropic POT textures
  const textures = SCENE_SPECS.map((spec) => {
    const [tw, th] = spec.texSize;
    const canvas = document.createElement("canvas");
    canvas.width = tw;
    canvas.height = th;
    const ctx = canvas.getContext("2d");
    paintProceduralPlate(ctx, tw, th, spec);

    const tex = new THREE.CanvasTexture(canvas);
    tex.anisotropy = maxAniso;
    tex.minFilter = THREE.LinearMipmapLinearFilter;
    tex.magFilter = THREE.LinearFilter;
    tex.generateMipmaps = true;
    tex.colorSpace = THREE.NoColorSpace; // Direct sRGB fidelity in custom ShaderMaterial
    tex.needsUpdate = true;

    if (spec.kind === "image" && spec.image) {
      const img = new Image();
      img.decoding = "async";
      img.onload = () => {
        if (disposed) return;
        paintProjectImagePlate(ctx, tw, th, spec, img);
        tex.needsUpdate = true;
      };
      img.src = resolveAssetUrl(spec.image);
    }
    return tex;
  });

  // 3. Sculpted 3D Beveled Obsidian & Metallic Glass Showcase Assembly
  const showcaseGroup = new THREE.Group();
  scene.add(showcaseGroup);

  const obsidianMat = new THREE.MeshPhysicalMaterial({
    color: 0x15171d,
    metalness: 0.84,
    roughness: 0.24,
    envMapIntensity: 1.45,
    clearcoat: 0.72,
    clearcoatRoughness: 0.14,
  });
  const rimMetalMat = new THREE.MeshPhysicalMaterial({
    color: 0xbec4ce,
    metalness: 0.96,
    roughness: 0.18,
    envMapIntensity: 1.85,
    clearcoat: 0.4,
    clearcoatRoughness: 0.12,
  });
  const accentEdgeMat = new THREE.MeshBasicMaterial({
    color: 0xd8d2c3,
    transparent: true,
    opacity: 0.78,
  });

  // Back obsidian chassis + 4 parametric uniform-thickness metallic bezel rails + top accent bar
  const boxGeo = new THREE.BoxGeometry(1, 1, 1);
  const backSlab = new THREE.Mesh(boxGeo, obsidianMat);
  const railTop = new THREE.Mesh(boxGeo, rimMetalMat);
  const railBottom = new THREE.Mesh(boxGeo, rimMetalMat);
  const railLeft = new THREE.Mesh(boxGeo, rimMetalMat);
  const railRight = new THREE.Mesh(boxGeo, rimMetalMat);
  const accentBar = new THREE.Mesh(boxGeo, accentEdgeMat);

  // Subtle architectural corner depth brackets floating just behind the monolith
  const bracketTL = new THREE.Mesh(boxGeo, rimMetalMat);
  const bracketBR = new THREE.Mesh(boxGeo, rimMetalMat);

  showcaseGroup.add(
    backSlab,
    railTop,
    railBottom,
    railLeft,
    railRight,
    accentBar,
    bracketTL,
    bracketBR,
  );

  // Curved morphing visual showcase art surface
  const plateGeo = new THREE.PlaneGeometry(1, 1, 28, 20);
  const plateUniforms = {
    uTexA: { value: textures[0] },
    uTexB: { value: textures[1] },
    uMix: { value: 0 },
    uBend: { value: 0 },
    uWidth: { value: 3.4 },
    uHeight: { value: 2.6 },
    uTilt: { value: new THREE.Vector2(0, 0) },
    uAccent: { value: new THREE.Color(...SCENE_SPECS[0].accent) },
    uTime: { value: 0 },
  };
  const plateMat = new THREE.ShaderMaterial({
    vertexShader: PLATE_VERT,
    fragmentShader: PLATE_FRAG,
    uniforms: plateUniforms,
  });
  const artPlate = new THREE.Mesh(plateGeo, plateMat);
  artPlate.position.z = 0.085;
  showcaseGroup.add(artPlate);

  // Gallery directional & specular rim lights
  for (const [color, intensity, pos] of [
    [0xf4ead8, 2.6, [-4.5, 5.5, 5.5]],
    [0xcad6e8, 1.9, [5.5, 1.2, 4.0]],
    [0xe6e4dc, 1.4, [0, -4.0, 2.5]],
  ]) {
    const light = new THREE.DirectionalLight(color, intensity);
    light.position.set(...pos);
    scene.add(light);
  }

  let width = 0,
    height = 0;
  let targetPointerX = 0,
    targetPointerY = 0;
  let smoothPointerX = 0,
    smoothPointerY = 0;

  const accentColor = new THREE.Color();

  function setPointer(nx, ny) {
    targetPointerX = clamp(nx, -0.5, 0.5);
    targetPointerY = clamp(ny, -0.5, 0.5);
  }

  function draw(phase, opts = {}) {
    if (disposed || contextLost) return;
    const w = host.clientWidth,
      h = host.clientHeight;
    if (!w || !h) return;
    if (w !== width || h !== height) {
      width = w;
      height = h;
      renderer.setSize(w, h, false);
      camera.left = (-4 * w) / h;
      camera.right = (4 * w) / h;
      camera.updateProjectionMatrix();
    }

    const aspect = opts.aspect || w / h;
    const time = opts.time || 0;
    const clampedPhase = clamp(phase, 0, SCENE_SPECS.length - 1);
    const idxA = Math.min(SCENE_SPECS.length - 2, Math.floor(clampedPhase));
    const idxB = idxA + 1;
    const u = clampedPhase - idxA;
    const t = smooth(0, 1, u);
    const arch = Math.sin(u * Math.PI) ** 2;

    const specA = SCENE_SPECS[idxA];
    const specB = SCENE_SPECS[idxB];
    const state = sceneState(clampedPhase);

    // Smooth pointer inertia
    smoothPointerX += (targetPointerX - smoothPointerX) * 0.085;
    smoothPointerY += (targetPointerY - smoothPointerY) * 0.085;

    // Smoothly fade the orbital metallic filament out across all 6 project
    // showcase scenes (indices 6..11) so beveled plates float cleanly with zero stray loops.
    const projectWindow =
      smooth(5.25, 5.88, clampedPhase) * (1 - smooth(11.12, 11.75, clampedPhase));
    const ribbonOpacity = (1 - projectWindow) * 0.56;
    ribbonMaterial.opacity = ribbonOpacity;
    ribbonMesh.visible = ribbonOpacity > 0.015;
    if (ribbonMesh.visible) {
      ribbon.update(clampedPhase, opts);
    }

    // Compute aspect-safe showcase dimensions strictly inside the open visual pocket
    const worldW = 8 * aspect;
    const worldH = 8;
    const openHalfWidth = worldW * 0.43;
    const wideCap = mix(specA.wideCap ?? 0, specB.wideCap ?? 0, t);
    const maxW =
      wideCap > 0.05
        ? Math.min(5.2, worldW * wideCap)
        : Math.min(4.7, openHalfWidth * 0.84);
    const maxH = mix(specA.maxH, specB.maxH, t);
    const targetAspect = mix(specA.aspect, specB.aspect, t);

    let plateW = maxW;
    let plateH = plateW / targetAspect;
    if (plateH > maxH) {
      plateH = maxH;
      plateW = plateH * targetAspect;
    }
    // Mobile/study optional scale override
    if (opts.scale !== undefined) {
      const s = clamp(opts.scale * 1.12, 0.45, 1.0);
      plateW *= s;
      plateH *= s;
    }

    // Smoothly glide across the stage along choreography anchor
    const anchorX = opts.center
      ? opts.center[0]
      : mix(specA.anchor[0], specB.anchor[0], t);
    const anchorY = opts.center
      ? opts.center[1]
      : mix(specA.anchor[1], specB.anchor[1], t) + arch * 0.025;

    const worldX = (anchorX - 0.5) * worldW;
    const worldY = (0.5 - anchorY) * worldH;

    // Gentle floating breath + scroll-driven 3D sculptural rotation + pointer parallax tilt
    const floatY = Math.sin(time * 0.85 + clampedPhase) * 0.065;
    showcaseGroup.position.set(
      worldX + smoothPointerX * 0.16,
      worldY + floatY - smoothPointerY * 0.11,
      0.45 - arch * 0.25,
    );

    const baseYaw = state.yaw * 0.52;
    const baseTilt = state.tilt * 0.42;
    const transitionSweep = Math.sin(u * Math.PI) * 0.24 * (specB.anchor[0] >= specA.anchor[0] ? 1 : -1);
    showcaseGroup.rotation.set(
      baseTilt + smoothPointerY * 0.18 + Math.sin(time * 0.6) * 0.018,
      baseYaw + transitionSweep + smoothPointerX * 0.28 + Math.cos(time * 0.52) * 0.024,
      Math.sin(time * 0.42 + clampedPhase) * 0.012 - smoothPointerX * 0.03,
    );

    // Parametric beveled obsidian chassis & uniform metallic bezel rails
    const bezel = 0.056;
    const depth = 0.135;
    backSlab.scale.set(plateW + bezel * 1.6, plateH + bezel * 1.6, depth);
    backSlab.position.set(0, 0, 0);

    railTop.scale.set(plateW + bezel * 2.1, bezel, depth + 0.032);
    railTop.position.set(0, plateH * 0.5 + bezel * 0.5, 0.014);

    railBottom.scale.set(plateW + bezel * 2.1, bezel, depth + 0.032);
    railBottom.position.set(0, -(plateH * 0.5 + bezel * 0.5), 0.014);

    railLeft.scale.set(bezel, plateH + bezel * 0.4, depth + 0.032);
    railLeft.position.set(-(plateW * 0.5 + bezel * 0.5), 0, 0.014);

    railRight.scale.set(bezel, plateH + bezel * 0.4, depth + 0.032);
    railRight.position.set(plateW * 0.5 + bezel * 0.5, 0, 0.014);

    // Subtle glowing accent hairline along top chamfer
    accentBar.scale.set(plateW * 0.46, 0.016, 0.02);
    accentBar.position.set(-plateW * 0.24, plateH * 0.5 + bezel * 1.02, 0.038);

    // Floating machined depth accents behind diagonal corners
    bracketTL.scale.set(plateW * 0.22, 0.018, 0.025);
    bracketTL.position.set(
      -(plateW * 0.36) - smoothPointerX * 0.08,
      plateH * 0.56 + 0.06,
      -0.22,
    );
    bracketBR.scale.set(plateW * 0.22, 0.018, 0.025);
    bracketBR.position.set(
      plateW * 0.36 + smoothPointerX * 0.08,
      -(plateH * 0.56 + 0.06),
      -0.22,
    );

    // Crossfade textures & accent colors
    const r = mix(specA.accent[0], specB.accent[0], t);
    const g = mix(specA.accent[1], specB.accent[1], t);
    const b = mix(specA.accent[2], specB.accent[2], t);
    accentColor.setRGB(r, g, b);
    accentEdgeMat.color.copy(accentColor);

    plateUniforms.uTexA.value = textures[idxA];
    plateUniforms.uTexB.value = textures[idxB];
    plateUniforms.uMix.value = smooth(0.14, 0.86, u);
    plateUniforms.uBend.value = arch * 0.75;
    plateUniforms.uWidth.value = plateW;
    plateUniforms.uHeight.value = plateH;
    plateUniforms.uTilt.value.set(smoothPointerX, smoothPointerY);
    plateUniforms.uAccent.value.copy(accentColor);
    plateUniforms.uTime.value = time;

    renderer.render(scene, camera);
  }

  await renderer.compileAsync(scene, camera);
  draw(0, { aspect: innerWidth / Math.max(1, innerHeight), time: 0 });
  host.classList.add("ready");

  return {
    draw,
    setPointer,
    dispose() {
      disposed = true;
      ribbon.geometry.dispose();
      ribbonMaterial.dispose();
      boxGeo.dispose();
      plateGeo.dispose();
      obsidianMat.dispose();
      rimMetalMat.dispose();
      accentEdgeMat.dispose();
      plateMat.dispose();
      textures.forEach((tex) => tex.dispose());
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}
