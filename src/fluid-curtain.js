// Silky architectural gray vertical draped curtain with wind waves,
// damped pointer parting, and a 16-slot physical wave ripple ring buffer.
// Supports WebGL (primary) with a crisp 2D Canvas fallback, honors reduced
// motion (renders one sculpted static frame), and pauses cleanly when hidden.

const MAX_RIPPLES = 16;

const VERT_SRC = `
attribute vec2 aPos;
varying vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`;

const FRAG_SRC = `
precision highp float;

varying vec2 vUv;

uniform vec2 uResolution;
uniform float uTime;
uniform float uScroll;
uniform vec2 uPointer;
uniform vec2 uPointerVel;
uniform float uPointerEnergy;
uniform vec3 uTint;
uniform float uTintMix;
uniform vec4 uRipples[${MAX_RIPPLES}]; // xy = uv, z = age (s), w = strength

// Sculpted vertical silk drapery heightfield — strictly vertical pleated cloth
// folds (never cloud blobs or fog) modulated by wind waves, pointer parting,
// and expanding physical ripples.
vec3 sampleDrapery(vec2 uv, float aspect) {
  // Hang weight: gathered firmer near top rail (y=1 in GL UV), fuller sway toward lower hem (y=0)
  float yFromTop = clamp(1.0 - uv.y, 0.0, 1.0);
  float hang = 0.28 + 0.72 * smoothstep(0.0, 0.92, yFromTop);
  float gather = 1.0 + 0.32 * (1.0 - smoothstep(0.0, 0.35, yFromTop));

  // Continuous multi-harmonic lateral wind waves cascading down the cloth
  float wind1 = sin(uv.x * 4.2 - uTime * 0.62 + yFromTop * 1.85 + uScroll * 0.45);
  float wind2 = sin(uv.x * 8.6 - uTime * 1.05 - yFromTop * 1.15 - uScroll * 0.25);
  float wind3 = sin(uv.x * 2.1 + uTime * 0.38 + yFromTop * 0.9);
  float windField = wind1 * 0.55 + wind2 * 0.28 + wind3 * 0.17;

  // Pointer curtain parting + inertial drag sway
  vec2 pDelta = uv - uPointer;
  vec2 pDeltaAsp = vec2(pDelta.x * aspect, pDelta.y);
  float pDistSq = dot(pDeltaAsp, pDeltaAsp);
  float pEnv = exp(-pDistSq * 5.8) * uPointerEnergy;
  // Horizontal parting pushes folds gently aside from cursor + follows cursor drag velocity
  float partPush = (pDelta.x / (abs(pDelta.x) + 0.09)) * exp(-pDistSq * 9.5) * uPointerEnergy * 0.036;
  float dragSway = uPointerVel.x * pEnv * 0.14;

  // Ring buffer of 16 simultaneous expanding physical wave ripples
  float rippleH = 0.0;
  float rippleSway = 0.0;
  float rippleGlow = 0.0;
  for (int i = 0; i < ${MAX_RIPPLES}; i++) {
    vec4 rp = uRipples[i];
    float age = rp.z;
    float strength = rp.w;
    if (age >= 0.0 && age < 3.4 && strength > 0.001) {
      vec2 d = (uv - rp.xy) * vec2(aspect, 1.0);
      float dist = length(d);
      float front = age * 0.50;
      float width = 0.052 + age * 0.042;
      float env = exp(-pow((dist - front) / width, 2.0));
      float decay = exp(-age * 1.18) * smoothstep(0.0, 0.045, age);
      float wave = sin((dist - front) * 38.0);
      float amp = wave * env * decay * strength;
      rippleH += amp * 0.42;
      float dirX = dist > 0.0005 ? d.x / dist : 0.0;
      rippleSway += dirX * amp * 0.022;
      // Subtle silvery crest highlight along the leading ripple envelope
      rippleGlow += max(0.0, wave) * env * decay * strength;
    }
  }

  // Displaced horizontal cloth coordinate (draped vertical pleats)
  float x = uv.x * aspect
          + windField * 0.038 * hang
          + partPush * hang
          + dragSway * hang
          + rippleSway;

  // Architectural silk pleats: broad main folds, nested secondary folds, fine top-gather creases
  float foldPhase1 = x * 9.2 + 0.32 * sin(yFromTop * 2.4 - uTime * 0.48 + uv.x * 2.5);
  float foldPhase2 = x * 19.4 - 0.28 * sin(yFromTop * 3.1 + uTime * 0.64 - uv.x * 3.2) + 0.55 * sin(x * 4.4);
  float foldPhase3 = x * 39.0 + 0.22 * cos(yFromTop * 4.2 - uTime * 0.78);

  // Asymmetric cloth-pleat profile: rounded silk crowns, crisp narrow valleys
  float c1 = cos(foldPhase1);
  float pleat1 = c1 + 0.18 * cos(foldPhase1 * 2.0 - 0.35);
  float pleat2 = cos(foldPhase2) * 0.42;
  float pleat3 = cos(foldPhase3) * 0.11 * gather;

  // Vertical fabric billow & subtle sag catenary
  float billow = windField * 0.22 * hang + sin(yFromTop * 4.6 - uTime * 0.72 + x * 1.4) * 0.07 * hang;
  float pointerIndent = -pEnv * 0.28 + uPointerVel.y * pEnv * 0.08;

  float height = pleat1 * 0.58 + pleat2 * 0.30 + pleat3 * 0.14 + billow + pointerIndent + rippleH;
  return vec3(height, pleat1, rippleGlow);
}

void main() {
  float aspect = uResolution.x / max(1.0, uResolution.y);
  vec2 uv = vUv;

  // Finite-difference surface gradients for crisp physical cloth-fold normals
  float epsX = 1.6 / max(320.0, uResolution.x);
  float epsY = 1.6 / max(320.0, uResolution.y);

  vec3 c  = sampleDrapery(uv, aspect);
  vec3 rx = sampleDrapery(uv + vec2(epsX, 0.0), aspect);
  vec3 ry = sampleDrapery(uv + vec2(0.0, epsY), aspect);

  float dhdx = (rx.x - c.x) / (epsX * aspect * 2.8);
  float dhdy = (ry.x - c.x) / (epsY * 2.8);

  vec3 N = normalize(vec3(-dhdx * 1.18, -dhdy * 0.72, 1.0));
  vec3 V = vec3(0.0, 0.0, 1.0);

  // Three-point architectural gallery lighting tuned for silk drapery
  vec3 Lkey  = normalize(vec3(-0.62, 0.42, 0.66));
  vec3 Lfill = normalize(vec3(0.74, -0.18, 0.65));
  vec3 Lrim  = normalize(vec3(0.18, 0.82, 0.54));

  float diffKey  = max(dot(N, Lkey), 0.0);
  float diffFill = max(dot(N, Lfill), 0.0);
  float diffRim  = max(dot(N, Lrim), 0.0);

  // Wrapped velveteen/silk diffuse for soft transition into recessed valleys
  float wrapKey = clamp((dot(N, Lkey) + 0.35) / 1.35, 0.0, 1.0);

  // Anisotropic-like silk sheen along grazing fold ridges (Blinn-Phong + Charlie-inspired grazing)
  vec3 Hkey = normalize(Lkey + V);
  vec3 Hfill = normalize(Lfill + V);
  float specKey  = pow(max(dot(N, Hkey), 0.0), 18.0);
  float specFill = pow(max(dot(N, Hfill), 0.0), 26.0);
  float fresnel  = pow(1.0 - max(dot(N, V), 0.0), 2.35);

  // Deep fold ambient occlusion inside valleys
  float foldAO = smoothstep(-0.95, 0.85, c.y);

  // Architectural charcoal / pewter / slate / silver-gray palette (dark editorial ceiling for >= 7:1 text)
  vec3 colValley = vec3(0.036, 0.039, 0.045); // #090a0b deep charcoal valley
  vec3 colPewter = vec3(0.118, 0.125, 0.138); // #1e2023 architectural pewter
  vec3 colSlate  = vec3(0.218, 0.230, 0.252); // #383b40 cool slate mid-crown
  vec3 colSilver = vec3(0.460, 0.482, 0.520); // #757b85 silk grazing highlight

  vec3 color = mix(colValley, colPewter, wrapKey * (0.38 + 0.62 * foldAO));
  color = mix(color, colSlate, pow(diffKey, 1.55) * 0.62 + diffFill * 0.22);

  // Silky ridge sheen + soft top architectural gallery rim
  float sheenMask = (specKey * 0.34 + specFill * 0.16 + fresnel * 0.24 * foldAO + diffRim * 0.08);
  color += colSilver * sheenMask;

  // Fine vertical woven silk warp micro-texture (anti-aliased at viewport scale)
  float warp = 0.5 + 0.5 * sin(uv.x * uResolution.x * 0.72 + c.x * 6.0);
  color *= 0.978 + 0.032 * warp;

  // Subtle silvery caustic gleam along active click/button wave ripple crests
  float rippleCrest = clamp(c.z, 0.0, 1.5);
  color += mix(colSilver, vec3(0.68, 0.72, 0.78), 0.45) * rippleCrest * 0.16;

  // Delicate scene-harmonizing tint (stays decisively architectural gray silk)
  vec3 tinted = color * mix(vec3(1.0), uTint * 1.45, clamp(uTintMix, 0.0, 0.24));
  color = mix(color, tinted, 0.85);

  // Architectural top-and-bottom vertical drape vignette so header & progress rail sit cleanly
  float edgeVignette = smoothstep(0.0, 0.18, uv.y) * smoothstep(1.0, 0.82, uv.y);
  color *= 0.72 + 0.28 * edgeVignette;

  // Subtle horizontal corner framing vignette
  float sideVignette = 1.0 - 0.16 * pow((uv.x - 0.5) * 2.0, 2.0);
  color *= sideVignette;

  // Film-grade micro-dither to eliminate 8-bit gradient banding in dark charcoal folds
  float dither = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5;
  color += dither / 255.0;

  gl_FragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

function compileShader(gl, type, source) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    const info = gl.getShaderInfoLog(shader);
    gl.deleteShader(shader);
    console.warn("Fluid curtain shader error:", info);
    return null;
  }
  return shader;
}

export function createFluidCurtain(host) {
  if (!host) return null;

  let canvas = document.createElement("canvas");
  canvas.className = "fluid-curtain-canvas";
  canvas.setAttribute("aria-hidden", "true");
  host.prepend(canvas);

  // Ring buffer of 16 simultaneous decaying ripples: [uvX, uvY, ageSeconds, strength]
  const ripples = Array.from({ length: MAX_RIPPLES }, () => ({
    x: 0.5,
    y: 0.5,
    age: -1,
    strength: 0,
  }));
  const rippleUniformData = new Float32Array(MAX_RIPPLES * 4);
  let rippleHead = 0;

  // Pointer spring-damped inertia state (normalized UV, y flipped for WebGL: 0 bottom, 1 top)
  let targetPx = 0.5;
  let targetPy = 0.5;
  let smoothPx = 0.5;
  let smoothPy = 0.5;
  let velPx = 0;
  let velPy = 0;
  let pointerEnergy = 0;
  let targetPointerEnergy = 0;

  // Subtle scene tint (neutral architectural pewter default)
  const targetTint = [0.62, 0.65, 0.70];
  const currentTint = [0.62, 0.65, 0.70];
  let targetTintMix = 0.0;
  let currentTintMix = 0.0;

  let scrollPhase = 0;
  let smoothScroll = 0;
  let reduced = false;
  let disposed = false;
  let raf = 0;
  let lastNow = 0;
  let simTime = 1.4; // Pleasant sculpted phase for initial static frame
  let width = 0;
  let height = 0;
  let lastHoverEl = null;
  let lastHoverRippleAt = 0;

  // Attempt WebGL first, fall back cleanly to 2D canvas
  let gl = null;
  let ctx2d = null;
  let program = null;
  let buffer = null;
  let aPosLoc = -1;
  let uniforms = null;
  let contextLost = false;
  let webglAcquired = false;
  const rippleTimers = new WeakMap();

  function initWebGL() {
    try {
      gl =
        canvas.getContext("webgl", {
          alpha: false,
          antialias: false,
          depth: false,
          stencil: false,
          powerPreference: "low-power",
          preserveDrawingBuffer: false,
        }) ||
        canvas.getContext("experimental-webgl", {
          alpha: false,
          depth: false,
        });
    } catch {
      gl = null;
    }
    if (!gl) return false;
    webglAcquired = true;

    const vert = compileShader(gl, gl.VERTEX_SHADER, VERT_SRC);
    const frag = compileShader(gl, gl.FRAGMENT_SHADER, FRAG_SRC);
    if (!vert || !frag) {
      if (vert) gl.deleteShader(vert);
      if (frag) gl.deleteShader(frag);
      gl = null;
      return false;
    }

    program = gl.createProgram();
    gl.attachShader(program, vert);
    gl.attachShader(program, frag);
    gl.linkProgram(program);
    gl.deleteShader(vert);
    gl.deleteShader(frag);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      program = null;
      gl = null;
      return false;
    }

    buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW,
    );

    aPosLoc = gl.getAttribLocation(program, "aPos");
    if (aPosLoc < 0) {
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      buffer = null;
      program = null;
      gl = null;
      return false;
    }
    gl.enableVertexAttribArray(aPosLoc);
    gl.vertexAttribPointer(aPosLoc, 2, gl.FLOAT, false, 0, 0);

    uniforms = {
      uResolution: gl.getUniformLocation(program, "uResolution"),
      uTime: gl.getUniformLocation(program, "uTime"),
      uScroll: gl.getUniformLocation(program, "uScroll"),
      uPointer: gl.getUniformLocation(program, "uPointer"),
      uPointerVel: gl.getUniformLocation(program, "uPointerVel"),
      uPointerEnergy: gl.getUniformLocation(program, "uPointerEnergy"),
      uTint: gl.getUniformLocation(program, "uTint"),
      uTintMix: gl.getUniformLocation(program, "uTintMix"),
      uRipples: gl.getUniformLocation(program, "uRipples[0]"),
    };
    return true;
  }

  if (!initWebGL()) {
    // A canvas that already acquired a WebGL context cannot return a 2D context.
    // Swap in a fresh <canvas> so the 2D silk-drapery fallback always renders.
    if (webglAcquired) {
      const fresh = document.createElement("canvas");
      fresh.className = "fluid-curtain-canvas";
      fresh.setAttribute("aria-hidden", "true");
      canvas.replaceWith(fresh);
      canvas = fresh;
    }
    ctx2d = canvas.getContext("2d");
  }

  function resize() {
    const w = Math.max(1, host.clientWidth || innerWidth);
    const h = Math.max(1, host.clientHeight || innerHeight);
    const dpr = Math.min(devicePixelRatio || 1, gl ? 1.5 : 1.25);
    const cw = Math.round(w * dpr);
    const ch = Math.round(h * dpr);
    if (cw !== canvas.width || ch !== canvas.height || w !== width || h !== height) {
      width = w;
      height = h;
      canvas.width = cw;
      canvas.height = ch;
      if (gl && !contextLost) {
        gl.viewport(0, 0, cw, ch);
      }
    }
  }

  function triggerRipple(clientX, clientY, strength = 1.0) {
    if (disposed || reduced) return;
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(1, rect.width || innerWidth);
    const h = Math.max(1, rect.height || innerHeight);
    const u = Math.max(0, Math.min(1, (clientX - rect.left) / w));
    const v = Math.max(0, Math.min(1, 1 - (clientY - rect.top) / h));
    const slot = ripples[rippleHead];
    slot.x = u;
    slot.y = v;
    slot.age = 0.001;
    slot.strength = Math.max(0.2, Math.min(1.6, strength));
    rippleHead = (rippleHead + 1) % MAX_RIPPLES;
  }

  function renderWebGL() {
    if (!gl || !program || aPosLoc < 0 || contextLost) return;
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.enableVertexAttribArray(aPosLoc);
    gl.vertexAttribPointer(aPosLoc, 2, gl.FLOAT, false, 0, 0);

    for (let i = 0; i < MAX_RIPPLES; i++) {
      const r = ripples[i];
      const o = i * 4;
      rippleUniformData[o] = r.x;
      rippleUniformData[o + 1] = r.y;
      rippleUniformData[o + 2] = r.age;
      rippleUniformData[o + 3] = r.strength;
    }

    gl.uniform2f(uniforms.uResolution, canvas.width, canvas.height);
    gl.uniform1f(uniforms.uTime, simTime);
    gl.uniform1f(uniforms.uScroll, smoothScroll);
    gl.uniform2f(uniforms.uPointer, smoothPx, smoothPy);
    gl.uniform2f(uniforms.uPointerVel, velPx, velPy);
    gl.uniform1f(uniforms.uPointerEnergy, pointerEnergy);
    gl.uniform3f(
      uniforms.uTint,
      currentTint[0],
      currentTint[1],
      currentTint[2],
    );
    gl.uniform1f(uniforms.uTintMix, currentTintMix);
    gl.uniform4fv(uniforms.uRipples, rippleUniformData);
    gl.drawArrays(gl.TRIANGLES, 0, 6);
  }

  function render2D() {
    if (!ctx2d) return;
    const cw = canvas.width;
    const ch = canvas.height;
    ctx2d.fillStyle = "#0b0c0e";
    ctx2d.fillRect(0, 0, cw, ch);

    const aspect = cw / Math.max(1, ch);
    const folds = Math.max(12, Math.round(16 * aspect));
    const stripW = cw / folds;

    for (let i = 0; i < folds; i++) {
      const normX = (i + 0.5) / folds;
      const wind =
        Math.sin(normX * 5.2 - simTime * 0.65 + smoothScroll * 0.4) * 18 +
        Math.sin(normX * 10.5 - simTime * 1.05) * 7;
      const dx = normX - smoothPx;
      const part =
        Math.sign(dx) * Math.exp(-dx * dx * 18) * pointerEnergy * 26 +
        velPx * Math.exp(-dx * dx * 10) * pointerEnergy * 42;
      const x0 = i * stripW + wind + part;
      const grad = ctx2d.createLinearGradient(x0, 0, x0 + stripW * 1.15, 0);
      grad.addColorStop(0.0, "#0a0b0d");
      grad.addColorStop(0.28, "#1e2025");
      grad.addColorStop(0.52, "#353942");
      grad.addColorStop(0.68, "#4b505b");
      grad.addColorStop(0.86, "#1b1d22");
      grad.addColorStop(1.0, "#090a0c");
      ctx2d.fillStyle = grad;
      ctx2d.fillRect(x0 - 6, 0, stripW + 14, ch);
    }

    // Top/bottom drapery vignette
    const vGrad = ctx2d.createLinearGradient(0, 0, 0, ch);
    vGrad.addColorStop(0, "rgba(8,9,11,0.45)");
    vGrad.addColorStop(0.2, "rgba(8,9,11,0)");
    vGrad.addColorStop(0.82, "rgba(8,9,11,0)");
    vGrad.addColorStop(1, "rgba(8,9,11,0.52)");
    ctx2d.fillStyle = vGrad;
    ctx2d.fillRect(0, 0, cw, ch);

    // Expanding concentric silk sheen ripples in 2D fallback
    for (let i = 0; i < MAX_RIPPLES; i++) {
      const r = ripples[i];
      if (r.age < 0 || r.age > 3.0 || r.strength <= 0.01) continue;
      const cx = r.x * cw;
      const cy = (1 - r.y) * ch;
      const radius = r.age * 0.5 * Math.max(cw, ch);
      const alpha = Math.exp(-r.age * 1.25) * 0.24 * r.strength;
      ctx2d.save();
      ctx2d.strokeStyle = `rgba(185, 194, 208, ${alpha.toFixed(3)})`;
      ctx2d.lineWidth = Math.max(1.5, 5 * (1 - r.age / 3.2));
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.restore();
    }
  }

  function renderFrame() {
    resize();
    if (gl && !contextLost) renderWebGL();
    else render2D();
  }

  function step(now) {
    raf = 0;
    if (disposed || reduced || document.hidden) return;
    const dt = lastNow ? Math.min(0.05, Math.max(0.004, (now - lastNow) / 1000)) : 0.016;
    lastNow = now;
    simTime += dt;

    // Smooth pointer with damped inertia
    const follow = 1 - Math.exp(-dt * 8.5);
    const nextPx = smoothPx + (targetPx - smoothPx) * follow;
    const nextPy = smoothPy + (targetPy - smoothPy) * follow;
    const rawVx = (nextPx - smoothPx) / Math.max(0.004, dt);
    const rawVy = (nextPy - smoothPy) / Math.max(0.004, dt);
    const velBlend = 1 - Math.exp(-dt * 10.0);
    velPx = Math.max(-2.2, Math.min(2.2, velPx + (rawVx - velPx) * velBlend));
    velPy = Math.max(-2.2, Math.min(2.2, velPy + (rawVy - velPy) * velBlend));
    smoothPx = nextPx;
    smoothPy = nextPy;

    targetPointerEnergy *= Math.exp(-dt * 0.55);
    pointerEnergy += (targetPointerEnergy - pointerEnergy) * (1 - Math.exp(-dt * 6.5));

    smoothScroll += (scrollPhase - smoothScroll) * (1 - Math.exp(-dt * 5.0));

    // Smooth scene tint interpolation
    const tintBlend = 1 - Math.exp(-dt * 3.5);
    for (let i = 0; i < 3; i++) {
      currentTint[i] += (targetTint[i] - currentTint[i]) * tintBlend;
    }
    currentTintMix += (targetTintMix - currentTintMix) * tintBlend;

    // Advance ripple ages
    for (let i = 0; i < MAX_RIPPLES; i++) {
      const r = ripples[i];
      if (r.age >= 0) {
        r.age += dt;
        if (r.age > 3.4) r.age = -1;
      }
    }

    renderFrame();
    raf = requestAnimationFrame(step);
  }

  function start() {
    if (disposed || reduced || document.hidden) return;
    if (!raf) {
      lastNow = 0;
      raf = requestAnimationFrame(step);
    }
  }

  function stop() {
    if (raf) {
      cancelAnimationFrame(raf);
      raf = 0;
    }
  }

  // Interactive button CSS sheen helper
  const INTERACTIVE_SELECTOR =
    "a, button, .ribbon-link, .line-link, .motion-toggle, .menu-toggle, .header-contact";

  function updateButtonRippleVar(el, clientX, clientY) {
    if (!el) return;
    const r = el.getBoundingClientRect();
    if (!r.width || !r.height) return;
    const rx = ((clientX - r.left) / r.width) * 100;
    const ry = ((clientY - r.top) / r.height) * 100;
    el.style.setProperty("--btn-rx", `${rx.toFixed(1)}%`);
    el.style.setProperty("--btn-ry", `${ry.toFixed(1)}%`);
  }

  function onPointerMove(ev) {
    if (disposed) return;
    const w = Math.max(1, innerWidth);
    const h = Math.max(1, innerHeight);
    targetPx = Math.max(0, Math.min(1, ev.clientX / w));
    targetPy = Math.max(0, Math.min(1, 1 - ev.clientY / h));
    targetPointerEnergy = 1.0;

    // Detect interactive button/link hover to inject gentle physical wave ripple behind it
    const interactive = ev.target?.closest?.(INTERACTIVE_SELECTOR);
    if (interactive) {
      updateButtonRippleVar(interactive, ev.clientX, ev.clientY);
      const now = performance.now();
      if (interactive !== lastHoverEl && now - lastHoverRippleAt > 120) {
        lastHoverEl = interactive;
        lastHoverRippleAt = now;
        const rect = interactive.getBoundingClientRect();
        triggerRipple(
          rect.left + rect.width * 0.5,
          rect.top + rect.height * 0.5,
          0.62,
        );
      }
    } else {
      lastHoverEl = null;
    }
  }

  function onPointerDown(ev) {
    if (disposed) return;
    const w = Math.max(1, innerWidth);
    const h = Math.max(1, innerHeight);
    targetPx = Math.max(0, Math.min(1, ev.clientX / w));
    targetPy = Math.max(0, Math.min(1, 1 - ev.clientY / h));
    targetPointerEnergy = 1.0;

    const interactive = ev.target?.closest?.(INTERACTIVE_SELECTOR);
    if (interactive) {
      updateButtonRippleVar(interactive, ev.clientX, ev.clientY);
      const prevTimer = rippleTimers.get(interactive);
      if (prevTimer) clearTimeout(prevTimer);
      interactive.classList.remove("is-rippling");
      void interactive.offsetWidth;
      interactive.classList.add("is-rippling");
      rippleTimers.set(
        interactive,
        setTimeout(() => {
          interactive.classList.remove("is-rippling");
          rippleTimers.delete(interactive);
        }, 650),
      );
      triggerRipple(ev.clientX, ev.clientY, 1.28);
    } else {
      triggerRipple(ev.clientX, ev.clientY, 1.0);
    }
  }

  function onTouchMove(ev) {
    if (disposed || !ev.touches?.length) return;
    const touch = ev.touches[0];
    const w = Math.max(1, innerWidth);
    const h = Math.max(1, innerHeight);
    targetPx = Math.max(0, Math.min(1, touch.clientX / w));
    targetPy = Math.max(0, Math.min(1, 1 - touch.clientY / h));
    targetPointerEnergy = 1.0;
  }

  function onFocusIn(ev) {
    if (disposed || reduced) return;
    const interactive = ev.target?.closest?.(INTERACTIVE_SELECTOR);
    if (!interactive) return;
    const rect = interactive.getBoundingClientRect();
    if (rect.width && rect.height) {
      triggerRipple(
        rect.left + rect.width * 0.5,
        rect.top + rect.height * 0.5,
        0.55,
      );
    }
  }

  function onVisibility() {
    if (document.hidden) stop();
    else if (!reduced) start();
  }

  function onResize() {
    resize();
    if (reduced) renderFrame();
  }

  function onContextLost(ev) {
    ev.preventDefault();
    contextLost = true;
    stop();
  }

  function onContextRestored() {
    contextLost = false;
    initWebGL();
    resize();
    if (reduced) renderFrame();
    else start();
  }

  window.addEventListener("pointermove", onPointerMove, { passive: true });
  window.addEventListener("pointerdown", onPointerDown, { passive: true });
  window.addEventListener("touchmove", onTouchMove, { passive: true });
  document.addEventListener("focusin", onFocusIn, { passive: true });
  document.addEventListener("visibilitychange", onVisibility);
  window.addEventListener("resize", onResize, { passive: true });
  canvas.addEventListener("webglcontextlost", onContextLost);
  canvas.addEventListener("webglcontextrestored", onContextRestored);

  // Initial draw
  resize();
  renderFrame();

  return {
    triggerRipple,
    setScrollOffset(phase) {
      scrollPhase = Number.isFinite(phase) ? phase : 0;
    },
    setTint(r, g, b, mix = 0.14) {
      targetTint[0] = r;
      targetTint[1] = g;
      targetTint[2] = b;
      targetTintMix = mix;
    },
    setReduced(value) {
      reduced = Boolean(value);
      if (reduced) {
        stop();
        // Reset active ripples and render one crisp static sculpted drapery frame
        for (let i = 0; i < MAX_RIPPLES; i++) ripples[i].age = -1;
        pointerEnergy = 0;
        targetPointerEnergy = 0;
        velPx = 0;
        velPy = 0;
        renderFrame();
      } else {
        start();
      }
    },
    resize,
    dispose() {
      disposed = true;
      stop();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("touchmove", onTouchMove);
      document.removeEventListener("focusin", onFocusIn);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("resize", onResize);
      canvas.removeEventListener("webglcontextlost", onContextLost);
      canvas.removeEventListener("webglcontextrestored", onContextRestored);
      if (gl && program) {
        gl.deleteBuffer(buffer);
        gl.deleteProgram(program);
      }
      canvas.remove();
    },
  };
}
