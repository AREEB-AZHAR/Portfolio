export const gallery3d = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
  <title>Areeb Azhar — 3D Rose-Gold Marble Portfolio Gallery</title>
  <meta name="description" content="Walk through five real visual generations and canonical engineering projects inside Areeb Azhar's interactive rose-quartz agate and 24K gold marble 3D portfolio gallery." />
  <meta name="theme-color" content="#241319" />
  <link rel="icon" href="./mark.svg" type="image/svg+xml" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet" media="print" onload="this.media='all'" />
  <noscript><link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet" /></noscript>
  <style>
    :root {
      --bg: #1b0f14;
      --ink: #fdf5f6;
      --ink-soft: rgba(253, 232, 236, 0.80);
      --ink-muted: rgba(244, 206, 214, 0.68);
      --accent: #f3c969;
      --accent-2: #f6b8c0;
      --accent-bg: rgba(243, 201, 105, 0.18);
      --accent-border: rgba(243, 201, 105, 0.58);
      --glass-panel-bg: rgba(24, 12, 18, 0.86);
      --glass-pill-bg: rgba(26, 13, 19, 0.84);
      --glass-border: rgba(248, 206, 212, 0.24);
      --glass-inset: rgba(255, 232, 224, 0.14);
      --glass-shadow: rgba(34, 12, 20, 0.34);
      --gradient-text: linear-gradient(95deg, #ffe8ec 0%, #f6b8c0 34%, #f3c969 70%, #fff0c8 100%);
      --cta-bg: linear-gradient(100deg, #fce2e5 0%, #f3b8c0 36%, #efc17a 72%, #f8d98a 100%);
      --cta-ink: #210e15;
      --cta-shadow: 0 0 36px rgba(243, 196, 118, 0.45), 0 8px 24px rgba(199, 119, 126, 0.28);
      --border-glow: linear-gradient(120deg, rgba(252,216,222,0.72), rgba(243,201,105,0.78), rgba(226,144,158,0.68), rgba(255,234,186,0.72));
      --vignette: radial-gradient(circle at 50% 48%, transparent 56%, rgba(42, 16, 26, 0.30) 100%);
      --grain-dot: rgba(90, 45, 58, 0.40);
      --letterbox-bg: #140a0e;
      --letterbox-top: rgba(243, 201, 105, 0.38);
      --letterbox-bottom: rgba(244, 179, 188, 0.38);
      --splash-grad: linear-gradient(180deg, rgba(31, 14, 21, 0.72) 0%, rgba(42, 20, 29, 0.42) 50%, rgba(24, 11, 16, 0.80) 100%);
      --reticle-ring: rgba(42, 16, 26, 0.82);
      --reticle-halo: rgba(255, 245, 240, 0.85);
      --reticle-locked-ring: #c98830;
      --reticle-locked-halo: rgba(28, 12, 18, 0.60);
      --reticle-active-ring: #f3c969;
      --reticle-active-fill: rgba(243, 184, 192, 0.34);
      --reticle-active-glow: 0 0 16px rgba(243, 201, 105, 0.72), 0 0 8px rgba(199, 119, 126, 0.55);
      --modal-backdrop: rgba(24, 10, 16, 0.78);
      --modal-card-bg: rgba(22, 12, 17, 0.96);
      --modal-card-border: rgba(246, 184, 192, 0.24);
      --modal-bar-bg: #1e1017;
      --modal-accent-bar: linear-gradient(90deg, #f9d5da 0%, #e79ba8 30%, #f3c969 62%, #ffe9b8 84%, #d98c9a 100%);
      --dpad-active-bg: rgba(243, 201, 105, 0.30);
      --dpad-active-border: rgba(243, 201, 105, 0.78);
      --dpad-active-ink: #ffe8a3;
      --scroll-thumb: rgba(246, 184, 192, 0.30);
      --swatch-orb: linear-gradient(135deg, #ffe8ec 0%, #f3b8c0 45%, #f3c969 100%);
    }

    :root[data-theme="prismatic"] {
      --bg: #0d0c18;
      --ink: #f8f7ff;
      --ink-soft: rgba(235, 232, 255, 0.86);
      --ink-muted: rgba(196, 190, 232, 0.74);
      --accent: #00f5ff;
      --accent-2: #ff2e93;
      --accent-bg: rgba(0, 245, 255, 0.16);
      --accent-border: rgba(0, 245, 255, 0.62);
      --glass-panel-bg: rgba(11, 8, 24, 0.86);
      --glass-pill-bg: rgba(13, 9, 28, 0.84);
      --glass-border: rgba(255, 255, 255, 0.20);
      --glass-inset: rgba(255, 255, 255, 0.14);
      --glass-shadow: rgba(6, 3, 18, 0.54);
      --gradient-text: linear-gradient(95deg, #00f5ff 0%, #c084fc 32%, #ff2e93 66%, #ffd166 100%);
      --cta-bg: linear-gradient(100deg, #00f5ff 0%, #8b5cf6 34%, #ff2e93 68%, #ffd166 100%);
      --cta-ink: #090514;
      --cta-shadow: 0 0 40px rgba(255, 46, 147, 0.50), 0 8px 26px rgba(0, 245, 255, 0.32);
      --border-glow: linear-gradient(120deg, rgba(0,245,255,0.85), rgba(168,85,247,0.85), rgba(255,46,147,0.85), rgba(255,209,102,0.85));
      --vignette: radial-gradient(circle at 50% 48%, transparent 52%, rgba(9, 5, 22, 0.56) 100%);
      --grain-dot: rgba(255, 255, 255, 0.52);
      --letterbox-bg: #06040e;
      --letterbox-top: rgba(255, 46, 147, 0.58);
      --letterbox-bottom: rgba(0, 229, 255, 0.58);
      --splash-grad: linear-gradient(180deg, rgba(11, 7, 26, 0.76) 0%, rgba(19, 10, 42, 0.48) 50%, rgba(7, 4, 18, 0.84) 100%);
      --reticle-ring: rgba(255, 255, 255, 0.88);
      --reticle-halo: rgba(0, 245, 255, 0.65);
      --reticle-locked-ring: #00f5ff;
      --reticle-locked-halo: rgba(255, 46, 147, 0.74);
      --reticle-active-ring: #ffd166;
      --reticle-active-fill: rgba(255, 46, 147, 0.34);
      --reticle-active-glow: 0 0 18px rgba(0, 245, 255, 0.85), 0 0 10px rgba(255, 46, 147, 0.75);
      --modal-backdrop: rgba(8, 5, 20, 0.80);
      --modal-card-bg: rgba(12, 9, 26, 0.96);
      --modal-card-border: rgba(192, 132, 252, 0.32);
      --modal-bar-bg: #120d26;
      --modal-accent-bar: linear-gradient(90deg, #00f5a0 0%, #00e5ff 26%, #a855f7 52%, #ff2e93 78%, #ffd166 100%);
      --dpad-active-bg: rgba(0, 245, 255, 0.28);
      --dpad-active-border: rgba(0, 245, 255, 0.80);
      --dpad-active-ink: #b3fbff;
      --scroll-thumb: rgba(192, 132, 252, 0.34);
      --swatch-orb: conic-gradient(from 45deg, #00f5ff, #a855f7, #ff2e93, #ffd166, #00f5a0, #00f5ff);
    }

    :root[data-theme="white-calacatta"] {
      --bg: #0d0f15;
      --ink: #f8f7f3;
      --ink-soft: rgba(242, 239, 232, 0.84);
      --ink-muted: rgba(210, 206, 196, 0.72);
      --accent: #f0c97d;
      --accent-2: #e5e1d8;
      --accent-bg: rgba(240, 201, 125, 0.18);
      --accent-border: rgba(240, 201, 125, 0.62);
      --glass-panel-bg: rgba(14, 16, 22, 0.86);
      --glass-pill-bg: rgba(16, 18, 26, 0.84);
      --glass-border: rgba(240, 201, 125, 0.28);
      --glass-inset: rgba(255, 250, 240, 0.14);
      --glass-shadow: rgba(10, 12, 18, 0.32);
      --gradient-text: linear-gradient(95deg, #ffffff 0%, #ede8dc 38%, #f0c97d 74%, #fff2cc 100%);
      --cta-bg: linear-gradient(100deg, #faf7f0 0%, #efe2c0 48%, #e4be70 100%);
      --cta-ink: #12141b;
      --cta-shadow: 0 0 32px rgba(240, 201, 125, 0.40), 0 8px 22px rgba(12, 14, 20, 0.28);
      --border-glow: linear-gradient(120deg, rgba(255,255,255,0.62), rgba(226,188,114,0.82), rgba(212,208,198,0.62), rgba(245,216,148,0.75));
      --vignette: radial-gradient(circle at 50% 48%, transparent 56%, rgba(16, 18, 24, 0.28) 100%);
      --grain-dot: rgba(30, 30, 35, 0.45);
      --letterbox-bg: #07080c;
      --letterbox-top: rgba(226, 188, 114, 0.42);
      --letterbox-bottom: rgba(226, 188, 114, 0.42);
      --splash-grad: linear-gradient(180deg, rgba(14, 16, 22, 0.72) 0%, rgba(22, 24, 30, 0.44) 50%, rgba(10, 12, 18, 0.82) 100%);
      --reticle-ring: rgba(20, 22, 30, 0.84);
      --reticle-halo: rgba(255, 255, 255, 0.82);
      --reticle-locked-ring: #b88628;
      --reticle-locked-halo: rgba(12, 14, 20, 0.62);
      --reticle-active-ring: #d4a348;
      --reticle-active-fill: rgba(240, 201, 125, 0.30);
      --reticle-active-glow: 0 0 14px rgba(212, 163, 72, 0.65);
      --modal-backdrop: rgba(10, 12, 18, 0.78);
      --modal-card-bg: rgba(14, 16, 22, 0.96);
      --modal-card-border: rgba(240, 201, 125, 0.26);
      --modal-bar-bg: #151822;
      --modal-accent-bar: linear-gradient(90deg, #f8f6f0 0%, #d4d0c5 32%, #e2bc72 68%, #fff1cc 100%);
      --dpad-active-bg: rgba(240, 201, 125, 0.28);
      --dpad-active-border: rgba(240, 201, 125, 0.78);
      --dpad-active-ink: #fff0c4;
      --scroll-thumb: rgba(240, 201, 125, 0.32);
      --swatch-orb: linear-gradient(135deg, #ffffff 0%, #eae6dd 52%, #dfb96c 100%);
    }

    :root[data-theme="obsidian-noir"] {
      --bg: #07090f;
      --ink: #f4f6fa;
      --ink-soft: rgba(218, 226, 240, 0.82);
      --ink-muted: rgba(154, 168, 192, 0.76);
      --accent: #f0c97d;
      --accent-2: #8db9ff;
      --accent-bg: rgba(240, 201, 125, 0.16);
      --accent-border: rgba(240, 201, 125, 0.56);
      --glass-panel-bg: rgba(9, 12, 20, 0.88);
      --glass-pill-bg: rgba(12, 15, 24, 0.86);
      --glass-border: rgba(240, 201, 125, 0.24);
      --glass-inset: rgba(190, 210, 255, 0.10);
      --glass-shadow: rgba(0, 0, 0, 0.56);
      --gradient-text: linear-gradient(95deg, #f8fafc 0%, #cbd5e1 32%, #f0c97d 72%, #ffe7b0 100%);
      --cta-bg: linear-gradient(100deg, #f5dca0 0%, #e4bd6d 52%, #c99d4a 100%);
      --cta-ink: #0a0c12;
      --cta-shadow: 0 0 34px rgba(240, 201, 125, 0.38), 0 8px 24px rgba(0, 0, 0, 0.45);
      --border-glow: linear-gradient(120deg, rgba(141,185,255,0.52), rgba(240,201,125,0.78), rgba(148,163,184,0.45), rgba(240,201,125,0.72));
      --vignette: radial-gradient(circle at 50% 48%, transparent 50%, rgba(4, 6, 12, 0.62) 100%);
      --grain-dot: rgba(200, 215, 255, 0.38);
      --letterbox-bg: #040509;
      --letterbox-top: rgba(240, 201, 125, 0.36);
      --letterbox-bottom: rgba(141, 185, 255, 0.36);
      --splash-grad: linear-gradient(180deg, rgba(7, 9, 15, 0.78) 0%, rgba(12, 16, 26, 0.52) 50%, rgba(5, 7, 12, 0.86) 100%);
      --reticle-ring: rgba(248, 250, 252, 0.86);
      --reticle-halo: rgba(7, 9, 15, 0.75);
      --reticle-locked-ring: #f0c97d;
      --reticle-locked-halo: rgba(7, 9, 15, 0.80);
      --reticle-active-ring: #f7dca3;
      --reticle-active-fill: rgba(240, 201, 125, 0.32);
      --reticle-active-glow: 0 0 16px rgba(240, 201, 125, 0.75);
      --modal-backdrop: rgba(4, 6, 12, 0.84);
      --modal-card-bg: rgba(10, 13, 20, 0.97);
      --modal-card-border: rgba(240, 201, 125, 0.24);
      --modal-bar-bg: #10141f;
      --modal-accent-bar: linear-gradient(90deg, #64748b 0%, #8db9ff 30%, #f0c97d 68%, #fff1c9 100%);
      --dpad-active-bg: rgba(240, 201, 125, 0.28);
      --dpad-active-border: rgba(240, 201, 125, 0.76);
      --dpad-active-ink: #ffe9b3;
      --scroll-thumb: rgba(240, 201, 125, 0.30);
      --swatch-orb: linear-gradient(135deg, #1b2232 0%, #0d1018 52%, #d8b268 100%);
    }

    :root[data-theme="emerald-malachite"] {
      --bg: #051611;
      --ink: #f2fff9;
      --ink-soft: rgba(214, 248, 232, 0.84);
      --ink-muted: rgba(154, 212, 186, 0.74);
      --accent: #ecc264;
      --accent-2: #52e0a5;
      --accent-bg: rgba(236, 194, 100, 0.18);
      --accent-border: rgba(236, 194, 100, 0.60);
      --glass-panel-bg: rgba(6, 24, 18, 0.88);
      --glass-pill-bg: rgba(8, 28, 21, 0.86);
      --glass-border: rgba(94, 224, 168, 0.26);
      --glass-inset: rgba(214, 255, 235, 0.12);
      --glass-shadow: rgba(2, 14, 10, 0.54);
      --gradient-text: linear-gradient(95deg, #c9ffe6 0%, #5ee0a8 34%, #ecc264 72%, #fff0bd 100%);
      --cta-bg: linear-gradient(100deg, #d7ffe9 0%, #5ce0a8 34%, #e8be60 72%, #f9df94 100%);
      --cta-ink: #051a13;
      --cta-shadow: 0 0 36px rgba(236, 194, 100, 0.42), 0 8px 24px rgba(18, 120, 82, 0.36);
      --border-glow: linear-gradient(120deg, rgba(82,224,165,0.75), rgba(236,194,100,0.82), rgba(26,148,104,0.70), rgba(255,236,174,0.76));
      --vignette: radial-gradient(circle at 50% 48%, transparent 52%, rgba(3, 18, 13, 0.56) 100%);
      --grain-dot: rgba(180, 255, 220, 0.32);
      --letterbox-bg: #03100c;
      --letterbox-top: rgba(236, 194, 100, 0.45);
      --letterbox-bottom: rgba(82, 224, 165, 0.45);
      --splash-grad: linear-gradient(180deg, rgba(4, 20, 15, 0.76) 0%, rgba(8, 34, 25, 0.48) 50%, rgba(3, 14, 10, 0.86) 100%);
      --reticle-ring: rgba(238, 255, 246, 0.88);
      --reticle-halo: rgba(4, 22, 16, 0.78);
      --reticle-locked-ring: #ecc264;
      --reticle-locked-halo: rgba(4, 22, 16, 0.82);
      --reticle-active-ring: #52e0a5;
      --reticle-active-fill: rgba(236, 194, 100, 0.32);
      --reticle-active-glow: 0 0 16px rgba(236, 194, 100, 0.78), 0 0 10px rgba(82, 224, 165, 0.65);
      --modal-backdrop: rgba(3, 14, 10, 0.82);
      --modal-card-bg: rgba(7, 22, 17, 0.97);
      --modal-card-border: rgba(82, 224, 165, 0.26);
      --modal-bar-bg: #0b241b;
      --modal-accent-bar: linear-gradient(90deg, #1b8c63 0%, #52e0a5 32%, #ecc264 68%, #fff0bd 100%);
      --dpad-active-bg: rgba(236, 194, 100, 0.28);
      --dpad-active-border: rgba(236, 194, 100, 0.80);
      --dpad-active-ink: #fff0bd;
      --scroll-thumb: rgba(82, 224, 165, 0.32);
      --swatch-orb: linear-gradient(135deg, #0b4a35 0%, #249e70 48%, #ecc264 100%);
    }

    :root[data-theme="sapphire-lapis"] {
      --bg: #071128;
      --ink: #f4f8ff;
      --ink-soft: rgba(218, 234, 255, 0.86);
      --ink-muted: rgba(164, 194, 236, 0.76);
      --accent: #dceaff;
      --accent-2: #6eb3ff;
      --accent-bg: rgba(110, 179, 255, 0.20);
      --accent-border: rgba(186, 218, 255, 0.62);
      --glass-panel-bg: rgba(8, 17, 40, 0.88);
      --glass-pill-bg: rgba(10, 21, 48, 0.86);
      --glass-border: rgba(168, 206, 255, 0.26);
      --glass-inset: rgba(226, 240, 255, 0.14);
      --glass-shadow: rgba(3, 8, 24, 0.56);
      --gradient-text: linear-gradient(95deg, #ffffff 0%, #cfe4ff 36%, #7cb8ff 70%, #eef6ff 100%);
      --cta-bg: linear-gradient(100deg, #ffffff 0%, #d4e6ff 42%, #82bcff 78%, #eaf4ff 100%);
      --cta-ink: #07122b;
      --cta-shadow: 0 0 36px rgba(110, 179, 255, 0.45), 0 8px 24px rgba(16, 48, 120, 0.40);
      --border-glow: linear-gradient(120deg, rgba(224,238,255,0.82), rgba(110,179,255,0.80), rgba(52,108,218,0.72), rgba(240,248,255,0.82));
      --vignette: radial-gradient(circle at 50% 48%, transparent 52%, rgba(4, 10, 28, 0.56) 100%);
      --grain-dot: rgba(210, 230, 255, 0.35);
      --letterbox-bg: #040917;
      --letterbox-top: rgba(186, 218, 255, 0.46);
      --letterbox-bottom: rgba(110, 179, 255, 0.46);
      --splash-grad: linear-gradient(180deg, rgba(6, 14, 34, 0.76) 0%, rgba(12, 28, 66, 0.48) 50%, rgba(4, 10, 24, 0.86) 100%);
      --reticle-ring: rgba(242, 248, 255, 0.88);
      --reticle-halo: rgba(5, 12, 32, 0.80);
      --reticle-locked-ring: #9bcaff;
      --reticle-locked-halo: rgba(5, 12, 32, 0.82);
      --reticle-active-ring: #ffffff;
      --reticle-active-fill: rgba(110, 179, 255, 0.34);
      --reticle-active-glow: 0 0 18px rgba(150, 206, 255, 0.82), 0 0 10px rgba(255, 255, 255, 0.65);
      --modal-backdrop: rgba(4, 9, 24, 0.82);
      --modal-card-bg: rgba(9, 18, 40, 0.97);
      --modal-card-border: rgba(168, 206, 255, 0.28);
      --modal-bar-bg: #0e1c3f;
      --modal-accent-bar: linear-gradient(90deg, #275ec2 0%, #7cb8ff 36%, #e4f0ff 68%, #9ac6ff 100%);
      --dpad-active-bg: rgba(110, 179, 255, 0.30);
      --dpad-active-border: rgba(186, 218, 255, 0.82);
      --dpad-active-ink: #ffffff;
      --scroll-thumb: rgba(146, 194, 255, 0.34);
      --swatch-orb: linear-gradient(135deg, #0d2666 0%, #2b64cf 50%, #e4f0ff 100%);
    }

    :root[data-theme="nero-marquina"] {
      --bg: #060608;
      --ink: #faf8f2;
      --ink-soft: rgba(238, 232, 218, 0.84);
      --ink-muted: rgba(188, 176, 152, 0.74);
      --accent: #f6cb61;
      --accent-2: #fff2c6;
      --accent-bg: rgba(246, 203, 97, 0.18);
      --accent-border: rgba(246, 203, 97, 0.65);
      --glass-panel-bg: rgba(10, 10, 13, 0.90);
      --glass-pill-bg: rgba(12, 12, 16, 0.88);
      --glass-border: rgba(246, 203, 97, 0.28);
      --glass-inset: rgba(255, 238, 190, 0.12);
      --glass-shadow: rgba(0, 0, 0, 0.66);
      --gradient-text: linear-gradient(95deg, #fff8e2 0%, #f6cb61 45%, #d69c2e 78%, #fff0bd 100%);
      --cta-bg: linear-gradient(100deg, #fff2c2 0%, #f5cb62 46%, #d4982a 100%);
      --cta-ink: #090806;
      --cta-shadow: 0 0 38px rgba(246, 203, 97, 0.46), 0 8px 24px rgba(0, 0, 0, 0.55);
      --border-glow: linear-gradient(120deg, rgba(255,240,186,0.82), rgba(245,200,88,0.88), rgba(164,116,32,0.72), rgba(255,232,162,0.84));
      --vignette: radial-gradient(circle at 50% 48%, transparent 50%, rgba(2, 2, 4, 0.64) 100%);
      --grain-dot: rgba(255, 230, 160, 0.30);
      --letterbox-bg: #030305;
      --letterbox-top: rgba(246, 203, 97, 0.52);
      --letterbox-bottom: rgba(246, 203, 97, 0.52);
      --splash-grad: linear-gradient(180deg, rgba(6, 6, 8, 0.78) 0%, rgba(14, 13, 12, 0.50) 50%, rgba(4, 4, 6, 0.88) 100%);
      --reticle-ring: rgba(255, 248, 230, 0.88);
      --reticle-halo: rgba(0, 0, 0, 0.85);
      --reticle-locked-ring: #f6cb61;
      --reticle-locked-halo: rgba(0, 0, 0, 0.86);
      --reticle-active-ring: #ffebaa;
      --reticle-active-fill: rgba(246, 203, 97, 0.34);
      --reticle-active-glow: 0 0 18px rgba(246, 203, 97, 0.85);
      --modal-backdrop: rgba(3, 3, 5, 0.86);
      --modal-card-bg: rgba(11, 11, 14, 0.98);
      --modal-card-border: rgba(246, 203, 97, 0.28);
      --modal-bar-bg: #141316;
      --modal-accent-bar: linear-gradient(90deg, #b88424 0%, #f6cb61 36%, #fff1c2 66%, #d9a032 100%);
      --dpad-active-bg: rgba(246, 203, 97, 0.30);
      --dpad-active-border: rgba(246, 203, 97, 0.84);
      --dpad-active-ink: #fff2c2;
      --scroll-thumb: rgba(246, 203, 97, 0.34);
      --swatch-orb: linear-gradient(135deg, #0b0b0e 0%, #1c1d22 50%, #f6cb61 100%);
    }

    :root[data-theme="amethyst-pearl"] {
      --bg: #170e21;
      --ink: #fcf7ff;
      --ink-soft: rgba(242, 228, 255, 0.85);
      --ink-muted: rgba(214, 192, 238, 0.74);
      --accent: #f4cda4;
      --accent-2: #d8aef8;
      --accent-bg: rgba(216, 174, 248, 0.20);
      --accent-border: rgba(244, 205, 164, 0.62);
      --glass-panel-bg: rgba(24, 14, 36, 0.86);
      --glass-pill-bg: rgba(28, 16, 42, 0.84);
      --glass-border: rgba(226, 198, 250, 0.26);
      --glass-inset: rgba(252, 238, 255, 0.14);
      --glass-shadow: rgba(20, 8, 34, 0.38);
      --gradient-text: linear-gradient(95deg, #fff5ff 0%, #dbb2fa 36%, #f4cda4 72%, #fff2df 100%);
      --cta-bg: linear-gradient(100deg, #faefff 0%, #d8aef8 36%, #f0c29f 74%, #fae0c0 100%);
      --cta-ink: #1e0f2e;
      --cta-shadow: 0 0 36px rgba(216, 174, 248, 0.44), 0 8px 24px rgba(130, 82, 178, 0.30);
      --border-glow: linear-gradient(120deg, rgba(244,220,255,0.78), rgba(212,162,248,0.80), rgba(244,205,164,0.80), rgba(255,238,224,0.78));
      --vignette: radial-gradient(circle at 50% 48%, transparent 56%, rgba(36, 16, 54, 0.32) 100%);
      --grain-dot: rgba(88, 52, 122, 0.36);
      --letterbox-bg: #130a1c;
      --letterbox-top: rgba(216, 174, 248, 0.44);
      --letterbox-bottom: rgba(244, 205, 164, 0.44);
      --splash-grad: linear-gradient(180deg, rgba(26, 14, 38, 0.72) 0%, rgba(38, 20, 56, 0.42) 50%, rgba(18, 10, 28, 0.80) 100%);
      --reticle-ring: rgba(34, 16, 52, 0.82);
      --reticle-halo: rgba(252, 244, 255, 0.86);
      --reticle-locked-ring: #9d5ed4;
      --reticle-locked-halo: rgba(24, 12, 38, 0.62);
      --reticle-active-ring: #f4cda4;
      --reticle-active-fill: rgba(216, 174, 248, 0.34);
      --reticle-active-glow: 0 0 16px rgba(216, 174, 248, 0.78), 0 0 8px rgba(244, 205, 164, 0.62);
      --modal-backdrop: rgba(18, 10, 28, 0.78);
      --modal-card-bg: rgba(22, 13, 34, 0.96);
      --modal-card-border: rgba(216, 174, 248, 0.26);
      --modal-bar-bg: #1d112d;
      --modal-accent-bar: linear-gradient(90deg, #f5e6ff 0%, #c896f0 34%, #f4cda4 70%, #f5b9cc 100%);
      --dpad-active-bg: rgba(216, 174, 248, 0.30);
      --dpad-active-border: rgba(244, 205, 164, 0.80);
      --dpad-active-ink: #fff0df;
      --scroll-thumb: rgba(216, 174, 248, 0.32);
      --swatch-orb: linear-gradient(135deg, #fbf4ff 0%, #b583de 52%, #f2c6a0 100%);
    }

    * { box-sizing: border-box; }
    html, body {
      margin: 0;
      padding: 0;
      width: 100%;
      height: 100%;
      overflow: hidden;
      background: var(--bg);
      color: var(--ink);
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
      user-select: none;
      -webkit-user-select: none;
      overscroll-behavior: none;
    }
    .font-serif-display { font-family: 'Cormorant Garamond', Georgia, serif; }
    .font-mono-tech { font-family: 'JetBrains Mono', monospace; }

    /* Live 3D CSS3D Website Layer (behind alpha-cutout WebGL gallery for true depth occlusion) */
    #css3d-container {
      position: fixed;
      inset: 0;
      width: 100%;
      height: 100%;
      z-index: 1;
      overflow: hidden;
      pointer-events: none;
      perspective-origin: 50% 50%;
    }
    #css3d-camera {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      transform-style: preserve-3d;
      transform-origin: 0 0;
      pointer-events: none;
    }
    .css3d-screen {
      position: absolute;
      top: 0;
      left: 0;
      width: 1280px;
      height: 800px;
      transform-origin: 0 0;
      backface-visibility: hidden;
      -webkit-backface-visibility: hidden;
      overflow: hidden;
      pointer-events: none;
      background: #0b0d14;
      visibility: hidden;
    }
    .css3d-screen iframe {
      width: 1280px;
      height: 800px;
      border: 0;
      display: block;
      pointer-events: none;
      background: #0b0d14;
    }

    #canvas-container {
      position: fixed;
      inset: 0;
      width: 100%;
      height: 100%;
      z-index: 2;
      cursor: grab;
      touch-action: none;
    }
    #canvas-container.dragging { cursor: grabbing; }
    #canvas-container.hover-exhibit { cursor: pointer; }
    #canvas-container.locked-look { cursor: none; }

    /* Harmonized architectural vignette & fine grain */
    .cinema-vignette {
      position: fixed;
      inset: 0;
      pointer-events: none;
      z-index: 5;
      background: var(--vignette);
      transition: background 0.35s ease;
    }
    .cinema-grain {
      position: fixed;
      inset: 0;
      pointer-events: none;
      z-index: 6;
      opacity: 0.022;
      background-image: radial-gradient(var(--grain-dot) 1px, transparent 0);
      background-size: 3px 3px;
    }

    /* Cinema letterbox bars with theme hairline */
    .letterbox-bar {
      position: fixed;
      left: 0;
      right: 0;
      height: 0;
      background: var(--letterbox-bg);
      z-index: 15;
      pointer-events: none;
      transition: height 0.55s cubic-bezier(0.22, 1, 0.36, 1), background-color 0.35s ease, border-color 0.35s ease;
    }
    .letterbox-top {
      top: 0;
      border-bottom: 1px solid var(--letterbox-top);
    }
    .letterbox-bottom {
      bottom: 0;
      border-top: 1px solid var(--letterbox-bottom);
    }
    body.cinema-bars .letterbox-bar { height: 34px; }
    @media (max-width: 640px) {
      body.cinema-bars .letterbox-bar { height: 20px; }
    }

    /* High-contrast frosted glass HUD */
    .glass-panel {
      background: var(--glass-panel-bg);
      backdrop-filter: blur(18px);
      -webkit-backdrop-filter: blur(18px);
      border: 1px solid var(--glass-border);
      box-shadow: 0 12px 34px var(--glass-shadow), inset 0 1px 0 var(--glass-inset);
      transition: background-color 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;
    }
    .glass-pill {
      background: var(--glass-pill-bg);
      backdrop-filter: blur(14px);
      -webkit-backdrop-filter: blur(14px);
      border: 1px solid var(--glass-border);
      box-shadow: 0 8px 24px var(--glass-shadow);
      transition: background-color 0.3s ease, border-color 0.3s ease, color 0.25s ease;
    }

    /* Semantic HUD text & button helpers */
    .hud-btn {
      color: var(--ink);
    }
    .hud-btn:hover {
      color: var(--accent);
      border-color: var(--accent-border);
    }
    .hud-btn-active {
      color: var(--accent) !important;
      border-color: var(--accent-border) !important;
      background: color-mix(in srgb, var(--accent) 16%, var(--glass-pill-bg)) !important;
    }
    .hud-accent { color: var(--accent); }
    .hud-accent-2 { color: var(--accent-2); }
    .hud-soft { color: var(--ink-soft); }
    .hud-muted { color: var(--ink-muted); }
    .hud-divider { border-color: var(--glass-border); }
    .theme-swatch-orb { background: var(--swatch-orb); }

    /* Theme gradient accents & CTA */
    .rosegold-gradient-text,
    .theme-gradient-text {
      background: var(--gradient-text);
      -webkit-background-clip: text;
      background-clip: text;
      color: transparent;
    }
    .rosegold-cta,
    .theme-cta {
      background: var(--cta-bg);
      color: var(--cta-ink);
      box-shadow: var(--cta-shadow);
    }
    .rosegold-cta:hover,
    .theme-cta:hover {
      filter: brightness(1.06);
      transform: translateY(-1px);
    }
    .rosegold-border-glow,
    .theme-border-glow {
      position: relative;
    }
    .rosegold-border-glow.glass-panel,
    .theme-border-glow.glass-panel,
    .rosegold-border-glow.glass-pill,
    .theme-border-glow.glass-pill {
      border: 0;
    }
    .rosegold-border-glow::before,
    .theme-border-glow::before {
      content: '';
      position: absolute;
      inset: 0;
      border-radius: inherit;
      padding: 1.25px;
      background: var(--border-glow);
      -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
      -webkit-mask-composite: xor;
      mask-composite: exclude;
      pointer-events: none;
    }

    /* Marble Swatch Cards inside Public Theme Drawer */
    .marble-swatch-card {
      position: relative;
      display: flex;
      flex-direction: column;
      text-align: left;
      padding: 7px;
      border-radius: 14px;
      background: rgba(255, 255, 255, 0.04);
      border: 1px solid rgba(255, 255, 255, 0.12);
      color: var(--ink);
      transition: transform 0.2s ease, border-color 0.2s ease, background-color 0.2s ease, box-shadow 0.2s ease;
      cursor: pointer;
    }
    .marble-swatch-card:hover {
      transform: translateY(-1px);
      background: rgba(255, 255, 255, 0.09);
      border-color: var(--accent-border);
    }
    .marble-swatch-card.is-active {
      background: var(--accent-bg);
      border-color: var(--accent);
      box-shadow: 0 0 0 1px var(--accent), 0 8px 20px rgba(0, 0, 0, 0.32);
    }
    .marble-swatch-preview {
      height: 36px;
      width: 100%;
      border-radius: 9px;
      border: 1px solid rgba(255, 255, 255, 0.22);
      position: relative;
      overflow: hidden;
      margin-bottom: 6px;
    }
    .marble-swatch-preview::after {
      content: '';
      position: absolute;
      inset: 0;
      background: linear-gradient(125deg, rgba(255,255,255,0.28) 0%, transparent 45%, rgba(0,0,0,0.20) 100%);
      pointer-events: none;
    }

    /* High-contrast theme-aware reticle */
    #reticle {
      position: fixed;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 11px;
      height: 11px;
      border-radius: 9999px;
      border: 1.75px solid var(--reticle-ring);
      box-shadow: 0 0 0 1px var(--reticle-halo);
      pointer-events: none;
      z-index: 12;
      transition: transform 0.2s ease, border-color 0.2s ease, background-color 0.2s ease, box-shadow 0.2s ease;
    }
    body.pointer-locked #reticle {
      border-color: var(--reticle-locked-ring);
      box-shadow: 0 0 0 1.5px var(--reticle-locked-halo);
    }
    #reticle.active {
      transform: translate(-50%, -50%) scale(1.9);
      border-color: var(--reticle-active-ring);
      background-color: var(--reticle-active-fill);
      box-shadow: var(--reticle-active-glow);
    }

    /* Scrollbar inside preview modal & popovers */
    .custom-scroll {
      -webkit-overflow-scrolling: touch;
      scrollbar-width: thin;
      scrollbar-color: var(--scroll-thumb) transparent;
    }
    .custom-scroll::-webkit-scrollbar { width: 6px; height: 6px; }
    .custom-scroll::-webkit-scrollbar-track { background: transparent; }
    .custom-scroll::-webkit-scrollbar-thumb { background: var(--scroll-thumb); border-radius: 9999px; }
    .custom-scroll::-webkit-scrollbar-corner { background: transparent; }
    .dock-scroll {
      -webkit-overflow-scrolling: touch;
      scrollbar-width: none;
      -ms-overflow-style: none;
    }
    .dock-scroll::-webkit-scrollbar { display: none; }

    /* Clickable preview / case-study chips inside modal */
    .preview-card-link {
      display: inline-flex;
      text-decoration: none;
      color: inherit;
      touch-action: manipulation;
      -webkit-tap-highlight-color: transparent;
      transition: transform 0.2s ease, border-color 0.2s ease, background-color 0.2s ease, filter 0.2s ease;
    }
    .preview-card-link:hover {
      transform: translateY(-1px);
      filter: brightness(1.1);
    }
    .preview-card-link:active {
      transform: scale(0.98);
    }

    /* Live interactive modal iframe stage */
    #live-preview-stage {
      position: relative;
      background: #0d090c;
      overflow: hidden;
    }
    #live-preview-stage .modal-iframe-wrap {
      position: relative;
      width: 100%;
      height: 100%;
      min-height: 360px;
      overflow: hidden;
    }
    #live-preview-stage iframe.live-modal-frame {
      border: 0;
      display: block;
      background: #0d090c;
      transition: opacity 0.28s ease;
    }
    #live-preview-stage iframe.live-modal-frame.fit-desktop {
      position: absolute;
      top: 0;
      left: 0;
      width: 1280px;
      height: 800px;
      transform-origin: top left;
    }
    #live-preview-stage iframe.live-modal-frame.native-responsive {
      width: 100%;
      height: 100%;
      min-height: 360px;
    }

    /* Splash transition */
    #splash-overlay {
      will-change: opacity;
      background: var(--splash-grad);
      transition: opacity 0.42s cubic-bezier(0.22, 1, 0.36, 1), visibility 0.42s ease, background 0.35s ease;
    }
    #splash-overlay.hidden-splash {
      opacity: 0;
      visibility: hidden;
      pointer-events: none;
    }

    /* Modal animation */
    #inspector-modal {
      will-change: opacity;
      background: var(--modal-backdrop);
      transition: opacity 0.25s ease, visibility 0.25s ease;
    }
    #inspector-modal.modal-closed {
      opacity: 0;
      visibility: hidden;
      pointer-events: none;
    }
    #inspector-card {
      will-change: transform;
      background: var(--modal-card-bg);
      border: 1px solid var(--modal-card-border);
      transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1);
    }
    #inspector-modal.modal-closed #inspector-card {
      transform: translateY(20px) scale(0.97);
    }
    .modal-chrome-bar {
      background: var(--modal-bar-bg);
    }

    /* Shimmer accent stripe across modal top */
    #modal-accent-bar {
      height: 3px;
      width: 100%;
      background: var(--modal-accent-bar);
    }

    /* Touch D-pad buttons */
    .dpad-btn {
      touch-action: none;
      -webkit-tap-highlight-color: transparent;
      color: var(--ink);
    }
    .dpad-btn:active, .dpad-btn.pressed {
      background: var(--dpad-active-bg);
      border-color: var(--dpad-active-border);
      color: var(--dpad-active-ink);
    }

    /* Compact responsive sizing for narrow phones (320px - 374px) */
    @media (max-width: 374px) {
      #hud-top .hud-icon-btn {
        width: 32px;
        height: 32px;
        padding: 0;
      }
      #hud-top #btn-marble-theme {
        height: 32px;
        padding-left: 8px;
        padding-right: 8px;
      }
      #hud-top .hud-brand-pill {
        height: 32px;
        padding-left: 8px;
        padding-right: 8px;
      }
    }

    @keyframes pulseSoft {
      0%, 100% { opacity: 0.55; }
      50% { opacity: 1; }
    }
    .animate-pulse-soft { animation: pulseSoft 2.4s ease-in-out infinite; }
    @media (prefers-reduced-motion: reduce) {
      .animate-pulse-soft { animation: none; }
      *, *::before, *::after { transition-duration: 0.01ms !important; }
    }
  </style>
  <link rel="stylesheet" href="./gallery.css" />
</head>
<body class="cinema-bars">
  <!-- Live 3D Website Canvas Layer (CSS3D synchronized behind WebGL depth cutouts) -->
  <div id="css3d-container" aria-hidden="true">
    <div id="css3d-camera"></div>
  </div>

  <!-- 3D WebGL Rose-Quartz & 24K Gold Marble Architecture Canvas -->
  <div id="canvas-container" role="application" aria-label="Interactive 3D Rose-Quartz and Gold Marble Portfolio Gallery"></div>

  <!-- Cinematic overlays -->
  <div class="cinema-vignette"></div>
  <div class="cinema-grain"></div>
  <div class="letterbox-bar letterbox-top"></div>
  <div class="letterbox-bar letterbox-bottom"></div>

  <!-- Center Reticle (hidden during splash & modal) -->
  <div id="reticle" class="hidden"></div>

  <!-- =========================================================
       SPLASH OVERLAY (Cinematic Opening over Live Marble Hall)
       ========================================================= -->
  <div id="splash-overlay" class="fixed inset-0 z-40 flex flex-col items-center justify-center px-5 sm:px-6 text-center overflow-y-auto custom-scroll">
    <div class="max-w-2xl mx-auto flex flex-col items-center py-8">
      <button id="btn-splash-theme" type="button" class="theme-border-glow inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 rounded-full glass-pill text-[10px] sm:text-[11px] font-mono-tech tracking-[0.18em] sm:tracking-[0.22em] uppercase hud-btn transition-all mb-6" title="Switch 3D Marble Pavilion Theme" aria-haspopup="dialog" aria-expanded="false" aria-controls="theme-popover">
        <span class="theme-swatch-orb w-2.5 h-2.5 rounded-full shrink-0 ring-1 ring-white/40 animate-pulse-soft"></span>
        <span id="splash-pavilion-label">Rose-Quartz &amp; 24K Gold Pavilion</span>
        <span class="border-l hud-divider pl-2 hud-accent inline-flex items-center gap-1">
          <span>Shades</span>
          <i data-lucide="chevron-down" class="w-3 h-3"></i>
        </span>
      </button>

      <h1 class="font-serif-display text-5xl sm:text-7xl font-medium tracking-tight text-white leading-[0.96] drop-shadow-[0_8px_36px_rgba(0,0,0,0.68)]">
        Areeb Azhar
      </h1>
      <p class="mt-3 text-xs sm:text-sm font-mono-tech tracking-[0.30em] uppercase font-semibold theme-gradient-text drop-shadow">
        The Portfolio Archive
      </p>

      <p id="splash-description" class="mt-5 max-w-lg text-sm sm:text-base hud-soft leading-relaxed font-light drop-shadow">
        Step inside a bookmatched rose-quartz agate and sculpted rose-gold silk pavilion laced with 24K gold veins, where every wall monolith streams a live working portfolio edition. Move your mouse to look freely, or click any canvas to explore interactively.
      </p>

      <div class="mt-8 flex flex-wrap items-center justify-center gap-3.5">
        <button id="btn-enter-gallery" type="button" class="theme-cta group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full font-semibold text-sm tracking-wide transition-all">
          <span>Enter Gallery</span>
          <i data-lucide="arrow-right" class="w-4 h-4 transition-transform group-hover:translate-x-0.5"></i>
        </button>

        <button id="btn-start-tour" type="button" class="theme-border-glow hud-btn inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full glass-panel font-medium text-sm tracking-wide transition-all">
          <i data-lucide="film" class="w-4 h-4 hud-accent"></i>
          <span>Cinematic Auto-Tour</span>
        </button>
      </div>

      <div class="mt-5 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3.5">
        <a href="./portfolio/" class="hud-btn inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full glass-pill text-xs font-mono-tech tracking-wider uppercase hud-accent transition-colors">
          <i data-lucide="sparkles" class="w-3.5 h-3.5"></i>
          <span>Latest Portfolio</span>
          <i data-lucide="arrow-up-right" class="w-3.5 h-3.5"></i>
        </a>
        <a href="./projects/chronos/" class="hud-btn inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full glass-pill text-xs font-mono-tech tracking-wider uppercase transition-colors">
          <i data-lucide="orbit" class="w-3.5 h-3.5 hud-accent-2"></i>
          <span>CHRONOS 3D</span>
          <i data-lucide="arrow-up-right" class="w-3.5 h-3.5"></i>
        </a>
        <a href="./editions/" class="hud-btn inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full glass-pill text-xs font-mono-tech tracking-wider uppercase transition-colors">
          <i data-lucide="layout-grid" class="w-3.5 h-3.5 hud-accent-2"></i>
          <span>2D Editions</span>
          <i data-lucide="arrow-up-right" class="w-3.5 h-3.5"></i>
        </a>
      </div>

      <div class="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[11px] font-mono-tech hud-soft">
        <span class="inline-flex items-center gap-1.5"><kbd class="px-1.5 py-0.5 rounded bg-black/45 border hud-divider text-white">WASD / D-Pad</kbd> Walk</span>
        <span class="inline-flex items-center gap-1.5"><kbd class="px-1.5 py-0.5 rounded bg-black/45 border hud-divider text-white">Mouse / Drag</kbd> Look Around</span>
        <span class="inline-flex items-center gap-1.5"><kbd class="px-1.5 py-0.5 rounded bg-black/45 border hud-divider text-white">Click / E</kbd> Inspect Edition</span>
        <span class="inline-flex items-center gap-1.5"><kbd class="px-1.5 py-0.5 rounded bg-black/45 border hud-divider text-white">Esc</kbd> Free Cursor</span>
      </div>
    </div>
  </div>

  <!-- =========================================================
       TOP HUD BAR (Responsive across 320px, 390px, 768px & Desktop)
       ========================================================= -->
  <header id="hud-top" class="fixed top-2.5 sm:top-4 left-2.5 sm:left-4 right-2.5 sm:right-4 z-20 flex items-center justify-between gap-1.5 sm:gap-2 pointer-events-none opacity-0 transition-opacity duration-500">
    <!-- Brand & Scene Info -->
    <div class="hud-brand-pill theme-border-glow pointer-events-auto flex items-center gap-2 sm:gap-3 px-2.5 sm:px-3.5 h-9 sm:h-10 rounded-full glass-pill shrink-0 min-w-0">
      <button id="btn-back-splash" type="button" class="flex items-center gap-2 text-left group min-w-0" title="Return to Title Screen">
        <span class="theme-swatch-orb w-2.5 h-2.5 rounded-full shrink-0 group-hover:scale-125 transition-transform"></span>
        <span class="sm:hidden font-serif-display text-base leading-none text-white tracking-wide font-medium">AA</span>
        <span class="hidden sm:inline font-serif-display text-lg leading-none text-white tracking-wide whitespace-nowrap">Areeb Azhar</span>
        <span id="hud-pavilion-name" class="hidden lg:inline text-[10px] font-mono-tech uppercase tracking-[0.18em] theme-gradient-text font-semibold border-l hud-divider pl-2.5 whitespace-nowrap">Rose Agate Hall</span>
      </button>
    </div>

    <!-- Action Controls -->
    <div class="pointer-events-auto flex items-center gap-1 sm:gap-1.5 shrink-0">
      <!-- Public Marble Shade Switcher (visible to ALL visitors, public & localhost) -->
      <button id="btn-marble-theme" type="button" class="theme-border-glow hud-btn inline-flex items-center justify-center gap-1.5 h-9 sm:h-10 px-2.5 sm:px-3 rounded-full glass-pill text-xs font-medium transition-all shrink-0" title="Switch Marble Shade (8 Pavilions)" aria-label="Switch Marble Shade" aria-haspopup="dialog" aria-expanded="false" aria-controls="theme-popover">
        <span id="theme-btn-orb" class="theme-swatch-orb w-3.5 h-3.5 rounded-full shrink-0 ring-1 ring-white/45"></span>
        <span class="hidden md:inline whitespace-nowrap" id="label-marble-theme">Rose Agate</span>
        <i data-lucide="chevron-down" class="w-3 h-3 opacity-80 shrink-0"></i>
      </button>

      <button id="btn-mouse-lock" type="button" class="hud-btn hidden sm:inline-flex items-center justify-center gap-1.5 h-9 sm:h-10 px-2.5 sm:px-3 rounded-full glass-pill text-xs font-medium transition-colors shrink-0" title="Bind mouse cursor to 3D camera (Esc to unlock)" aria-label="Lock Mouse">
        <i data-lucide="crosshair" class="w-3.5 h-3.5 hud-accent shrink-0"></i>
        <span class="hidden xl:inline whitespace-nowrap" id="label-mouse-lock">Lock Mouse</span>
      </button>

      <button id="btn-toggle-live" type="button" class="hud-icon-btn hud-btn inline-flex items-center justify-center gap-1.5 w-9 h-9 sm:w-auto sm:h-10 sm:px-3 rounded-full glass-pill text-xs font-medium text-emerald-300 border-emerald-300/45 hover:border-emerald-300/75 transition-colors shrink-0" title="Toggle live embedded websites on 3D gallery walls" aria-label="Toggle Live Walls">
        <i data-lucide="monitor-play" class="w-3.5 h-3.5 shrink-0"></i>
        <span class="hidden lg:inline whitespace-nowrap" id="label-live">Live Walls</span>
      </button>

      <a href="./editions/" class="hud-icon-btn hud-btn inline-flex items-center justify-center gap-1.5 w-9 h-9 sm:w-auto sm:h-10 sm:px-3 rounded-full glass-pill text-xs font-medium transition-colors shrink-0" title="Switch to 2D Five-Editions Index" aria-label="2D Editions Index">
        <i data-lucide="layout-grid" class="w-3.5 h-3.5 hud-accent-2 shrink-0"></i>
        <span class="hidden md:inline whitespace-nowrap">2D Editions</span>
      </a>

      <button id="btn-toggle-tour" type="button" class="hud-icon-btn hud-btn inline-flex items-center justify-center gap-1.5 w-9 h-9 sm:w-auto sm:h-10 sm:px-3 rounded-full glass-pill text-xs font-medium transition-colors shrink-0" title="Toggle Cinematic Auto-Tour" aria-label="Toggle Auto-Tour">
        <span id="icon-tour" class="inline-flex"><span id="icon-tour-play" class="inline-flex"><i data-lucide="play" class="w-3.5 h-3.5"></i></span><span id="icon-tour-pause" class="hidden"><i data-lucide="pause" class="w-3.5 h-3.5"></i></span></span>
        <span class="hidden xl:inline whitespace-nowrap" id="label-tour">Auto-Tour</span>
      </button>

      <button id="btn-toggle-cinema" type="button" class="hud-btn hud-btn-active hidden sm:inline-flex items-center justify-center gap-1.5 h-9 sm:h-10 px-2.5 sm:px-3 rounded-full glass-pill text-xs font-medium transition-colors shrink-0" title="Toggle Cinema Letterbox" aria-label="Toggle Cinema Bars">
        <i data-lucide="clapperboard" class="w-3.5 h-3.5 shrink-0"></i>
        <span class="hidden xl:inline whitespace-nowrap">Cinema</span>
      </button>

      <button id="btn-toggle-audio" type="button" class="hud-icon-btn hud-btn inline-flex items-center justify-center gap-1.5 w-9 h-9 sm:w-auto sm:h-10 sm:px-3 rounded-full glass-pill text-xs font-medium transition-colors shrink-0" title="Toggle Ambient Gallery Sound" aria-label="Toggle Ambient Sound">
        <span id="icon-audio" class="inline-flex"><span id="icon-audio-off" class="inline-flex"><i data-lucide="volume-x" class="w-3.5 h-3.5"></i></span><span id="icon-audio-on" class="hidden"><i data-lucide="volume-2" class="w-3.5 h-3.5"></i></span></span>
        <span class="hidden xl:inline whitespace-nowrap" id="label-audio">Sound Off</span>
      </button>

      <button id="btn-toggle-help" type="button" class="hud-icon-btn hud-btn inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full glass-pill transition-colors shrink-0" title="Controls & Info" aria-label="Controls & Info">
        <i data-lucide="compass" class="w-4 h-4"></i>
      </button>
    </div>
  </header>

  <!-- =========================================================
       PUBLIC MARBLE SHADE PICKER POPOVER (8 Luxury Pavilions)
       ========================================================= -->
  <div id="theme-popover" role="dialog" aria-label="Marble Shade Selector" class="theme-border-glow fixed top-14 sm:top-16 right-2.5 sm:right-4 z-[45] w-[356px] max-w-[calc(100vw-1.25rem)] rounded-2xl glass-panel shadow-2xl overflow-hidden hidden">
    <div class="max-h-[calc(100vh-5.5rem)] overflow-y-auto custom-scroll p-3.5 sm:p-4">
      <div class="flex items-start justify-between gap-2 pb-3 mb-3 border-b hud-divider">
        <div>
          <h3 class="text-xs font-mono-tech uppercase tracking-[0.18em] theme-gradient-text font-semibold">Marble Pavilions</h3>
          <p class="mt-0.5 text-[11px] hud-muted">8 architectural stones · Synced with 2D Editions</p>
        </div>
        <button id="btn-close-theme" type="button" class="hud-muted hover:text-white p-1 rounded-lg transition-colors" aria-label="Close marble shade selector">
          <i data-lucide="x" class="w-4 h-4"></i>
        </button>
      </div>

      <div class="space-y-3.5">
        <div>
          <div class="flex items-center justify-between mb-2">
            <span class="text-[10px] font-mono-tech uppercase tracking-[0.18em] hud-muted">Archive Editions</span>
            <span class="text-[10px] font-mono-tech hud-accent">4 Classics</span>
          </div>
          <div id="theme-grid-archive" class="grid grid-cols-2 gap-2"></div>
        </div>

        <div>
          <div class="flex items-center justify-between mb-2">
            <span class="text-[10px] font-mono-tech uppercase tracking-[0.18em] hud-muted">Atelier Collection</span>
            <span class="text-[10px] font-mono-tech hud-accent">4 Curated</span>
          </div>
          <div id="theme-grid-atelier" class="grid grid-cols-2 gap-2"></div>
        </div>
      </div>
    </div>
  </div>

  <!-- =========================================================
       PROXIMITY / HOVER EXHIBIT PROMPT
       ========================================================= -->
  <div id="exhibit-prompt" class="fixed left-1/2 -translate-x-1/2 bottom-28 sm:bottom-24 z-20 pointer-events-auto opacity-0 translate-y-2 transition-all duration-300 hidden max-w-[92vw]">
    <button id="btn-prompt-inspect" type="button" class="theme-border-glow flex items-center gap-2.5 sm:gap-3 px-4 py-2.5 rounded-full glass-panel shadow-2xl hover:bg-white/10 transition-all">
      <span id="prompt-badge" class="px-2 py-0.5 rounded-full bg-white/10 text-white font-mono-tech text-[10px] uppercase tracking-wider shrink-0">01</span>
      <span id="prompt-title" class="text-xs sm:text-sm font-medium text-white truncate">The First Portfolio (Mar 2026)</span>
      <span class="inline-flex items-center gap-1 text-[10px] font-mono-tech hud-accent border-l hud-divider pl-2.5 shrink-0">
        <kbd class="hidden sm:inline px-1.5 py-0.5 rounded bg-white/10 text-white">Click / E</kbd> Inspect Live
      </span>
    </button>
  </div>

  <!-- =========================================================
       BOTTOM EXHIBITION NAVIGATION DOCK + MINIMAP
       ========================================================= -->
  <nav id="hud-bottom" class="fixed bottom-2.5 sm:bottom-4 left-2.5 sm:left-4 right-2.5 sm:right-4 z-20 flex items-end justify-between gap-2 sm:gap-3 pointer-events-none opacity-0 transition-opacity duration-500">
    <!-- Left: Touch / Mobile Movement D-Pad -->
    <div id="mobile-dpad" class="pointer-events-auto flex flex-col items-center gap-1 shrink-0">
      <button data-move="forward" type="button" class="dpad-btn w-9 h-9 rounded-lg glass-pill flex items-center justify-center" aria-label="Walk Forward">
        <i data-lucide="chevron-up" class="w-4 h-4"></i>
      </button>
      <div class="flex items-center gap-1">
        <button data-move="left" type="button" class="dpad-btn w-9 h-9 rounded-lg glass-pill flex items-center justify-center" aria-label="Strafe Left">
          <i data-lucide="chevron-left" class="w-4 h-4"></i>
        </button>
        <button data-move="backward" type="button" class="dpad-btn w-9 h-9 rounded-lg glass-pill flex items-center justify-center" aria-label="Walk Backward">
          <i data-lucide="chevron-down" class="w-4 h-4"></i>
        </button>
        <button data-move="right" type="button" class="dpad-btn w-9 h-9 rounded-lg glass-pill flex items-center justify-center" aria-label="Strafe Right">
          <i data-lucide="chevron-right" class="w-4 h-4"></i>
        </button>
      </div>
    </div>

    <!-- Center: Edition Quick-Jump Dock -->
    <div class="theme-border-glow pointer-events-auto min-w-0 max-w-full rounded-full glass-panel overflow-hidden p-1 sm:p-1.5">
      <div class="overflow-x-auto dock-scroll rounded-full">
        <div id="edition-dock" class="flex items-center gap-1 sm:gap-1.5 w-max"></div>
      </div>
    </div>

    <!-- Right: Live Top-Down Gallery Radar -->
    <div class="theme-border-glow pointer-events-auto hidden sm:flex flex-col items-center p-2 rounded-2xl glass-panel shrink-0" title="Gallery Floorplan Radar">
      <canvas id="minimap-canvas" width="96" height="120" class="rounded-lg"></canvas>
      <span id="radar-coords" class="mt-1 text-[9px] font-mono-tech hud-accent tracking-wider">HALL · ENTRANCE</span>
    </div>
  </nav>

  <!-- =========================================================
       CONTROLS HELP POPOVER
       ========================================================= -->
  <div id="help-popover" class="theme-border-glow fixed top-14 sm:top-16 right-2.5 sm:right-4 z-30 w-72 max-w-[calc(100vw-1.5rem)] p-4 rounded-2xl glass-panel shadow-2xl hidden">
    <div class="flex items-center justify-between mb-3">
      <h3 class="text-xs font-mono-tech uppercase tracking-[0.18em] theme-gradient-text font-semibold">Gallery Controls</h3>
      <button id="btn-close-help" type="button" class="hud-muted hover:text-white p-1" aria-label="Close help"><i data-lucide="x" class="w-4 h-4"></i></button>
    </div>
    <ul class="space-y-2 text-xs hud-soft">
      <li class="flex justify-between"><span>Walk / Strafe</span><span class="font-mono-tech hud-accent">W A S D / D-Pad</span></li>
      <li class="flex justify-between"><span>Free Mouse Look</span><span class="font-mono-tech hud-accent-2">Click Scene</span></li>
      <li class="flex justify-between"><span>Release Cursor</span><span class="font-mono-tech hud-accent">Esc</span></li>
      <li class="flex justify-between"><span>Inspect Live Site</span><span class="font-mono-tech hud-accent-2">Click / E</span></li>
      <li class="flex justify-between"><span>Jump to Edition</span><span class="font-mono-tech text-white">Keys 1 – 6</span></li>
    </ul>
    <div class="mt-3 pt-3 border-t hud-divider flex items-center justify-between sm:hidden">
      <span class="text-xs hud-soft">Cinema Letterbox</span>
      <button id="btn-toggle-cinema-mobile" type="button" class="px-2.5 py-1 rounded-full glass-pill text-[11px] font-mono-tech hud-accent">On</button>
    </div>
    <p class="mt-3 pt-3 border-t hud-divider text-[11px] hud-muted leading-relaxed">
      Every monolith streams the real working website directly onto the architectural marble walls. Switch among 8 marble shades anytime via the top shade selector, or press <strong class="hud-accent font-medium">Esc</strong> to free your cursor.
    </p>
  </div>

  <!-- =========================================================
       PORTFOLIO INSPECTOR & LIVE INTERACTIVE WEBSITE MODAL
       ========================================================= -->
  <div id="inspector-modal" class="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-5 backdrop-blur-sm modal-closed" role="dialog" aria-modal="true" aria-labelledby="modal-title">
    <div id="inspector-card" class="relative w-full max-w-6xl max-h-[93vh] rounded-2xl sm:rounded-3xl shadow-[0_30px_100px_rgba(0,0,0,0.88)] flex flex-col overflow-hidden">
      <div id="modal-accent-bar"></div>
      <!-- Top Bar -->
      <div class="flex items-center justify-between gap-2 sm:gap-3 px-4 sm:px-5 py-3 sm:py-3.5 border-b hud-divider bg-black/30">
        <div class="flex items-center gap-2.5 sm:gap-3 min-w-0">
          <span id="modal-edition-num" class="px-2.5 py-1 rounded-full text-[11px] font-mono-tech uppercase tracking-widest hud-accent border hud-divider bg-white/5 shrink-0">ED. 01</span>
          <div class="min-w-0">
            <h2 id="modal-title" class="text-sm sm:text-lg font-semibold text-white truncate">The First Portfolio</h2>
            <p id="modal-subtitle" class="text-[11px] sm:text-xs hud-muted truncate">March 2026 · Original Neon Edition</p>
          </div>
        </div>

        <div class="flex items-center gap-1 sm:gap-1.5 shrink-0">
          <button id="btn-modal-prev" type="button" class="w-9 h-9 sm:w-8 sm:h-8 rounded-full bg-white/5 hover:bg-white/15 border hud-divider flex items-center justify-center text-white transition-colors" title="Previous Portfolio Edition" aria-label="Previous Portfolio Edition">
            <i data-lucide="chevron-left" class="w-4 h-4"></i>
          </button>
          <button id="btn-modal-next" type="button" class="w-9 h-9 sm:w-8 sm:h-8 rounded-full bg-white/5 hover:bg-white/15 border hud-divider flex items-center justify-center text-white transition-colors" title="Next Portfolio Edition" aria-label="Next Portfolio Edition">
            <i data-lucide="chevron-right" class="w-4 h-4"></i>
          </button>
          <!-- Localhost-only Customizer Trigger (strictly removed on all public deployments) -->
          <button id="btn-modal-edit-toggle" type="button" class="hidden ml-0.5 sm:ml-1 items-center justify-center gap-1.5 h-9 sm:h-8 px-2.5 sm:px-3 rounded-full bg-white/10 hover:bg-white/20 border hud-divider text-xs hud-accent transition-colors" aria-label="Customize Exhibit (Localhost Only)" title="Localhost Curation Mode">
            <i data-lucide="sliders-horizontal" class="w-3.5 h-3.5"></i>
            <span class="hidden sm:inline">Customize</span>
          </button>
          <button id="btn-modal-close" type="button" class="ml-0.5 sm:ml-1 w-9 h-9 sm:w-8 sm:h-8 rounded-full bg-white/10 hover:bg-rose-500/35 border hud-divider flex items-center justify-center text-white transition-colors" title="Back to Gallery (Esc)" aria-label="Close modal">
            <i data-lucide="x" class="w-4 h-4"></i>
          </button>
        </div>
      </div>

      <!-- Body -->
      <div class="flex-1 overflow-y-auto custom-scroll grid grid-cols-1 lg:grid-cols-12">
        <!-- Left: Live Interactive Embedded Website Viewport -->
        <div class="lg:col-span-8 p-3.5 sm:p-5 bg-black/40 border-b lg:border-b-0 lg:border-r hud-divider flex flex-col">
          <div class="rounded-2xl overflow-hidden border hud-divider shadow-2xl flex flex-col flex-1 min-h-[360px] sm:min-h-[440px]">
            <div class="modal-chrome-bar flex items-center justify-between gap-2 px-3.5 py-2 border-b hud-divider">
              <div class="flex items-center gap-1.5 shrink-0">
                <span class="w-2.5 h-2.5 rounded-full bg-rose-300/90"></span>
                <span class="w-2.5 h-2.5 rounded-full bg-amber-200/90"></span>
                <span class="w-2.5 h-2.5 rounded-full bg-emerald-300/90"></span>
              </div>
              <div id="mock-url-bar" class="px-3 py-0.5 rounded-md bg-black/45 text-[11px] font-mono-tech hud-soft truncate max-w-[52%]">
                areebazhar.dev/designs/original-neon/
              </div>
              <div class="flex items-center gap-1.5 shrink-0">
                <button id="btn-frame-scale" type="button" class="px-2 py-0.5 rounded bg-white/5 hover:bg-white/15 border hud-divider text-[10px] font-mono-tech hud-soft uppercase transition-colors" title="Toggle Desktop Fit vs Responsive 1:1">
                  Fit
                </button>
                <button id="btn-frame-reload" type="button" class="w-6 h-6 rounded bg-white/5 hover:bg-white/15 border hud-divider flex items-center justify-center hud-soft hover:text-white transition-colors" title="Reload Live Preview" aria-label="Reload Live Preview">
                  <i data-lucide="rotate-cw" class="w-3 h-3"></i>
                </button>
                <span class="hidden sm:inline-flex items-center gap-1 text-[10px] font-mono-tech text-emerald-300 uppercase">
                  <span class="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>Live
                </span>
              </div>
            </div>

            <!-- Dynamic Live Website Iframe Container -->
            <div id="live-preview-stage" class="flex-1 min-h-[340px] sm:min-h-[410px]"></div>
          </div>

          <!-- Quick-Jump Canonical Case Study Chips -->
          <div class="mt-3 flex flex-wrap items-center justify-between gap-2">
            <span class="text-[10px] font-mono-tech uppercase tracking-[0.18em] hud-muted">Featured Briefings</span>
            <div id="modal-case-chips" class="flex flex-wrap items-center gap-1.5"></div>
          </div>
        </div>

        <!-- Right: Curatorial Notes + Tech Stack + Localhost-Only Customizer -->
        <div class="lg:col-span-4 p-4 sm:p-6 flex flex-col justify-between gap-5">
          <!-- View Mode -->
          <div id="modal-info-view" class="space-y-5">
            <div>
              <span class="text-[10px] font-mono-tech uppercase tracking-[0.2em] theme-gradient-text font-semibold">Curatorial Note</span>
              <p id="modal-description" class="mt-2 text-sm hud-soft leading-relaxed"></p>
            </div>

            <div>
              <span class="text-[10px] font-mono-tech uppercase tracking-[0.2em] hud-muted">Design Language</span>
              <p id="modal-aesthetic" class="mt-1.5 text-xs hud-soft"></p>
            </div>

            <div>
              <span class="text-[10px] font-mono-tech uppercase tracking-[0.2em] hud-muted">Architecture &amp; Stack</span>
              <div id="modal-stack" class="mt-2 flex flex-wrap gap-1.5"></div>
            </div>

            <div>
              <span class="text-[10px] font-mono-tech uppercase tracking-[0.2em] hud-muted">Featured Works in Era</span>
              <ul id="modal-highlights" class="mt-2 space-y-1.5 text-xs hud-soft"></ul>
            </div>
          </div>

          <!-- Edit Mode (Localhost-Only Customizer — strictly inaccessible publicly) -->
          <form id="modal-edit-form" class="space-y-3.5 hidden" aria-hidden="true">
            <div class="flex items-center justify-between">
              <span class="text-[10px] font-mono-tech uppercase tracking-[0.2em] hud-accent">Customize Exhibit · Localhost</span>
              <button type="button" id="btn-reset-exhibit" class="text-[11px] hud-muted hover:text-white underline">Reset Default</button>
            </div>
            <div>
              <label class="block text-[11px] hud-muted mb-1" for="edit-title">Edition Title</label>
              <input id="edit-title" type="text" class="w-full px-3 py-2 rounded-xl bg-black/50 border hud-divider text-sm text-white focus:outline-none" />
            </div>
            <div class="grid grid-cols-2 gap-2.5">
              <div>
                <label class="block text-[11px] hud-muted mb-1" for="edit-year">Era / Year</label>
                <input id="edit-year" type="text" class="w-full px-3 py-2 rounded-xl bg-black/50 border hud-divider text-sm text-white focus:outline-none" />
              </div>
              <div>
                <label class="block text-[11px] hud-muted mb-1" for="edit-accent">Accent Hex</label>
                <input id="edit-accent" type="color" class="w-full h-[38px] p-1 rounded-xl bg-black/50 border hud-divider cursor-pointer" />
              </div>
            </div>
            <div>
              <label class="block text-[11px] hud-muted mb-1" for="edit-url">Live Portfolio URL or Path</label>
              <input id="edit-url" type="text" placeholder="./portfolio/ or https://..." class="w-full px-3 py-2 rounded-xl bg-black/50 border hud-divider text-xs font-mono-tech text-white focus:outline-none" />
            </div>
            <div>
              <label class="block text-[11px] hud-muted mb-1" for="edit-desc">Curatorial Note</label>
              <textarea id="edit-desc" rows="3" class="w-full px-3 py-2 rounded-xl bg-black/50 border hud-divider text-xs text-white focus:outline-none"></textarea>
            </div>
            <button type="submit" class="theme-cta w-full py-2.5 rounded-xl font-semibold text-xs uppercase tracking-wider transition-all">
              Save &amp; Update 3D Monolith
            </button>
          </form>

          <!-- Footer CTAs -->
          <div class="pt-4 border-t hud-divider flex flex-col gap-2">
            <a id="btn-launch-live" href="./portfolio/" class="theme-cta w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-semibold text-sm transition-all">
              <span id="label-launch-live">Open Live Edition</span>
              <i data-lucide="external-link" class="w-4 h-4"></i>
            </a>
            <button id="btn-modal-walk" type="button" class="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border hud-divider text-xs font-medium text-white transition-colors">
              <i data-lucide="footprints" class="w-3.5 h-3.5"></i>
              <span>Return to 3D Gallery</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- Toast Notification -->
  <div id="toast" role="status" aria-live="polite" class="theme-border-glow fixed top-14 sm:top-16 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-full glass-panel text-xs font-medium text-white opacity-0 pointer-events-none transition-all duration-300 max-w-[90vw] text-center"></div>

  <script>
    (function () {
      'use strict';
      var __galleryBooted = false;
      var __pendingAction = null;
      var __bootGallery = function () {
        if (__galleryBooted) return;
        __galleryBooted = true;
        var s = document.createElement('script');
        s.src = './vendor/three.r128.min.js';
        s.async = true;
        s.onload = function () {
          try { __initGallery3D(__pendingAction); } catch (err) { console.error(err); }
        };
        document.head.appendChild(s);
      };
      var __queueAction = function (act) {
        if (!__galleryBooted) { __pendingAction = act; __bootGallery(); }
      };
      var __btnEnter = document.getElementById('btn-enter-gallery');
      var __btnTour = document.getElementById('btn-start-tour');
      var __btnSplashTheme = document.getElementById('btn-splash-theme');
      if (__btnEnter) __btnEnter.addEventListener('click', function () { __queueAction('enter'); });
      if (__btnTour) __btnTour.addEventListener('click', function () { __queueAction('tour'); });
      if (__btnSplashTheme) __btnSplashTheme.addEventListener('click', function () { __queueAction('theme'); });
      ['pointerdown', 'keydown', 'touchstart'].forEach(function (ev) {
        window.addEventListener(ev, __bootGallery, { once: true, passive: true });
      });
      setTimeout(__bootGallery, 4200);

      function __initGallery3D(pendingAction) {

      // ============================================================
      // 0. ENVIRONMENT GUARDS (LOCALHOST-ONLY CUSTOMIZATION)
      // ============================================================
      const isLocalHost = (() => {
        const h = (window.location.hostname || '').toLowerCase();
        return (
          h === 'localhost' ||
          h === '127.0.0.1' ||
          h === '::1' ||
          h === '[::1]' ||
          h.endsWith('.localhost') ||
          window.location.protocol === 'file:'
        );
      })();

      const isCoarsePointer = Boolean(window.matchMedia && window.matchMedia('(pointer: coarse)').matches);

      // ============================================================
      // 0.5 PUBLIC MARBLE THEME REGISTRY (8 PAVILIONS · SHARED WITH /editions/)
      // ============================================================
      const THEME_STORAGE_KEY = 'portfolio_gallery_theme_v1';
      const DEFAULT_THEME_ID = 'rose-agate';

      const MARBLE_THEMES = {
        'rose-agate': {
          id: 'rose-agate',
          group: 'archive',
          name: 'Rose Agate',
          shortName: 'Rose Agate',
          pavilionLabel: 'Rose-Quartz & 24K Gold Pavilion',
          hallBadge: 'Rose Agate Hall',
          stoneTag: 'Rose Quartz & 24K Gold',
          metaColor: '#241319',
          titleSuffix: '3D Rose-Gold Marble Portfolio Gallery',
          description: 'Step inside a bookmatched rose-quartz agate and sculpted rose-gold silk pavilion laced with 24K gold veins, where every wall monolith streams a live working portfolio edition. Move your mouse to look freely, or click any canvas to explore interactively.',
          swatchCss: 'linear-gradient(125deg, #fff1f3 0%, #f5c1c9 30%, #d48996 52%, #f3c969 68%, #f8d8de 100%)',
          orbCss: 'linear-gradient(135deg, #ffe8ec 0%, #f3b8c0 45%, #f3c969 100%)',
          procedural: false,
          fogColor: 0xf6e3e6,
          fogDensity: 0.0085,
          exposure: 0.98,
          hemiSky: 0xfff7f6,
          hemiGround: 0xdcaeb7,
          hemiIntensity: 0.94,
          dirColor: 0xfff4e4,
          dirIntensity: 0.45,
          corridorLights: [0xffe8d2, 0xffdce3, 0xffe8d2, 0xffdce3, 0xffe8d2],
          corridorIntensity: 0.56,
          wallMat: { color: 0xffffff, emissive: 0xffe5a0, emissiveIntensity: 0.30, bumpScale: 0.013, roughness: 0.24, metalness: 0.08 },
          ceilingMat: { color: 0xffffff, emissive: 0xffe5a0, emissiveIntensity: 0.24, bumpScale: 0.010, roughness: 0.30, metalness: 0.06 },
          floorMat: { color: 0xffffff, emissive: 0xffd3bc, emissiveIntensity: 0.16, bumpScale: 0.015, roughness: 0.14, metalness: 0.18 },
          pedestalColMat: { color: 0xffffff, emissive: 0xffd8be, emissiveIntensity: 0.22, bumpScale: 0.015, roughness: 0.20, metalness: 0.16 },
          ribMat: { color: 0xf7e3e6, bumpScale: 0.008, roughness: 0.34, metalness: 0.08 },
          primaryTrim: { color: 0xf0c76e, roughness: 0.22, metalness: 0.70, emissive: 0x6e4a10, emissiveIntensity: 0.34 },
          secondaryTrim: { color: 0xe6a199, roughness: 0.24, metalness: 0.66, emissive: 0x5a2824, emissiveIntensity: 0.28 },
          baseTrimHex: 0xf0c76e,
          crownTrimHex: 0xf0c76e,
          trimUnlit: false,
          bayInlays: [0xf0c76e, 0xe6a199, 0xf0c76e, 0xe6a199, 0xf0c76e],
          bayInlayUnlit: false,
          skylights: [0xfff1dc, 0xfff1dc, 0xfff1dc, 0xfff1dc],
          skylightOpacity: 0.88,
          pedestalBaseHex: 0x2a141c,
          exhibitPlinthHex: 0x221017,
          exhibitFrameHex: 0x1d0e14,
          exhibitRimHex: 0xf3c969,
          exhibitLightHex: 0xffe0b2,
          exhibitPoolHex: 0xf3c969,
          useEditionRimAccent: false,
          wireColor: 0xf3c969,
          wireOpacity: 0.50,
          pedestalAccents: [0xf3c969, 0xf4a8b4, 0xf3c969],
          rays: [[0xffe4aa, 0xf8bcc6], [0xffd2da, 0xf3c969], [0xffe4aa, 0xe69aa6]],
          rayOpacity: 0.11,
          dichroic: { prism: 0.0, c0: [0.99, 0.93, 0.94], c1: [0.94, 0.72, 0.77], c2: [0.89, 0.59, 0.56], c3: [0.97, 0.80, 0.44], spec: [1.0, 0.95, 0.86] },
          stripStops: ['#f3c969', '#ffe8b5', '#e8a6ab', '#f3c969', '#ffe8b5'],
          stripOpacity: 0.88,
          particles: [0xf5cd72, 0xffe7aa, 0xf6b8c0, 0xe69891, 0xfff2f4],
          particleSize: 0.072,
          particleOpacity: 0.68,
          particleAdditive: false,
          plaque: { bg: '#1d0f15', b0: '#f3c969', b1: '#f6b8c0', b2: '#ffe6a7', num: '#f3c969', title: '#fff5f6', sub: '#e7c5cb', hint: '#f8d68b' },
          monument: { bg: '#1b0d13', aura1: 'rgba(246,184,192,0.24)', aura2: 'rgba(243,201,105,0.24)', b0: '#f3c969', b1: '#f6b8c0', b2: '#ffe6a7', kicker: 'PERMANENT ROSE-GOLD COLLECTION · KARACHI', kickerCol: '#f3c969', title: '#fff7f8', sub: '#eed0d5', link: '#f8d68b' },
          minimap: { fill: 'rgba(246,184,192,0.09)', stroke: 'rgba(243,201,105,0.38)', ped: 'rgba(243,201,105,0.72)', bench: 'rgba(246,184,192,0.45)', fov: 'rgba(243,201,105,0.30)', dot: '#f3c969' }
        },
        'prismatic': {
          id: 'prismatic',
          group: 'archive',
          name: 'Prismatic',
          shortName: 'Prismatic',
          pavilionLabel: 'Prismatic Fluid-Acrylic & Dichroic Pavilion',
          hallBadge: 'Prism Hall',
          stoneTag: 'Fluid-Acrylic & Dichroic',
          metaColor: '#0d0c18',
          titleSuffix: '3D Prismatic Fluid-Marble Portfolio Gallery',
          description: 'Walk through a saturated cosmic-indigo fluid-acrylic marble hall alive with thin-film dichroic sculptures, chromatic skylight cones, and neon architectural bays streaming every live portfolio edition.',
          swatchCss: 'linear-gradient(125deg, #130b2e 0%, #00e5ff 28%, #a855f7 52%, #ff2e93 76%, #ffd166 100%)',
          orbCss: 'conic-gradient(from 45deg, #00f5ff, #a855f7, #ff2e93, #ffd166, #00f5a0, #00f5ff)',
          procedural: true,
          wallStyle: 'prismatic',
          floorStyle: 'terrazzo-prism',
          columnUsesWall: true,
          floorRepeat: [4, 12],
          fogColor: 0x130a28,
          fogDensity: 0.012,
          exposure: 1.12,
          hemiSky: 0xd8e8ff,
          hemiGround: 0x381252,
          hemiIntensity: 1.05,
          dirColor: 0xfff5fb,
          dirIntensity: 0.55,
          corridorLights: [0x00f5a0, 0x00e5ff, 0xff2e93, 0xa855f7, 0xffb703],
          corridorIntensity: 1.22,
          wallMat: { color: 0xffffff, emissive: 0xffffff, emissiveIntensity: 0.34, bumpScale: 0.020, roughness: 0.22, metalness: 0.14 },
          ceilingMat: { color: 0xffffff, emissive: 0xffffff, emissiveIntensity: 0.28, bumpScale: 0.014, roughness: 0.26, metalness: 0.12 },
          floorMat: { color: 0xffffff, emissive: 0xffffff, emissiveIntensity: 0.16, bumpScale: 0.012, roughness: 0.16, metalness: 0.52 },
          pedestalColMat: { color: 0xffffff, emissive: 0xffffff, emissiveIntensity: 0.32, bumpScale: 0.016, roughness: 0.22, metalness: 0.14 },
          ribMat: { color: 0x160f2b, bumpScale: 0.008, roughness: 0.32, metalness: 0.45 },
          primaryTrim: { color: 0xf0c259, roughness: 0.24, metalness: 0.72, emissive: 0x4a3108, emissiveIntensity: 0.28 },
          secondaryTrim: { color: 0xc084fc, roughness: 0.24, metalness: 0.60, emissive: 0x4c1d95, emissiveIntensity: 0.35 },
          baseTrimHex: 0x00f5ff,
          crownTrimHex: 0xff2e93,
          trimUnlit: true,
          bayInlays: [0x00f5a0, 0x00e5ff, 0xff2e93, 0xa855f7, 0xffb703],
          bayInlayUnlit: true,
          skylights: [0x00f5a0, 0x00e5ff, 0xff2e93, 0xc084fc],
          skylightOpacity: 0.92,
          pedestalBaseHex: 0x161428,
          exhibitPlinthHex: 0x141028,
          exhibitFrameHex: 0x100d20,
          exhibitRimHex: 0x00f5ff,
          exhibitLightHex: 0xd8ecff,
          exhibitPoolHex: 0xa855f7,
          useEditionRimAccent: true,
          wireColor: 0x00f5ff,
          wireOpacity: 0.56,
          pedestalAccents: [0x00e5ff, 0xff2e93, 0xa855f7],
          rays: [[0x00f5ff, 0x00f5a0], [0xff2e93, 0xffb703], [0xa855f7, 0x00e5ff]],
          rayOpacity: 0.20,
          dichroic: { prism: 1.0, c0: [0.0, 0.96, 1.0], c1: [0.66, 0.33, 0.97], c2: [1.0, 0.18, 0.58], c3: [1.0, 0.82, 0.40], spec: [1.0, 0.98, 1.0] },
          stripStops: ['#f59e0b', '#ec4899', '#a855f7', '#38bdf8', '#34d399'],
          stripOpacity: 0.86,
          particles: [0x00f5ff, 0xff2e93, 0xa855f7, 0x00f5a0, 0xffd166, 0xff6b35],
          particleSize: 0.082,
          particleOpacity: 0.78,
          particleAdditive: true,
          plaque: { bg: '#100e1c', b0: '#00f5ff', b1: '#e879f9', b2: '#ffd166', num: '#00f5ff', title: '#f8fafc', sub: '#cbd5e1', hint: '#67e8f9' },
          monument: { bg: '#0c0a18', aura1: 'rgba(56,189,248,0.28)', aura2: 'rgba(236,72,153,0.28)', b0: '#34d399', b1: '#c084fc', b2: '#facc15', kicker: 'PERMANENT PRISM COLLECTION · KARACHI', kickerCol: '#67e8f9', title: '#ffffff', sub: '#e2e8f0', link: '#f9a8d4' },
          minimap: { fill: 'rgba(168,85,247,0.12)', stroke: 'rgba(0,245,255,0.45)', ped: 'rgba(255,46,147,0.78)', bench: 'rgba(0,245,255,0.48)', fov: 'rgba(0,245,255,0.28)', dot: '#00f5ff' }
        },
        'white-calacatta': {
          id: 'white-calacatta',
          group: 'archive',
          name: 'White Calacatta',
          shortName: 'Calacatta',
          pavilionLabel: 'Luminous Calacatta & Carrara Pavilion',
          hallBadge: 'Calacatta Hall',
          stoneTag: 'White Carrara & Brass',
          metaColor: '#0d0f15',
          titleSuffix: '3D White Calacatta Marble Portfolio Gallery',
          description: 'Explore a sunlit Italian Calacatta & Carrara white marble hall accented with brushed architectural brass inlays and dark mineral terrazzo flooring, framing six live interactive web monoliths.',
          swatchCss: 'linear-gradient(125deg, #faf9f5 0%, #edeae3 42%, #b5bac4 56%, #f4f1ea 70%, #e0ba70 100%)',
          orbCss: 'linear-gradient(135deg, #ffffff 0%, #eae6dd 52%, #dfb96c 100%)',
          procedural: true,
          wallStyle: 'calacatta',
          floorStyle: 'terrazzo-dark',
          columnUsesWall: true,
          floorRepeat: [4, 12],
          fogColor: 0xefece5,
          fogDensity: 0.0085,
          exposure: 1.00,
          hemiSky: 0xffffff,
          hemiGround: 0xe0d8cb,
          hemiIntensity: 0.96,
          dirColor: 0xfffaf0,
          dirIntensity: 0.48,
          corridorLights: [0xfff4e0, 0xf6f8ff, 0xfff4e0, 0xf6f8ff, 0xfff4e0],
          corridorIntensity: 0.56,
          wallMat: { color: 0xffffff, emissive: 0xffe4aa, emissiveIntensity: 0.14, bumpScale: 0.015, roughness: 0.26, metalness: 0.05 },
          ceilingMat: { color: 0xffffff, emissive: 0xffe4aa, emissiveIntensity: 0.08, bumpScale: 0.011, roughness: 0.34, metalness: 0.04 },
          floorMat: { color: 0xffffff, emissive: 0xd4b068, emissiveIntensity: 0.06, bumpScale: 0.010, roughness: 0.20, metalness: 0.45 },
          pedestalColMat: { color: 0xf4f1ea, emissive: 0xffe4aa, emissiveIntensity: 0.10, bumpScale: 0.010, roughness: 0.25, metalness: 0.06 },
          ribMat: { color: 0xebe7df, bumpScale: 0.008, roughness: 0.40, metalness: 0.06 },
          primaryTrim: { color: 0xe2bc72, roughness: 0.28, metalness: 0.66, emissive: 0x3a280a, emissiveIntensity: 0.22 },
          secondaryTrim: { color: 0xd4ab5c, roughness: 0.30, metalness: 0.62, emissive: 0x2e2008, emissiveIntensity: 0.18 },
          baseTrimHex: 0xe2bc72,
          crownTrimHex: 0xe2bc72,
          trimUnlit: false,
          bayInlays: [0xe2bc72, 0xe2bc72, 0xe2bc72, 0xe2bc72, 0xe2bc72],
          bayInlayUnlit: false,
          skylights: [0xfff6e5, 0xfff6e5, 0xfff6e5, 0xfff6e5],
          skylightOpacity: 0.78,
          pedestalBaseHex: 0x161922,
          exhibitPlinthHex: 0x161922,
          exhibitFrameHex: 0x12151e,
          exhibitRimHex: 0xe2bc72,
          exhibitLightHex: 0xfff2d6,
          exhibitPoolHex: 0xe2bc72,
          useEditionRimAccent: false,
          wireColor: 0xd4a348,
          wireOpacity: 0.48,
          pedestalAccents: [0xd4a348, 0x38bdf8, 0xf59e0b],
          rays: [[0xfff0cc, 0xf2e2c2], [0xfff4d8, 0xe8d4ab], [0xfff0cc, 0xf2e2c2]],
          rayOpacity: 0.065,
          dichroic: { prism: 0.0, c0: [0.97, 0.94, 0.87], c1: [0.92, 0.80, 0.54], c2: [0.80, 0.65, 0.34], c3: [0.98, 0.92, 0.74], spec: [1.0, 0.98, 0.92] },
          stripStops: ['#d4a348', '#f0c97d', '#e6c17a', '#f0c97d', '#d4a348'],
          stripOpacity: 0.72,
          particles: [0xd9ae5f, 0xeac980, 0xc79a44, 0xfff0cc],
          particleSize: 0.060,
          particleOpacity: 0.56,
          particleAdditive: false,
          plaque: { bg: '#12151e', b0: '#dab266', b1: '#f0c97d', b2: '#b89042', num: '#f0c97d', title: '#f8fafc', sub: '#cbd5e1', hint: '#f0c97d' },
          monument: { bg: '#0d1017', aura1: 'rgba(240,201,125,0.22)', aura2: 'rgba(255,250,240,0.10)', b0: '#dab266', b1: '#f5dfa6', b2: '#c49b4e', kicker: 'PERMANENT CALACATTA COLLECTION · KARACHI', kickerCol: '#f0c97d', title: '#ffffff', sub: '#cbd5e1', link: '#f0c97d' },
          minimap: { fill: 'rgba(255,255,255,0.08)', stroke: 'rgba(226,188,114,0.42)', ped: 'rgba(226,188,114,0.76)', bench: 'rgba(235,231,223,0.48)', fov: 'rgba(226,188,114,0.30)', dot: '#f0c97d' }
        },
        'obsidian-noir': {
          id: 'obsidian-noir',
          group: 'archive',
          name: 'Obsidian Noir',
          shortName: 'Obsidian',
          pavilionLabel: 'Original Obsidian & Champagne Pavilion',
          hallBadge: 'Obsidian Hall',
          stoneTag: 'Dark Basalt & Champagne',
          metaColor: '#07090f',
          titleSuffix: '3D Obsidian Noir Architectural Portfolio Gallery',
          description: 'Return to the original dark obsidian and brushed champagne-gold architectural museum — moody slate monoliths, warm museum spotlights, and quiet nocturnal atmosphere framing every live edition.',
          swatchCss: 'linear-gradient(125deg, #0b0d14 0%, #161b28 45%, #232a3d 68%, #d4af6a 100%)',
          orbCss: 'linear-gradient(135deg, #1b2232 0%, #0d1018 52%, #d8b268 100%)',
          procedural: true,
          wallStyle: 'obsidian',
          floorStyle: 'obsidian-tile',
          columnUsesWall: true,
          floorRepeat: [4, 12],
          fogColor: 0x07090f,
          fogDensity: 0.020,
          exposure: 1.15,
          hemiSky: 0x9fb8ff,
          hemiGround: 0x261d14,
          hemiIntensity: 0.85,
          dirColor: 0xfff1d6,
          dirIntensity: 0.55,
          corridorLights: [0xffd79a, 0x8db9ff, 0xffd79a, 0x8db9ff, 0xffd79a],
          corridorIntensity: 1.25,
          wallMat: { color: 0xffffff, emissive: 0x2b3652, emissiveIntensity: 0.08, bumpScale: 0.012, roughness: 0.72, metalness: 0.16 },
          ceilingMat: { color: 0xffffff, emissive: 0x1a2236, emissiveIntensity: 0.06, bumpScale: 0.008, roughness: 0.78, metalness: 0.12 },
          floorMat: { color: 0xffffff, emissive: 0x222838, emissiveIntensity: 0.04, bumpScale: 0.009, roughness: 0.22, metalness: 0.45 },
          pedestalColMat: { color: 0xcfd6e6, emissive: 0x141a28, emissiveIntensity: 0.08, bumpScale: 0.010, roughness: 0.48, metalness: 0.35 },
          ribMat: { color: 0x1b202c, bumpScale: 0.008, roughness: 0.62, metalness: 0.28 },
          primaryTrim: { color: 0xd4af6a, roughness: 0.28, metalness: 0.85, emissive: 0x4a3410, emissiveIntensity: 0.26 },
          secondaryTrim: { color: 0x8db9ff, roughness: 0.32, metalness: 0.68, emissive: 0x1d345c, emissiveIntensity: 0.24 },
          baseTrimHex: 0xd4af6a,
          crownTrimHex: 0xd4af6a,
          trimUnlit: false,
          bayInlays: [0xd4af6a, 0x8db9ff, 0xd4af6a, 0x8db9ff, 0xd4af6a],
          bayInlayUnlit: false,
          skylights: [0xffe8c2, 0xd4e4ff, 0xffe8c2, 0xd4e4ff],
          skylightOpacity: 0.48,
          pedestalBaseHex: 0x0e1119,
          exhibitPlinthHex: 0x0e1119,
          exhibitFrameHex: 0x111520,
          exhibitRimHex: 0xf0c97d,
          exhibitLightHex: 0xffdfaa,
          exhibitPoolHex: 0xf0c97d,
          useEditionRimAccent: false,
          wireColor: 0xf7dca3,
          wireOpacity: 0.42,
          pedestalAccents: [0xf0c97d, 0x7dd3fc, 0xfbbf24],
          rays: [[0xffdfaa, 0x8db9ff], [0xd8e8ff, 0xf0c97d], [0xffdfaa, 0x8db9ff]],
          rayOpacity: 0.075,
          dichroic: { prism: 0.0, c0: [0.92, 0.78, 0.48], c1: [0.64, 0.50, 0.26], c2: [0.38, 0.48, 0.66], c3: [0.96, 0.86, 0.64], spec: [1.0, 0.94, 0.80] },
          stripStops: ['#d4af6a', '#f0c97d', '#c2994c', '#f0c97d', '#d4af6a'],
          stripOpacity: 0.60,
          particles: [0xf7dca3, 0xd4af6a, 0x9fb8ff, 0xffffff],
          particleSize: 0.068,
          particleOpacity: 0.62,
          particleAdditive: true,
          plaque: { bg: '#101218', b0: '#f0c97d', b1: '#b89146', b2: '#8db9ff', num: '#f0c97d', title: '#f8fafc', sub: '#94a3b8', hint: '#f0c97d' },
          monument: { bg: '#090b10', aura1: 'rgba(240,201,125,0.18)', aura2: 'rgba(141,185,255,0.14)', b0: '#d4af6a', b1: '#f0c97d', b2: '#8db9ff', kicker: 'PERMANENT OBSIDIAN COLLECTION · KARACHI', kickerCol: '#f0c97d', title: '#ffffff', sub: '#94a3b8', link: '#f0c97d' },
          minimap: { fill: 'rgba(141,185,255,0.08)', stroke: 'rgba(240,201,125,0.38)', ped: 'rgba(240,201,125,0.74)', bench: 'rgba(148,163,184,0.45)', fov: 'rgba(240,201,125,0.28)', dot: '#f0c97d' }
        },
        'emerald-malachite': {
          id: 'emerald-malachite',
          group: 'atelier',
          name: 'Emerald Malachite',
          shortName: 'Malachite',
          pavilionLabel: 'Emerald Malachite & Antique Brass Pavilion',
          hallBadge: 'Malachite Hall',
          stoneTag: 'Verde Alpi & Brass',
          metaColor: '#051611',
          titleSuffix: '3D Emerald Malachite Marble Portfolio Gallery',
          description: 'Step into a rich banded Verde Alpi and Congolese malachite pavilion veined with molten antique brass, dark jade stone floors, and warm gilded skylights illuminating six live web exhibits.',
          swatchCss: 'linear-gradient(125deg, #041d15 0%, #0d4f38 28%, #27996e 52%, #0a3426 68%, #e8be60 100%)',
          orbCss: 'linear-gradient(135deg, #0b4a35 0%, #249e70 48%, #ecc264 100%)',
          procedural: true,
          wallStyle: 'malachite',
          floorStyle: 'jade-veined',
          columnUsesWall: false,
          floorRepeat: [2, 5],
          fogColor: 0x061913,
          fogDensity: 0.011,
          exposure: 1.08,
          hemiSky: 0xd6ffe8,
          hemiGround: 0x0b291e,
          hemiIntensity: 0.98,
          dirColor: 0xfff2d2,
          dirIntensity: 0.54,
          corridorLights: [0xffe3a8, 0x46e0a2, 0xffe3a8, 0x46e0a2, 0xffe3a8],
          corridorIntensity: 0.92,
          wallMat: { color: 0xffffff, emissive: 0xf4cc6e, emissiveIntensity: 0.42, bumpScale: 0.018, roughness: 0.20, metalness: 0.14 },
          ceilingMat: { color: 0xffffff, emissive: 0xe6bc5c, emissiveIntensity: 0.28, bumpScale: 0.013, roughness: 0.26, metalness: 0.10 },
          floorMat: { color: 0xffffff, emissive: 0xe4b858, emissiveIntensity: 0.24, bumpScale: 0.014, roughness: 0.14, metalness: 0.26 },
          pedestalColMat: { color: 0xffffff, emissive: 0xeac264, emissiveIntensity: 0.28, bumpScale: 0.015, roughness: 0.18, metalness: 0.20 },
          ribMat: { color: 0x0c281f, bumpScale: 0.010, roughness: 0.30, metalness: 0.22 },
          primaryTrim: { color: 0xe2ba5c, roughness: 0.22, metalness: 0.78, emissive: 0x5c400c, emissiveIntensity: 0.34 },
          secondaryTrim: { color: 0x38a87a, roughness: 0.26, metalness: 0.58, emissive: 0x0e4a32, emissiveIntensity: 0.30 },
          baseTrimHex: 0xe2ba5c,
          crownTrimHex: 0xe2ba5c,
          trimUnlit: false,
          bayInlays: [0xe2ba5c, 0x38a87a, 0xe2ba5c, 0x38a87a, 0xe2ba5c],
          bayInlayUnlit: false,
          skylights: [0xfff0c8, 0xb8ffe0, 0xfff0c8, 0xb8ffe0],
          skylightOpacity: 0.86,
          pedestalBaseHex: 0x071a14,
          exhibitPlinthHex: 0x071a14,
          exhibitFrameHex: 0x0a2119,
          exhibitRimHex: 0xe8be60,
          exhibitLightHex: 0xffe4aa,
          exhibitPoolHex: 0x52e0a5,
          useEditionRimAccent: false,
          wireColor: 0xe8be60,
          wireOpacity: 0.54,
          pedestalAccents: [0xe8be60, 0x52e0a5, 0xe8be60],
          rays: [[0xffe19c, 0x3ad697], [0x5ae8ae, 0xe8be62], [0xffe19c, 0x2ab882]],
          rayOpacity: 0.13,
          dichroic: { prism: 0.0, c0: [0.16, 0.72, 0.50], c1: [0.06, 0.36, 0.26], c2: [0.92, 0.76, 0.38], c3: [0.68, 0.96, 0.80], spec: [1.0, 0.96, 0.82] },
          stripStops: ['#d8ae4e', '#ffe69c', '#4ad89d', '#d8ae4e', '#ffe69c'],
          stripOpacity: 0.86,
          particles: [0xf2ca6d, 0x62f2b5, 0xffe9aa, 0x2ec98a, 0xffffff],
          particleSize: 0.074,
          particleOpacity: 0.72,
          particleAdditive: true,
          plaque: { bg: '#071b14', b0: '#e8be60', b1: '#52e0a5', b2: '#fff0bd', num: '#ecc264', title: '#f2fff9', sub: '#a8dec4', hint: '#52e0a5' },
          monument: { bg: '#061611', aura1: 'rgba(82,224,165,0.24)', aura2: 'rgba(236,194,100,0.24)', b0: '#ecc264', b1: '#52e0a5', b2: '#ffe9a8', kicker: 'PERMANENT MALACHITE COLLECTION · KARACHI', kickerCol: '#ecc264', title: '#f5fffb', sub: '#b8e8d2', link: '#5ee0a8' },
          minimap: { fill: 'rgba(82,224,165,0.10)', stroke: 'rgba(236,194,100,0.44)', ped: 'rgba(236,194,100,0.80)', bench: 'rgba(82,224,165,0.50)', fov: 'rgba(236,194,100,0.30)', dot: '#ecc264' }
        },
        'sapphire-lapis': {
          id: 'sapphire-lapis',
          group: 'atelier',
          name: 'Sapphire Lapis',
          shortName: 'Sapphire',
          pavilionLabel: 'Royal Sapphire Lapis & Silver Pavilion',
          hallBadge: 'Sapphire Hall',
          stoneTag: 'Ultramarine & Silver',
          metaColor: '#071128',
          titleSuffix: '3D Royal Sapphire Lapis Marble Portfolio Gallery',
          description: 'Walk inside a royal ultramarine lapis lazuli marble hall streaked with pearlescent calcite and brushed sterling silver veins, bathed in cool moonlight shafts and crystal-blue reflections.',
          swatchCss: 'linear-gradient(125deg, #071333 0%, #133580 34%, #2c65d1 58%, #e4f0ff 74%, #102963 100%)',
          orbCss: 'linear-gradient(135deg, #0d2666 0%, #2b64cf 50%, #e4f0ff 100%)',
          procedural: true,
          wallStyle: 'lapis',
          floorStyle: 'sapphire-veined',
          columnUsesWall: false,
          floorRepeat: [2, 5],
          fogColor: 0x09142e,
          fogDensity: 0.011,
          exposure: 1.08,
          hemiSky: 0xe2f0ff,
          hemiGround: 0x10224f,
          hemiIntensity: 1.02,
          dirColor: 0xf0f6ff,
          dirIntensity: 0.55,
          corridorLights: [0xdceeff, 0x5da4ff, 0xdceeff, 0x5da4ff, 0xdceeff],
          corridorIntensity: 0.96,
          wallMat: { color: 0xffffff, emissive: 0xd8ecff, emissiveIntensity: 0.36, bumpScale: 0.017, roughness: 0.20, metalness: 0.16 },
          ceilingMat: { color: 0xffffff, emissive: 0xc8e2ff, emissiveIntensity: 0.26, bumpScale: 0.012, roughness: 0.26, metalness: 0.12 },
          floorMat: { color: 0xffffff, emissive: 0xc2dfff, emissiveIntensity: 0.22, bumpScale: 0.014, roughness: 0.14, metalness: 0.30 },
          pedestalColMat: { color: 0xffffff, emissive: 0xd2e8ff, emissiveIntensity: 0.26, bumpScale: 0.014, roughness: 0.18, metalness: 0.24 },
          ribMat: { color: 0x0d1b3d, bumpScale: 0.010, roughness: 0.28, metalness: 0.28 },
          primaryTrim: { color: 0xd8e4f5, roughness: 0.18, metalness: 0.86, emissive: 0x2c4a7a, emissiveIntensity: 0.34 },
          secondaryTrim: { color: 0x6ab0ff, roughness: 0.24, metalness: 0.68, emissive: 0x163b7a, emissiveIntensity: 0.34 },
          baseTrimHex: 0xd8e4f5,
          crownTrimHex: 0xd8e4f5,
          trimUnlit: false,
          bayInlays: [0xd8e4f5, 0x6ab0ff, 0xd8e4f5, 0x6ab0ff, 0xd8e4f5],
          bayInlayUnlit: false,
          skylights: [0xeaf4ff, 0x9ecaff, 0xeaf4ff, 0x9ecaff],
          skylightOpacity: 0.88,
          pedestalBaseHex: 0x091229,
          exhibitPlinthHex: 0x091229,
          exhibitFrameHex: 0x0c1733,
          exhibitRimHex: 0x9bcaff,
          exhibitLightHex: 0xd8ecff,
          exhibitPoolHex: 0x6eb3ff,
          useEditionRimAccent: false,
          wireColor: 0xd8e8ff,
          wireOpacity: 0.56,
          pedestalAccents: [0xd8ecff, 0x6eb3ff, 0xd8ecff],
          rays: [[0xd8ecff, 0x5ca4ff], [0x8ec5ff, 0xeaf4ff], [0xcce4ff, 0x4f8eff]],
          rayOpacity: 0.14,
          dichroic: { prism: 0.0, c0: [0.88, 0.94, 1.0], c1: [0.42, 0.68, 0.98], c2: [0.14, 0.30, 0.72], c3: [0.76, 0.86, 0.98], spec: [0.96, 0.98, 1.0] },
          stripStops: ['#d8e6f8', '#ffffff', '#6eb3ff', '#d8e6f8', '#ffffff'],
          stripOpacity: 0.86,
          particles: [0xe4f1ff, 0x7cb8ff, 0xffffff, 0x9ecbff, 0xc2d8f8],
          particleSize: 0.074,
          particleOpacity: 0.74,
          particleAdditive: true,
          plaque: { bg: '#08132c', b0: '#d8e8ff', b1: '#6eb3ff', b2: '#ffffff', num: '#9bcaff', title: '#f5f9ff', sub: '#b4cef0', hint: '#dceaff' },
          monument: { bg: '#071026', aura1: 'rgba(110,179,255,0.26)', aura2: 'rgba(224,240,255,0.20)', b0: '#d8e8ff', b1: '#6eb3ff', b2: '#ffffff', kicker: 'PERMANENT LAPIS COLLECTION · KARACHI', kickerCol: '#9bcaff', title: '#ffffff', sub: '#c4daf5', link: '#dceaff' },
          minimap: { fill: 'rgba(110,179,255,0.10)', stroke: 'rgba(216,232,255,0.44)', ped: 'rgba(220,234,255,0.82)', bench: 'rgba(110,179,255,0.52)', fov: 'rgba(146,194,255,0.32)', dot: '#dceaff' }
        },
        'nero-marquina': {
          id: 'nero-marquina',
          group: 'atelier',
          name: 'Nero Marquina',
          shortName: 'Marquina',
          pavilionLabel: 'Nero Marquina & Liquid Gold Pavilion',
          hallBadge: 'Marquina Hall',
          stoneTag: 'Jet Italian & 24K Gold',
          metaColor: '#060608',
          titleSuffix: '3D Nero Marquina & Liquid Gold Portfolio Gallery',
          description: 'Enter a dramatic Italian Nero Marquina jet-black marble pavilion slashed with jagged 24K liquid-gold lightning veins, mirror-polished dark gold-flecked stone floors, and warm molten gallery spotlights.',
          swatchCss: 'linear-gradient(125deg, #050507 0%, #14151a 40%, #f5cb62 52%, #0c0d11 66%, #fff0bd 100%)',
          orbCss: 'linear-gradient(135deg, #0b0b0e 0%, #1c1d22 50%, #f6cb61 100%)',
          procedural: true,
          wallStyle: 'marquina',
          floorStyle: 'nero-gold',
          columnUsesWall: false,
          floorRepeat: [2, 5],
          fogColor: 0x08080a,
          fogDensity: 0.013,
          exposure: 1.12,
          hemiSky: 0xfff3d8,
          hemiGround: 0x1a150c,
          hemiIntensity: 0.90,
          dirColor: 0xfff1cf,
          dirIntensity: 0.58,
          corridorLights: [0xffd98a, 0xfff2d9, 0xffd98a, 0xfff2d9, 0xffd98a],
          corridorIntensity: 1.05,
          wallMat: { color: 0xffffff, emissive: 0xffd56b, emissiveIntensity: 0.56, bumpScale: 0.018, roughness: 0.16, metalness: 0.22 },
          ceilingMat: { color: 0xffffff, emissive: 0xffcf5c, emissiveIntensity: 0.40, bumpScale: 0.013, roughness: 0.22, metalness: 0.16 },
          floorMat: { color: 0xffffff, emissive: 0xffd368, emissiveIntensity: 0.34, bumpScale: 0.013, roughness: 0.12, metalness: 0.34 },
          pedestalColMat: { color: 0xffffff, emissive: 0xffd46a, emissiveIntensity: 0.38, bumpScale: 0.015, roughness: 0.15, metalness: 0.28 },
          ribMat: { color: 0x111217, bumpScale: 0.010, roughness: 0.26, metalness: 0.32 },
          primaryTrim: { color: 0xf6cb61, roughness: 0.18, metalness: 0.86, emissive: 0x704e0c, emissiveIntensity: 0.40 },
          secondaryTrim: { color: 0xc89534, roughness: 0.24, metalness: 0.78, emissive: 0x4c3308, emissiveIntensity: 0.30 },
          baseTrimHex: 0xf6cb61,
          crownTrimHex: 0xf6cb61,
          trimUnlit: false,
          bayInlays: [0xf6cb61, 0xc89534, 0xf6cb61, 0xc89534, 0xf6cb61],
          bayInlayUnlit: false,
          skylights: [0xffefc2, 0xffe092, 0xffefc2, 0xffe092],
          skylightOpacity: 0.86,
          pedestalBaseHex: 0x070709,
          exhibitPlinthHex: 0x070709,
          exhibitFrameHex: 0x0b0b0f,
          exhibitRimHex: 0xf6cb61,
          exhibitLightHex: 0xffe3a0,
          exhibitPoolHex: 0xf6cb61,
          useEditionRimAccent: false,
          wireColor: 0xf6cb61,
          wireOpacity: 0.56,
          pedestalAccents: [0xf6cb61, 0xfff0be, 0xf6cb61],
          rays: [[0xffe396, 0xd69a2d], [0xfff0be, 0xe5b146], [0xffe08a, 0xc88d26]],
          rayOpacity: 0.13,
          dichroic: { prism: 0.0, c0: [0.99, 0.86, 0.46], c1: [0.78, 0.56, 0.18], c2: [0.14, 0.13, 0.15], c3: [1.0, 0.94, 0.72], spec: [1.0, 0.96, 0.82] },
          stripStops: ['#d4982a', '#ffebaa', '#f5cb62', '#ffebaa', '#d4982a'],
          stripOpacity: 0.90,
          particles: [0xffdc7d, 0xfff1be, 0xd8a038, 0xffffff],
          particleSize: 0.074,
          particleOpacity: 0.74,
          particleAdditive: true,
          plaque: { bg: '#09090c', b0: '#f6cb61', b1: '#fff1c2', b2: '#c48d24', num: '#f6cb61', title: '#faf8f2', sub: '#c9bfa8', hint: '#ffebaa' },
          monument: { bg: '#070709', aura1: 'rgba(246,203,97,0.24)', aura2: 'rgba(255,240,190,0.16)', b0: '#f6cb61', b1: '#fff2c2', b2: '#c89228', kicker: 'PERMANENT MARQUINA COLLECTION · KARACHI', kickerCol: '#f6cb61', title: '#fffdf7', sub: '#d8ceba', link: '#ffebaa' },
          minimap: { fill: 'rgba(246,203,97,0.08)', stroke: 'rgba(246,203,97,0.48)', ped: 'rgba(246,203,97,0.86)', bench: 'rgba(255,240,190,0.46)', fov: 'rgba(246,203,97,0.32)', dot: '#f6cb61' }
        },
        'amethyst-pearl': {
          id: 'amethyst-pearl',
          group: 'atelier',
          name: 'Amethyst Pearl',
          shortName: 'Amethyst',
          pavilionLabel: 'Amethyst Crystal & Pearl Pavilion',
          hallBadge: 'Amethyst Hall',
          stoneTag: 'Lavender Agate & Pearl',
          metaColor: '#170e21',
          titleSuffix: '3D Amethyst Crystal & Pearl Portfolio Gallery',
          description: 'Stroll through a luminous lavender-amethyst and mother-of-pearl agate pavilion woven with champagne-rose shimmer, orchid crystal reflections, and silk-veined stone floors.',
          swatchCss: 'linear-gradient(125deg, #fbf4ff 0%, #dfc4f5 32%, #9a68cc 56%, #f2c6a0 76%, #f5e6ff 100%)',
          orbCss: 'linear-gradient(135deg, #fbf4ff 0%, #b583de 52%, #f2c6a0 100%)',
          procedural: true,
          wallStyle: 'amethyst',
          floorStyle: 'amethyst-silk',
          columnUsesWall: false,
          floorRepeat: [2, 4],
          fogColor: 0xf0e4f6,
          fogDensity: 0.0085,
          exposure: 0.98,
          hemiSky: 0xfcf6ff,
          hemiGround: 0xc8aedc,
          hemiIntensity: 0.94,
          dirColor: 0xfff4f8,
          dirIntensity: 0.46,
          corridorLights: [0xffe8da, 0xebd2ff, 0xffe8da, 0xebd2ff, 0xffe8da],
          corridorIntensity: 0.58,
          wallMat: { color: 0xffffff, emissive: 0xffd9ba, emissiveIntensity: 0.28, bumpScale: 0.014, roughness: 0.23, metalness: 0.09 },
          ceilingMat: { color: 0xffffff, emissive: 0xf6d4c4, emissiveIntensity: 0.22, bumpScale: 0.011, roughness: 0.29, metalness: 0.07 },
          floorMat: { color: 0xffffff, emissive: 0xf8d2c6, emissiveIntensity: 0.18, bumpScale: 0.015, roughness: 0.14, metalness: 0.20 },
          pedestalColMat: { color: 0xffffff, emissive: 0xf6d0c8, emissiveIntensity: 0.22, bumpScale: 0.015, roughness: 0.20, metalness: 0.16 },
          ribMat: { color: 0xefe6f5, bumpScale: 0.008, roughness: 0.34, metalness: 0.09 },
          primaryTrim: { color: 0xeec0a0, roughness: 0.22, metalness: 0.70, emissive: 0x5c3824, emissiveIntensity: 0.30 },
          secondaryTrim: { color: 0xcfa2eb, roughness: 0.24, metalness: 0.62, emissive: 0x422266, emissiveIntensity: 0.28 },
          baseTrimHex: 0xeec0a0,
          crownTrimHex: 0xeec0a0,
          trimUnlit: false,
          bayInlays: [0xeec0a0, 0xcfa2eb, 0xeec0a0, 0xcfa2eb, 0xeec0a0],
          bayInlayUnlit: false,
          skylights: [0xf7ecff, 0xfff0e4, 0xf7ecff, 0xfff0e4],
          skylightOpacity: 0.88,
          pedestalBaseHex: 0x21122e,
          exhibitPlinthHex: 0x1e102b,
          exhibitFrameHex: 0x180d24,
          exhibitRimHex: 0xf2c6a0,
          exhibitLightHex: 0xf2dcff,
          exhibitPoolHex: 0xd8aef8,
          useEditionRimAccent: false,
          wireColor: 0xf2c6a0,
          wireOpacity: 0.52,
          pedestalAccents: [0xf2c6a0, 0xd8aef8, 0xf2c6a0],
          rays: [[0xf4dcff, 0xffe1c2], [0xffe2d6, 0xdcb4ff], [0xf2d8ff, 0xf5c2d4]],
          rayOpacity: 0.12,
          dichroic: { prism: 0.0, c0: [0.99, 0.95, 1.0], c1: [0.82, 0.66, 0.96], c2: [0.64, 0.42, 0.84], c3: [0.96, 0.78, 0.66], spec: [1.0, 0.96, 0.98] },
          stripStops: ['#f2c6a0', '#fff0e4', '#cfa2eb', '#f2c6a0', '#fff0e4'],
          stripOpacity: 0.88,
          particles: [0xf6e6ff, 0xffe0b8, 0xd8a6f5, 0xf8c6d8, 0xffffff],
          particleSize: 0.072,
          particleOpacity: 0.68,
          particleAdditive: false,
          plaque: { bg: '#1a0f26', b0: '#f4cda4', b1: '#d8aef8', b2: '#fff0e2', num: '#f4cda4', title: '#fcf7ff', sub: '#d8c2ec', hint: '#d8aef8' },
          monument: { bg: '#170d22', aura1: 'rgba(216,174,248,0.26)', aura2: 'rgba(244,205,164,0.24)', b0: '#f4cda4', b1: '#d8aef8', b2: '#ffefe0', kicker: 'PERMANENT AMETHYST COLLECTION · KARACHI', kickerCol: '#f4cda4', title: '#fdf9ff', sub: '#e0ccf2', link: '#f4cda4' },
          minimap: { fill: 'rgba(216,174,248,0.10)', stroke: 'rgba(244,205,164,0.42)', ped: 'rgba(244,205,164,0.78)', bench: 'rgba(216,174,248,0.50)', fov: 'rgba(216,174,248,0.30)', dot: '#f4cda4' }
        }
      };

      const THEME_ORDER = [
        'rose-agate',
        'prismatic',
        'white-calacatta',
        'obsidian-noir',
        'emerald-malachite',
        'sapphire-lapis',
        'nero-marquina',
        'amethyst-pearl'
      ];

      function resolveThemeId(candidate) {
        return candidate && Object.prototype.hasOwnProperty.call(MARBLE_THEMES, candidate)
          ? candidate
          : DEFAULT_THEME_ID;
      }

      function readInitialThemeId() {
        try {
          const qp = new URLSearchParams(window.location.search).get('theme');
          if (qp && Object.prototype.hasOwnProperty.call(MARBLE_THEMES, qp)) {
            return qp;
          }
        } catch (e) { /* ignore */ }
        try {
          const saved = localStorage.getItem(THEME_STORAGE_KEY);
          if (saved && Object.prototype.hasOwnProperty.call(MARBLE_THEMES, saved)) {
            return saved;
          }
        } catch (e) { /* ignore */ }
        return DEFAULT_THEME_ID;
      }

      function persistThemeId(themeId) {
        try {
          localStorage.setItem(THEME_STORAGE_KEY, themeId);
        } catch (e) { /* ignore */ }
      }

      const initialThemeId = readInitialThemeId();
      document.documentElement.dataset.theme = initialThemeId;

      // ============================================================
      // 1. REAL LIVE PORTFOLIO EDITIONS DATA (Grounded to AREEB-AZHAR/Portfolio)
      // ============================================================
      const DEFAULT_EDITIONS = [
        {
          id: 'ed-01',
          num: '01',
          year: 'Mar 2026',
          title: 'The First Portfolio',
          subtitle: 'Original Neon Engineering Edition · 16fbb13',
          aesthetic: 'Phosphor mint neon accents, custom technical cursor, interactive neural canvas.',
          description: 'The original neon-accented AI and software portfolio preserved directly from commit 16fbb13. Features a custom cursor, technical particle canvas, and early project stories.',
          accent: '#34d399',
          bgHex: '#07120e',
          url: './designs/original-neon/',
          previewUrl: './designs/original-neon/',
          stack: ['HTML5', 'CSS3', 'Vanilla JS', 'Canvas FX'],
          highlights: ['Preserved historical snapshot (16fbb13)', 'Custom cursor & neural background canvas', 'Canonical links into live project briefings'],
          featuredLinks: [
            { label: 'CHRONOS 3D', href: './projects/chronos/' },
            { label: 'RustBot', href: './projects/rustbot/' },
            { label: 'Degree Verification', href: './projects/degree-verification/' },
            { label: 'Bunetto', href: './projects/bunetto/' }
          ],
          themeKey: 'terminal',
          wing: 'left',
          zPos: 12
        },
        {
          id: 'ed-02',
          num: '02',
          year: 'Apr 2026',
          title: 'Glass, Code & Systems',
          subtitle: 'Version 2.0 Dark Glass Dashboard · 425829f',
          aesthetic: 'Deep obsidian-indigo void, translucent glass panels, floating code windows.',
          description: 'Version 2.0 preserved from commit 425829f: a dark glass-panel interface with floating syntax windows, ambient neural linework, and a compact engineering dashboard feel.',
          accent: '#38bdf8',
          bgHex: '#0b1022',
          url: './designs/glass-systems/',
          previewUrl: './designs/glass-systems/',
          stack: ['Glassmorphism', 'GSAP', 'Lenis', 'Responsive UI'],
          highlights: ['Preserved historical snapshot (425829f)', 'Floating code windows & glass elevation', 'Direct links to full technical case studies'],
          featuredLinks: [
            { label: 'CHRONOS 3D', href: './projects/chronos/' },
            { label: 'Tally Ledger', href: './projects/tally/' },
            { label: 'AI Game Agents', href: './projects/ai-game-agents/' }
          ],
          themeKey: 'glass',
          wing: 'right',
          zPos: 12
        },
        {
          id: 'ed-03',
          num: '03',
          year: 'Jul 2026',
          title: 'Ideas, Put Into Practice',
          subtitle: 'Warm Editorial Project Showcase · a9d3640',
          aesthetic: 'Warm archival ivory paper, vermilion & ink rules, structured editorial grid.',
          description: 'The warm, light project showcase preserved from commit a9d3640: an animated editorial introduction, featured work, capabilities, certificate view, and searchable project archive.',
          accent: '#e07a88',
          bgHex: '#f5f2eb',
          url: './designs/project-showcase/',
          previewUrl: './designs/project-showcase/',
          stack: ['Editorial Grid', 'Vite', 'Certificates', 'Searchable Archive'],
          highlights: ['Preserved historical snapshot (a9d3640)', 'Rust Internship certificate & project media', 'High-contrast print-inspired rhythm'],
          featuredLinks: [
            { label: 'CHRONOS 3D', href: './projects/chronos/' },
            { label: 'Degree Verification', href: './projects/degree-verification/' },
            { label: 'RustBot', href: './projects/rustbot/' },
            { label: 'Bunetto', href: './projects/bunetto/' }
          ],
          themeKey: 'swiss',
          wing: 'left',
          zPos: -2
        },
        {
          id: 'ed-04',
          num: '04',
          year: '2026',
          title: 'Project Archive Lab',
          subtitle: '19 Canonical Engineering Case Studies',
          aesthetic: 'Warm champagne gold accents, bold architectural cards, searchable technical index.',
          description: 'The complete canonical archive uniting 19 software engineering projects — led by CHRONOS (3D Cosmic Timeline), RustBot, GraviPop, Tally, Hyperledger Degree Verification, Bunetto, and Unity FYP.',
          accent: '#f3c969',
          bgHex: '#18181b',
          url: './projects/',
          previewUrl: './projects/?preview=1',
          stack: ['Next.js 16', 'Three.js', 'Rust', 'Hyperledger / Unity'],
          highlights: ['19 full project pages with architecture flows', 'CHRONOS — 30-epoch 3D cosmic hyperspace journey', 'Filterable by stack & capability pillar'],
          featuredLinks: [
            { label: 'CHRONOS 3D', href: './projects/chronos/' },
            { label: 'GraviPop Rust', href: './projects/gravipop/' },
            { label: 'Unity Minigame Suite', href: './projects/unity-minigame-suite/' },
            { label: 'Amazing Giant Flowers', href: './projects/amazing-giant-flowers/' }
          ],
          themeKey: 'brutalist',
          wing: 'right',
          zPos: -2
        },
        {
          id: 'ed-05',
          num: '05',
          year: 'Oct 2026',
          title: 'Sculpture in the Story',
          subtitle: 'Cinematic Metallic Monogram Edition · f81b386',
          aesthetic: 'Near-black obsidian canvas, champagne serif typography, metallic AA sculpture.',
          description: 'The first near-black editorial sculptural redesign preserved from commit f81b386: a spacious top-to-bottom portfolio built around a metallic AA sculpture and quiet editorial typography.',
          accent: '#e2a3ad',
          bgHex: '#09090b',
          url: './designs/cinematic-sculpture/',
          previewUrl: './designs/cinematic-sculpture/',
          stack: ['Three.js', 'Manrope', 'Static MPA', 'Editorial Motion'],
          highlights: ['Preserved historical snapshot (f81b386)', 'Procedural metallic AA sculpture identity', 'Spacious monochrome editorial storytelling'],
          featuredLinks: [
            { label: 'CHRONOS 3D', href: './projects/chronos/' },
            { label: 'GraviPop Rust', href: './projects/gravipop/' },
            { label: 'Tally Ledger', href: './projects/tally/' }
          ],
          themeKey: 'noir',
          wing: 'left',
          zPos: -16
        },
        {
          id: 'ed-06',
          num: '06',
          year: 'Nov 2026',
          title: 'A Living Ribbon',
          subtitle: 'Current Flagship · 14-Scene Filament · 28fb767',
          aesthetic: 'Warm architectural gold, obsidian reflections, transforming beveled Three.js ribbon.',
          description: 'The latest flagship cinematic portfolio: one continuous living filament and transforming sculptural ribbon carry all 14 scenes from the opening AA signature through 6 featured projects (including CHRONOS) and contact.',
          accent: '#f0b86e',
          bgHex: '#0c0a09',
          url: './portfolio/',
          previewUrl: './portfolio/?preview=1',
          stack: ['Three.js', 'Vite 8', 'Living Filament', 'View Transitions'],
          highlights: ['14-scene native-scroll horizontal story', 'Fixed-topology transforming metallic ribbon', 'First-visit animation consent & full briefings'],
          featuredLinks: [
            { label: 'CHRONOS 3D', href: './projects/chronos/' },
            { label: 'RustBot', href: './projects/rustbot/' },
            { label: 'Degree Verification', href: './projects/degree-verification/' }
          ],
          themeKey: 'spatial',
          wing: 'right',
          zPos: -16
        }
      ];

      const STORAGE_KEY = 'areeb_3d_portfolio_live_v2';

      function loadEditions() {
        if (isLocalHost) {
          try {
            const saved = localStorage.getItem(STORAGE_KEY);
            if (saved) {
              const parsed = JSON.parse(saved);
              if (Array.isArray(parsed) && parsed.length === DEFAULT_EDITIONS.length) {
                return parsed.map((item, i) => Object.assign({}, DEFAULT_EDITIONS[i], item));
              }
            }
          } catch (e) { /* sandbox storage fallback */ }
        }
        return DEFAULT_EDITIONS.map(e => Object.assign({}, e));
      }

      function saveEditions(list) {
        if (!isLocalHost) return;
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
        } catch (e) { /* ignore */ }
      }

      let editions = loadEditions();

      // Strictly remove Customizer controls on all public deployments
      (function configureCustomizerAccess() {
        const editBtn = document.getElementById('btn-modal-edit-toggle');
        const editForm = document.getElementById('modal-edit-form');
        if (isLocalHost) {
          if (editBtn) {
            editBtn.classList.remove('hidden');
            editBtn.classList.add('inline-flex');
          }
          if (editForm) editForm.removeAttribute('aria-hidden');
        } else {
          if (editBtn) editBtn.remove();
          if (editForm) editForm.remove();
        }
      })();

      // ============================================================
      // 2. APP STATE
      // ============================================================
      const state = {
        mode: 'splash', // 'splash' | 'explore' | 'modal'
        themeId: initialThemeId,
        themePickerOpen: false,
        autoTour: false,
        tourTime: 0,
        cinemaBars: true,
        audioEnabled: false,
        liveWalls: true,
        modalFitDesktop: true,
        hoveredId: null,
        nearestId: null,
        activeModalId: null,
        editMode: false,
        isTabHidden: false,
        isPointerLocked: false,
        pos: new THREE.Vector3(0, 1.75, 23.5),
        vel: new THREE.Vector3(),
        yaw: 0,
        pitch: 0.02,
        targetYaw: 0,
        targetPitch: 0.02,
        bobPhase: 0,
        glide: null,
        keys: {},
        touchMove: { forward: false, backward: false, left: false, right: false },
        isDragging: false,
        dragMoved: false,
        lastPointer: { x: 0, y: 0 }
      };

      // Reusable scratch vectors (hoisted outside animate loop to prevent per-frame GC allocations)
      const forwardVec = new THREE.Vector3();
      const rightVec = new THREE.Vector3();
      const wishDir = new THREE.Vector3();
      const centerNDC = new THREE.Vector2(0, 0);
      const scratchPos = new THREE.Vector3();
      const scratchCamSpace = new THREE.Vector3();

      // ============================================================
      // 3. WEB AUDIO API AMBIENT CINEMA SOUNDSCAPE
      // ============================================================
      let audioCtx = null;
      let masterGain = null;
      let droneOscs = [];

      function initAudio() {
        if (audioCtx) return;
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (!AudioContextClass) return;
        audioCtx = new AudioContextClass();
        masterGain = audioCtx.createGain();
        masterGain.gain.value = 0.0;
        masterGain.connect(audioCtx.destination);

        const freqs = [73.42, 110.0, 146.83, 220.0];
        const filter = audioCtx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.value = 380;
        filter.connect(masterGain);

        freqs.forEach((f, idx) => {
          const osc = audioCtx.createOscillator();
          const g = audioCtx.createGain();
          osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
          osc.frequency.value = f;
          osc.detune.value = (idx - 1.5) * 4;
          g.gain.value = 0.045 / (idx + 1);
          osc.connect(g);
          g.connect(filter);
          osc.start();
          droneOscs.push(osc);
        });
      }

      function setAudioEnabled(enabled) {
        state.audioEnabled = enabled;
        if (enabled) {
          initAudio();
          if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
          if (masterGain && audioCtx) {
            masterGain.gain.cancelScheduledValues(audioCtx.currentTime);
            masterGain.gain.linearRampToValueAtTime(0.32, audioCtx.currentTime + 0.8);
          }
        } else if (masterGain && audioCtx) {
          masterGain.gain.cancelScheduledValues(audioCtx.currentTime);
          masterGain.gain.linearRampToValueAtTime(0.0, audioCtx.currentTime + 0.5);
        }
        updateAudioUI();
      }

      function playChime(freq = 523.25) {
        if (!state.audioEnabled || !audioCtx) return;
        try {
          const now = audioCtx.currentTime;
          const osc = audioCtx.createOscillator();
          const g = audioCtx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, now);
          osc.frequency.exponentialRampToValueAtTime(freq * 1.02, now + 0.35);
          g.gain.setValueAtTime(0.001, now);
          g.gain.linearRampToValueAtTime(0.07, now + 0.02);
          g.gain.exponentialRampToValueAtTime(0.0008, now + 0.45);
          osc.connect(g);
          g.connect(audioCtx.destination);
          osc.start(now);
          osc.stop(now + 0.5);
        } catch (e) { /* ignore */ }
      }

      // ============================================================
      // 4. BOOKMATCHED ROSE-QUARTZ AGATE & ROSE-GOLD SILK MARBLE TEXTURES
      //    (Power-of-two MirroredRepeatWrapping + runtime gold-foil shimmer & bump extraction)
      // ============================================================
      function createRoseQuartzPlaceholder(variant = 'agate') {
        const size = 1024;
        const diffCanvas = document.createElement('canvas');
        diffCanvas.width = size;
        diffCanvas.height = size;
        const ctx = diffCanvas.getContext('2d');

        const grad = ctx.createLinearGradient(0, 0, size, size);
        if (variant === 'silk') {
          grad.addColorStop(0.0, '#f7d5d8');
          grad.addColorStop(0.32, '#e2a3ad');
          grad.addColorStop(0.62, '#b96d7c');
          grad.addColorStop(0.85, '#f2c8cb');
          grad.addColorStop(1.0, '#fae6e8');
        } else {
          grad.addColorStop(0.0, '#fff4f5');
          grad.addColorStop(0.35, '#f4c7ce');
          grad.addColorStop(0.68, '#dfa4ae');
          grad.addColorStop(1.0, '#fbe6ea');
        }
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, size, size);

        const bumpCanvas = document.createElement('canvas');
        bumpCanvas.width = size;
        bumpCanvas.height = size;
        const bCtx = bumpCanvas.getContext('2d');
        bCtx.fillStyle = '#808080';
        bCtx.fillRect(0, 0, size, size);

        const emissiveCanvas = document.createElement('canvas');
        emissiveCanvas.width = size;
        emissiveCanvas.height = size;
        const eCtx = emissiveCanvas.getContext('2d');
        eCtx.fillStyle = '#000000';
        eCtx.fillRect(0, 0, size, size);

        return { diffCanvas, bumpCanvas, emissiveCanvas };
      }

      const bookmatchSourceCache = Object.create(null);

      function getBookmatchedSource(imageUrl, variant) {
        const key = imageUrl + '|' + variant;
        if (bookmatchSourceCache[key]) return bookmatchSourceCache[key];

        const { diffCanvas, bumpCanvas, emissiveCanvas } = createRoseQuartzPlaceholder(variant);
        const listeners = [];
        const entry = { diffCanvas, bumpCanvas, emissiveCanvas, loaded: false, listeners };
        bookmatchSourceCache[key] = entry;

        const img = new Image();
        img.decoding = 'async';
        img.onload = () => {
          const isLow = (typeof QUALITY_TIER !== 'undefined' && QUALITY_TIER === 'low');
          const size = isLow ? 512 : 1024;
          if (diffCanvas.width !== size) { diffCanvas.width = size; diffCanvas.height = size; }
          const ctx = diffCanvas.getContext('2d');
          ctx.drawImage(img, 0, 0, size, size);
          entry.loaded = true;
          listeners.forEach((fn) => fn('diff'));

          if (isLow) return;
          // Defer bump & 24K gold-foil emissive extraction to a separate idle task at 256px (zero TBT spike)
          const runAux = () => {
            const auxSize = 256;
            const tmp = document.createElement('canvas');
            tmp.width = auxSize; tmp.height = auxSize;
            const tCtx = tmp.getContext('2d');
            tCtx.drawImage(diffCanvas, 0, 0, auxSize, auxSize);
            const srcData = tCtx.getImageData(0, 0, auxSize, auxSize).data;

            bumpCanvas.width = auxSize; bumpCanvas.height = auxSize;
            const bCtx = bumpCanvas.getContext('2d');
            const bImg = bCtx.createImageData(auxSize, auxSize);
            const bData = bImg.data;

            emissiveCanvas.width = auxSize; emissiveCanvas.height = auxSize;
            const eCtx = emissiveCanvas.getContext('2d');
            const eImg = eCtx.createImageData(auxSize, auxSize);
            const eData = eImg.data;

            const isSilk = variant === 'silk';
            for (let i = 0; i < srcData.length; i += 4) {
              const r = srcData[i], g = srcData[i + 1], b = srcData[i + 2];
              const lum = Math.min(255, Math.max(0, Math.round(r * 0.34 + g * 0.46 + b * 0.20)));
              bData[i] = lum; bData[i + 1] = lum; bData[i + 2] = lum; bData[i + 3] = 255;

              const warmDelta = r - b;
              const goldSignal = isSilk
                ? (r > 192 && g > 118 && warmDelta > 34 ? Math.min(1, (warmDelta - 34) / 72) : 0)
                : (r > 198 && g > 142 && b < 185 && warmDelta > 44 ? Math.min(1, (warmDelta - 44) / 88) : 0);

              if (goldSignal > 0.08) {
                eData[i] = Math.min(255, Math.round(255 * goldSignal));
                eData[i + 1] = Math.min(255, Math.round((isSilk ? 196 : 224) * goldSignal));
                eData[i + 2] = Math.min(255, Math.round((isSilk ? 156 : 122) * goldSignal));
              } else {
                eData[i] = 0; eData[i + 1] = 0; eData[i + 2] = 0;
              }
              eData[i + 3] = 255;
            }
            bCtx.putImageData(bImg, 0, 0);
            eCtx.putImageData(eImg, 0, 0);
            listeners.forEach((fn) => fn('aux'));
          };
          if (typeof requestIdleCallback === 'function') requestIdleCallback(runAux, { timeout: 1500 });
          else setTimeout(runAux, 120);
        };
        img.src = imageUrl;
        return entry;
      }

      function createBookmatchedMarbleSet(imageUrl, options = {}) {
        const variant = options.variant || 'agate';
        const src = getBookmatchedSource(imageUrl, variant);
        const aniso = (typeof QUALITY_TIER !== 'undefined') ? ({ low: 2, medium: 4, high: 8 }[QUALITY_TIER] || 8) : 8;

        const map = new THREE.CanvasTexture(src.diffCanvas);
        const bump = new THREE.CanvasTexture(src.bumpCanvas);
        const emissive = new THREE.CanvasTexture(src.emissiveCanvas);

        [map, bump, emissive].forEach((tex) => {
          tex.wrapS = THREE.MirroredRepeatWrapping;
          tex.wrapT = THREE.MirroredRepeatWrapping;
          tex.repeat.set(options.repeatX || 2, options.repeatY || 2);
          if (options.offsetX) tex.offset.x = options.offsetX;
          if (options.offsetY) tex.offset.y = options.offsetY;
          tex.anisotropy = aniso;
        });

        src.listeners.push((phase) => {
          if (phase === 'diff') { map.needsUpdate = true; }
          else { bump.needsUpdate = true; emissive.needsUpdate = true; }
        });

        return { map, bump, emissive };
      }

      // ============================================================
      // 4.5 DOMAIN-WARPED 1024x1024 POT PROCEDURAL MARBLE ENGINE & CACHE
      //     (Zero GPU leaks: cached per themeId, MirroredRepeatWrapping on all surfaces)
      // ============================================================
      const themeTextureCache = Object.create(null);

      function makePrng(seed) {
        let s = (seed >>> 0) || 1;
        return function rand() {
          s = (s * 1664525 + 1013904223) >>> 0;
          return s / 4294967296;
        };
      }

      function createNoiseTable(seed) {
        const rand = makePrng(seed);
        const tbl = new Float32Array(128 * 128);
        for (let i = 0; i < tbl.length; i++) tbl[i] = rand();
        return tbl;
      }

      function sampleNoise(tbl, x, y) {
        const xi = Math.floor(x);
        const yi = Math.floor(y);
        const fx = x - xi;
        const fy = y - yi;
        const ux = fx * fx * (3 - 2 * fx);
        const uy = fy * fy * (3 - 2 * fy);
        const x0 = xi & 127;
        const y0 = yi & 127;
        const x1 = (x0 + 1) & 127;
        const y1 = (y0 + 1) & 127;
        const a = tbl[x0 | (y0 << 7)];
        const b = tbl[x1 | (y0 << 7)];
        const c = tbl[x0 | (y1 << 7)];
        const d = tbl[x1 | (y1 << 7)];
        return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
      }

      function sampleFbm(tbl, x, y, octaves) {
        let sum = 0;
        let amp = 0.5;
        let freq = 1;
        let norm = 0;
        for (let o = 0; o < octaves; o++) {
          sum += sampleNoise(tbl, x * freq, y * freq) * amp;
          norm += amp;
          freq *= 2.0;
          amp *= 0.5;
        }
        return sum / norm;
      }

      function sampleGradientRamp(stops, t) {
        const clamped = t <= 0 ? 0 : t >= 1 ? 1 : t;
        for (let i = 0; i < stops.length - 1; i++) {
          const a = stops[i];
          const b = stops[i + 1];
          if (clamped >= a[0] && clamped <= b[0]) {
            const f = (clamped - a[0]) / Math.max(1e-5, b[0] - a[0]);
            return [
              a[1] + (b[1] - a[1]) * f,
              a[2] + (b[2] - a[2]) * f,
              a[3] + (b[3] - a[3]) * f
            ];
          }
        }
        const last = stops[stops.length - 1];
        return [last[1], last[2], last[3]];
      }

      function wrapCanvasTexture(canvas, repeatX, repeatY, anisotropy) {
        const tex = new THREE.CanvasTexture(canvas);
        tex.wrapS = THREE.MirroredRepeatWrapping;
        tex.wrapT = THREE.MirroredRepeatWrapping;
        tex.repeat.set(repeatX || 2, repeatY || 2);
        tex.anisotropy = anisotropy || 8;
        tex.needsUpdate = true;
        return tex;
      }

      function drawVeinsLayer(ctx, bCtx, eCtx, size, seed, cfg) {
        const rand = makePrng(seed);
        const count = cfg.count || 10;

        function strokePts(targetCtx, pts, width, strokeStyle, blurPx, ox, oy) {
          targetCtx.save();
          targetCtx.lineCap = 'round';
          targetCtx.lineJoin = 'round';
          targetCtx.lineWidth = width;
          targetCtx.strokeStyle = strokeStyle;
          if (blurPx > 0) {
            targetCtx.shadowColor = strokeStyle;
            targetCtx.shadowBlur = blurPx;
          }
          targetCtx.beginPath();
          targetCtx.moveTo(pts[0][0] + ox, pts[0][1] + oy);
          for (let k = 1; k < pts.length; k++) {
            targetCtx.lineTo(pts[k][0] + ox, pts[k][1] + oy);
          }
          targetCtx.stroke();
          targetCtx.restore();
        }

        for (let v = 0; v < count; v++) {
          const pts = [];
          let x = rand() * size;
          let y = rand() * size;
          const steps = 26 + Math.floor(rand() * 18);
          let angle = (cfg.baseAngle !== undefined ? cfg.baseAngle : -0.58) + (rand() - 0.5) * 0.56;
          for (let k = 0; k < steps; k++) {
            pts.push([x, y]);
            angle += Math.sin(k * 0.38 + v * 1.4) * (cfg.curve || 0.24) + (rand() - 0.5) * (cfg.jagged || 0.34);
            const stepLen = 20 + rand() * 30;
            x += Math.cos(angle) * stepLen;
            y += Math.sin(angle) * stepLen;
          }

          if (cfg.ribbons) {
            const group = cfg.ribbons[v % cfg.ribbons.length];
            strokePts(ctx, pts, 38 + rand() * 18, group[0], 22, 0, 0);
            for (let r = 0; r < group.length; r++) {
              const shift = (r - 1.5) * 13;
              const w = (r === 3 ? 3.2 : 8.5) + rand() * 3.8;
              strokePts(ctx, pts, w, group[r], r === 3 ? 5 : 10, shift, shift * 0.55);
            }
            strokePts(ctx, pts, 2.4, 'rgba(10, 6, 26, 0.65)', 1, -5, 5);
            strokePts(ctx, pts, 1.3, 'rgba(255, 255, 255, 0.80)', 2, 4, -3);
            strokePts(bCtx, pts, 5.0, 'rgba(235, 235, 235, 0.58)', 2, 0, 0);
          } else {
            const isSecondary = cfg.secondaryColor && (v % 3 === 1);
            const mainCol = isSecondary ? cfg.secondaryColor : cfg.primaryColor;
            const haloCol = isSecondary ? (cfg.secondaryHalo || cfg.haloColor) : cfg.haloColor;
            const wBase = (cfg.width || 2.4) + rand() * (cfg.widthJitter || 2.2);

            if (haloCol) strokePts(ctx, pts, wBase * 3.8, haloCol, cfg.haloBlur || 8, 0, 0);
            if (cfg.troughColor) strokePts(ctx, pts, wBase * 1.25, cfg.troughColor, 1, -2.5, 2.5);
            strokePts(ctx, pts, wBase, mainCol, cfg.coreBlur || 1.5, 0, 0);
            if (cfg.specularColor && !isSecondary) {
              strokePts(ctx, pts, Math.max(0.8, wBase * 0.42), cfg.specularColor, 1, 1.0, -1.0);
            }
            strokePts(bCtx, pts, Math.max(2.2, wBase * 1.3), cfg.bumpColor || 'rgba(230,230,230,0.52)', 1, 0, 0);
            if (cfg.emissiveColor && (!isSecondary || cfg.emissiveSecondary)) {
              strokePts(eCtx, pts, Math.max(1.4, wBase * 0.95), cfg.emissiveColor, cfg.emissiveBlur || 2, 0, 0);
            }
          }

          // Fine crisp mineral fracture tributaries
          const branches = cfg.branches !== undefined ? cfg.branches : 3;
          for (let b = 0; b < branches; b++) {
            const startIdx = Math.floor(pts.length * (0.18 + rand() * 0.62));
            const bPts = [pts[startIdx].slice()];
            let bx = bPts[0][0];
            let by = bPts[0][1];
            let bAng = angle + (rand() > 0.5 ? 0.58 : -0.58) + (rand() - 0.5) * 0.4;
            for (let m = 0; m < 10; m++) {
              bAng += (rand() - 0.5) * 0.52;
              bx += Math.cos(bAng) * (13 + rand() * 20);
              by += Math.sin(bAng) * (13 + rand() * 20);
              bPts.push([bx, by]);
            }
            const bCol = cfg.ribbons
              ? cfg.ribbons[v % cfg.ribbons.length][b % 4]
              : (cfg.branchColor || cfg.primaryColor);
            strokePts(ctx, bPts, 0.8 + rand() * 1.1, bCol, 1, 0, 0);
            if (cfg.emissiveColor && !cfg.ribbons) {
              strokePts(eCtx, bPts, 0.7 + rand() * 0.7, cfg.emissiveColor, 1, 0, 0);
            }
          }
        }
      }

      function generateMarbleCanvasSet(style, seed, isCeiling) {
        const size = 1024;
        const fieldSize = 384;

        const diffCanvas = document.createElement('canvas');
        diffCanvas.width = size;
        diffCanvas.height = size;
        const ctx = diffCanvas.getContext('2d');

        const bumpCanvas = document.createElement('canvas');
        bumpCanvas.width = size;
        bumpCanvas.height = size;
        const bCtx = bumpCanvas.getContext('2d');

        const emissiveCanvas = document.createElement('canvas');
        emissiveCanvas.width = size;
        emissiveCanvas.height = size;
        const eCtx = emissiveCanvas.getContext('2d');

        const fDiff = document.createElement('canvas');
        fDiff.width = fieldSize;
        fDiff.height = fieldSize;
        const fDiffCtx = fDiff.getContext('2d');
        const diffImg = fDiffCtx.createImageData(fieldSize, fieldSize);
        const dData = diffImg.data;

        const fBump = document.createElement('canvas');
        fBump.width = fieldSize;
        fBump.height = fieldSize;
        const fBumpCtx = fBump.getContext('2d');
        const bumpImg = fBumpCtx.createImageData(fieldSize, fieldSize);
        const bData = bumpImg.data;

        const fEmiss = document.createElement('canvas');
        fEmiss.width = fieldSize;
        fEmiss.height = fieldSize;
        const fEmissCtx = fEmiss.getContext('2d');
        const emissImg = fEmissCtx.createImageData(fieldSize, fieldSize);
        const eData = emissImg.data;

        const tblA = createNoiseTable(seed);
        const tblB = createNoiseTable(seed + 7919);

        const palettes = {
          malachite: [
            [0.00, 4, 24, 17],
            [0.18, 9, 54, 39],
            [0.36, 17, 94, 68],
            [0.54, 38, 148, 106],
            [0.68, 72, 190, 142],
            [0.82, 12, 66, 48],
            [1.00, 5, 30, 22]
          ],
          'jade-veined': [
            [0.00, 5, 20, 15],
            [0.28, 9, 38, 29],
            [0.58, 16, 62, 47],
            [0.80, 26, 88, 66],
            [1.00, 7, 26, 20]
          ],
          lapis: [
            [0.00, 7, 17, 46],
            [0.24, 13, 36, 94],
            [0.50, 23, 62, 148],
            [0.74, 40, 96, 202],
            [0.90, 18, 48, 118],
            [1.00, 9, 22, 62]
          ],
          'sapphire-veined': [
            [0.00, 6, 14, 36],
            [0.32, 11, 28, 68],
            [0.64, 21, 50, 112],
            [0.85, 32, 70, 146],
            [1.00, 8, 18, 44]
          ],
          marquina: [
            [0.00, 5, 5, 7],
            [0.36, 10, 11, 14],
            [0.72, 18, 19, 24],
            [0.90, 28, 29, 36],
            [1.00, 7, 8, 10]
          ],
          'nero-gold': [
            [0.00, 5, 5, 7],
            [0.45, 11, 11, 14],
            [0.80, 19, 18, 22],
            [1.00, 8, 8, 11]
          ],
          amethyst: [
            [0.00, 250, 244, 253],
            [0.22, 235, 218, 246],
            [0.44, 196, 160, 228],
            [0.64, 144, 98, 194],
            [0.80, 108, 66, 158],
            [0.92, 236, 210, 230],
            [1.00, 252, 245, 252]
          ],
          'amethyst-silk': [
            [0.00, 234, 218, 245],
            [0.28, 194, 162, 224],
            [0.58, 146, 106, 188],
            [0.82, 218, 192, 234],
            [1.00, 244, 234, 248]
          ],
          calacatta: [
            [0.00, 248, 246, 241],
            [0.35, 241, 238, 231],
            [0.68, 232, 228, 221],
            [0.88, 212, 213, 216],
            [1.00, 246, 244, 239]
          ],
          obsidian: [
            [0.00, 14, 17, 25],
            [0.35, 20, 24, 34],
            [0.70, 27, 32, 45],
            [1.00, 17, 20, 29]
          ],
          prismatic: [
            [0.00, 18, 11, 44],
            [0.26, 32, 16, 74],
            [0.52, 14, 34, 68],
            [0.76, 48, 12, 62],
            [1.00, 19, 12, 48]
          ]
        };

        const ramp = palettes[style] || palettes.calacatta;
        const isTerrazzo = style === 'terrazzo-prism' || style === 'terrazzo-dark' || style === 'obsidian-tile';

        if (!isTerrazzo) {
          const inv = 1 / fieldSize;
          for (let y = 0; y < fieldSize; y++) {
            const v = y * inv;
            for (let x = 0; x < fieldSize; x++) {
              const u = x * inv;
              const idx = (y * fieldSize + x) * 4;

              const qx = sampleFbm(tblA, u * 5.0, v * 5.0, 3);
              const qy = sampleFbm(tblB, u * 5.0 + 3.1, v * 5.0 + 7.3, 3);
              const wx = sampleFbm(tblA, u * 5.0 + 2.3 * qx + 1.7, v * 5.0 + 2.3 * qy + 5.2, 4);
              const wy = sampleFbm(tblB, u * 5.0 + 2.3 * qx + 6.4, v * 5.0 + 2.3 * qy + 2.8, 3);

              let strata = 0.5;
              let ridge = 0.0;
              let emissR = 0;
              let emissG = 0;
              let emissB = 0;

              if (style === 'malachite' || style === 'jade-veined') {
                const freq = style === 'jade-veined' ? 2.6 : 4.0;
                const phase = (u * 1.45 + v * 1.05) * Math.PI * freq + wx * 9.8 + wy * 3.2;
                const wave = 0.5 + 0.5 * Math.sin(phase + 0.55 * Math.sin(phase * 2.1));
                strata = Math.pow(wave, 0.92);
                const rRaw = 1.0 - Math.abs(2.0 * sampleFbm(tblB, u * 7.0 + wx * 2.5, v * 7.0 + wy * 2.3, 4) - 1.0);
                ridge = Math.pow(Math.max(0, rRaw), style === 'jade-veined' ? 11.0 : 9.0);
                emissR = 236 * ridge;
                emissG = 194 * ridge;
                emissB = 92 * ridge;
              } else if (style === 'lapis' || style === 'sapphire-veined') {
                const phase = (u * 1.2 + v * 1.35) * Math.PI * 3.0 + wx * 6.5 + wy * 2.4;
                strata = Math.max(0, Math.min(1, 0.45 * wx + 0.35 * wy + 0.20 * (0.5 + 0.5 * Math.sin(phase))));
                const rRaw = 1.0 - Math.abs(2.0 * sampleFbm(tblB, u * 6.5 + wx * 2.7, v * 6.5 - wy * 2.4, 4) - 1.0);
                ridge = Math.pow(Math.max(0, rRaw), style === 'sapphire-veined' ? 9.5 : 7.2);
                emissR = 216 * ridge;
                emissG = 232 * ridge;
                emissB = 255 * ridge;
              } else if (style === 'marquina' || style === 'nero-gold') {
                const phase = (u * 1.3 - v * 1.1) * Math.PI * 2.5 + wx * 5.2;
                strata = Math.max(0, Math.min(1, 0.55 * wx + 0.25 * wy + 0.20 * (0.5 + 0.5 * Math.sin(phase))));
                const rRaw = 1.0 - Math.abs(2.0 * sampleFbm(tblB, u * 6.2 + wx * 3.0, v * 6.2 + wy * 2.8, 4) - 1.0);
                ridge = Math.pow(Math.max(0, rRaw), style === 'nero-gold' ? 10.5 : 8.8);
                emissR = 250 * ridge;
                emissG = 206 * ridge;
                emissB = 96 * ridge;
              } else if (style === 'amethyst' || style === 'amethyst-silk') {
                const phase = (u * 1.4 - v * 1.15) * Math.PI * 3.6 + wx * 8.4 + wy * 2.6;
                strata = 0.5 + 0.5 * Math.sin(phase + 0.32 * Math.sin(phase * 2.4));
                const rRaw = 1.0 - Math.abs(2.0 * sampleFbm(tblB, u * 6.5 + wx * 2.4, v * 6.5 + wy * 2.4, 3) - 1.0);
                ridge = Math.pow(Math.max(0, rRaw), 8.5);
                emissR = 246 * ridge;
                emissG = 204 * ridge;
                emissB = 166 * ridge;
              } else if (style === 'calacatta') {
                const phase = (u * 1.25 + v * 1.1) * Math.PI * 2.4 + wx * 4.8;
                strata = Math.max(0, Math.min(1, 0.52 * wx + 0.28 * wy + 0.20 * (0.5 + 0.5 * Math.sin(phase))));
                const rRaw = 1.0 - Math.abs(2.0 * sampleFbm(tblB, u * 6.2 + wx * 2.5, v * 6.2 + wy * 2.2, 4) - 1.0);
                ridge = Math.pow(Math.max(0, rRaw), 7.5);
                emissR = 216 * ridge * 0.55;
                emissG = 180 * ridge * 0.55;
                emissB = 104 * ridge * 0.55;
              } else if (style === 'obsidian') {
                strata = Math.max(0, Math.min(1, 0.62 * wx + 0.38 * wy));
                const rRaw = 1.0 - Math.abs(2.0 * sampleFbm(tblB, u * 7.5 + wx * 1.8, v * 7.5 + wy * 1.8, 3) - 1.0);
                ridge = Math.pow(Math.max(0, rRaw), 12.0) * 0.45;
                emissR = 110 * ridge;
                emissG = 135 * ridge;
                emissB = 185 * ridge;
              } else {
                // Prismatic fluid acrylic base
                const phase = (u * 1.3 + v * 1.1) * Math.PI * 3.0 + wx * 7.2 + wy * 3.0;
                strata = 0.5 + 0.5 * Math.sin(phase);
                const rRaw = 1.0 - Math.abs(2.0 * sampleFbm(tblB, u * 5.8 + wx * 2.8, v * 5.8 - wy * 2.6, 3) - 1.0);
                ridge = Math.pow(Math.max(0, rRaw), 6.0);
                emissR = 180 * ridge;
                emissG = 120 * ridge;
                emissB = 255 * ridge;
              }

              const rgb = sampleGradientRamp(ramp, strata);
              let r = rgb[0];
              let g = rgb[1];
              let b = rgb[2];

              if (ridge > 0.03) {
                if (style === 'calacatta') {
                  // Cool slate Carrara mineral veins blended with warm Calacatta gold
                  const warm = qx > 0.54;
                  const vr = warm ? 196 : 122;
                  const vg = warm ? 162 : 130;
                  const vb = warm ? 96 : 146;
                  const blend = Math.min(0.88, ridge * 1.25);
                  r = r * (1 - blend) + vr * blend;
                  g = g * (1 - blend) + vg * blend;
                  b = b * (1 - blend) + vb * blend;
                } else if (style === 'lapis' || style === 'sapphire-veined') {
                  const blend = Math.min(0.92, ridge * 1.35);
                  r = r * (1 - blend) + 232 * blend;
                  g = g * (1 - blend) + 242 * blend;
                  b = b * (1 - blend) + 255 * blend;
                } else if (style === 'marquina' || style === 'nero-gold') {
                  const blend = Math.min(0.96, ridge * 1.5);
                  r = r * (1 - blend) + 248 * blend;
                  g = g * (1 - blend) + 206 * blend;
                  b = b * (1 - blend) + 96 * blend;
                } else if (style === 'malachite' || style === 'jade-veined') {
                  const blend = Math.min(0.90, ridge * 1.4);
                  r = r * (1 - blend) + 236 * blend;
                  g = g * (1 - blend) + 194 * blend;
                  b = b * (1 - blend) + 92 * blend;
                } else if (style === 'amethyst' || style === 'amethyst-silk') {
                  const blend = Math.min(0.82, ridge * 1.2);
                  r = r * (1 - blend) + 245 * blend;
                  g = g * (1 - blend) + 206 * blend;
                  b = b * (1 - blend) + 168 * blend;
                } else if (style === 'prismatic') {
                  const blend = Math.min(0.75, ridge * 1.1);
                  const huePick = (wx * 3.0) % 3;
                  const vr = huePick < 1 ? 0 : huePick < 2 ? 255 : 168;
                  const vg = huePick < 1 ? 235 : huePick < 2 ? 46 : 85;
                  const vb = huePick < 1 ? 255 : huePick < 2 ? 147 : 247;
                  r = r * (1 - blend) + vr * blend;
                  g = g * (1 - blend) + vg * blend;
                  b = b * (1 - blend) + vb * blend;
                } else {
                  const blend = Math.min(0.50, ridge);
                  r = r * (1 - blend) + 88 * blend;
                  g = g * (1 - blend) + 104 * blend;
                  b = b * (1 - blend) + 132 * blend;
                }
              }

              dData[idx] = Math.min(255, Math.max(0, Math.round(r)));
              dData[idx + 1] = Math.min(255, Math.max(0, Math.round(g)));
              dData[idx + 2] = Math.min(255, Math.max(0, Math.round(b)));
              dData[idx + 3] = 255;

              const lum = Math.min(255, Math.max(0, Math.round(strata * 165 + ridge * 90)));
              bData[idx] = lum;
              bData[idx + 1] = lum;
              bData[idx + 2] = lum;
              bData[idx + 3] = 255;

              eData[idx] = Math.min(255, Math.max(0, Math.round(emissR)));
              eData[idx + 1] = Math.min(255, Math.max(0, Math.round(emissG)));
              eData[idx + 2] = Math.min(255, Math.max(0, Math.round(emissB)));
              eData[idx + 3] = 255;
            }
          }

          fDiffCtx.putImageData(diffImg, 0, 0);
          fBumpCtx.putImageData(bumpImg, 0, 0);
          fEmissCtx.putImageData(emissImg, 0, 0);

          ctx.imageSmoothingEnabled = true;
          ctx.drawImage(fDiff, 0, 0, size, size);
          bCtx.imageSmoothingEnabled = true;
          bCtx.drawImage(fBump, 0, 0, size, size);
          eCtx.imageSmoothingEnabled = true;
          eCtx.drawImage(fEmiss, 0, 0, size, size);
        } else {
          // Crisp 1024x1024 Architectural Terrazzo / Obsidian Stone Tile Floors
          const rand = makePrng(seed + 303);
          ctx.fillStyle = style === 'terrazzo-prism' ? '#111022' : style === 'terrazzo-dark' ? '#12151e' : '#0e1017';
          ctx.fillRect(0, 0, size, size);
          bCtx.fillStyle = '#808080';
          bCtx.fillRect(0, 0, size, size);
          eCtx.fillStyle = '#000000';
          eCtx.fillRect(0, 0, size, size);

          const chipPalette = [
            'rgba(56, 189, 248, 0.72)',
            'rgba(236, 72, 153, 0.68)',
            'rgba(168, 85, 247, 0.68)',
            'rgba(52, 211, 153, 0.68)',
            'rgba(250, 204, 21, 0.72)',
            'rgba(251, 113, 133, 0.68)'
          ];

          const fleckCount = style === 'obsidian-tile' ? 1400 : 1850;
          for (let i = 0; i < fleckCount; i++) {
            const fx = rand() * size;
            const fy = rand() * size;
            const fs = 2 + rand() * (style === 'obsidian-tile' ? 2.5 : 4.5);
            const bright = rand() > (style === 'terrazzo-prism' ? 0.80 : 0.90);
            if (bright && style === 'terrazzo-prism') {
              const col = chipPalette[i % chipPalette.length];
              ctx.fillStyle = col;
              ctx.fillRect(fx, fy, fs, fs);
              eCtx.fillStyle = col;
              eCtx.fillRect(fx, fy, fs, fs);
              bCtx.fillStyle = '#b4b4b4';
              bCtx.fillRect(fx, fy, fs, fs);
            } else if (bright && style === 'terrazzo-dark') {
              ctx.fillStyle = i % 3 === 0 ? 'rgba(236, 204, 132, 0.44)' : 'rgba(235, 228, 214, 0.36)';
              ctx.fillRect(fx, fy, fs, fs);
              bCtx.fillStyle = '#a8a8a8';
              bCtx.fillRect(fx, fy, fs, fs);
            } else {
              const v = 18 + Math.floor(rand() * 24);
              ctx.fillStyle = \`rgb(\${v},\${v + 2},\${v + 8})\`;
              ctx.fillRect(fx, fy, 2.5, 2.5);
            }
          }

          ctx.strokeStyle = style === 'terrazzo-prism'
            ? 'rgba(192, 132, 252, 0.20)'
            : style === 'terrazzo-dark'
              ? 'rgba(240, 201, 125, 0.14)'
              : 'rgba(255, 255, 255, 0.06)';
          ctx.lineWidth = 2;
          for (let gx = 0; gx <= size; gx += 256) {
            ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, size); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(0, gx); ctx.lineTo(size, gx); ctx.stroke();
          }
          bCtx.strokeStyle = '#404040';
          bCtx.lineWidth = 3;
          for (let gx = 0; gx <= size; gx += 256) {
            bCtx.beginPath(); bCtx.moveTo(gx, 0); bCtx.lineTo(gx, size); bCtx.stroke();
            bCtx.beginPath(); bCtx.moveTo(0, gx); bCtx.lineTo(size, gx); bCtx.stroke();
          }
          return { diffCanvas, bumpCanvas, emissiveCanvas };
        }

        // Vector-sharp 1024x1024 metallic foil veining, calcite fractures & architectural stone joints
        if (style === 'prismatic') {
          drawVeinsLayer(ctx, bCtx, eCtx, size, seed + 101, {
            count: isCeiling ? 8 : 12,
            ribbons: [
              ['rgba(0, 245, 255, 0.88)', 'rgba(0, 245, 160, 0.82)', 'rgba(59, 130, 246, 0.84)', 'rgba(255, 214, 102, 0.90)'],
              ['rgba(255, 46, 147, 0.90)', 'rgba(168, 85, 247, 0.85)', 'rgba(255, 107, 53, 0.84)', 'rgba(255, 232, 160, 0.88)'],
              ['rgba(124, 58, 237, 0.88)', 'rgba(0, 229, 255, 0.86)', 'rgba(244, 63, 94, 0.86)', 'rgba(255, 255, 255, 0.82)'],
              ['rgba(255, 183, 3, 0.88)', 'rgba(255, 46, 147, 0.86)', 'rgba(0, 245, 160, 0.82)', 'rgba(139, 92, 246, 0.86)']
            ],
            branches: 3
          });
          // Glossy resin sparkle cells
          const rCell = makePrng(seed + 404);
          for (let i = 0; i < 120; i++) {
            const cx = rCell() * size;
            const cy = rCell() * size;
            const rad = 2 + rCell() * 7;
            ctx.beginPath();
            ctx.arc(cx, cy, rad, 0, Math.PI * 2);
            ctx.fillStyle = i % 3 === 0 ? 'rgba(255, 230, 128, 0.46)' : i % 3 === 1 ? 'rgba(0, 245, 255, 0.42)' : 'rgba(255, 46, 147, 0.40)';
            ctx.fill();
          }
          // Self-luminous prismatic fluid-acrylic emissive map matches diffuse
          eCtx.drawImage(diffCanvas, 0, 0);
        } else if (style === 'malachite' || style === 'jade-veined') {
          drawVeinsLayer(ctx, bCtx, eCtx, size, seed + 101, {
            count: style === 'jade-veined' ? 8 : (isCeiling ? 7 : 11),
            width: style === 'jade-veined' ? 1.8 : 2.6,
            widthJitter: 2.0,
            primaryColor: 'rgba(236, 194, 96, 0.86)',
            secondaryColor: 'rgba(92, 222, 166, 0.52)',
            haloColor: 'rgba(176, 134, 48, 0.24)',
            troughColor: 'rgba(3, 18, 13, 0.55)',
            specularColor: 'rgba(255, 240, 186, 0.88)',
            branchColor: 'rgba(226, 182, 82, 0.62)',
            emissiveColor: 'rgba(246, 206, 108, 0.85)',
            branches: 3
          });
        } else if (style === 'lapis' || style === 'sapphire-veined') {
          drawVeinsLayer(ctx, bCtx, eCtx, size, seed + 101, {
            count: style === 'sapphire-veined' ? 8 : (isCeiling ? 7 : 12),
            width: style === 'sapphire-veined' ? 1.7 : 2.5,
            widthJitter: 2.2,
            primaryColor: 'rgba(232, 242, 255, 0.84)',
            secondaryColor: 'rgba(148, 198, 255, 0.65)',
            haloColor: 'rgba(166, 206, 255, 0.22)',
            troughColor: 'rgba(5, 13, 36, 0.48)',
            specularColor: 'rgba(255, 255, 255, 0.90)',
            branchColor: 'rgba(204, 226, 255, 0.58)',
            emissiveColor: 'rgba(210, 232, 255, 0.78)',
            emissiveSecondary: true,
            branches: 3
          });
          // Fine lapis silver-pyrite crystalline specks
          const rSpk = makePrng(seed + 505);
          for (let i = 0; i < 240; i++) {
            const sx = rSpk() * size;
            const sy = rSpk() * size;
            const sw = 1.2 + rSpk() * 2.2;
            ctx.fillStyle = i % 4 === 0 ? 'rgba(242, 224, 168, 0.58)' : 'rgba(230, 242, 255, 0.62)';
            ctx.fillRect(sx, sy, sw, sw);
            eCtx.fillStyle = 'rgba(215, 232, 255, 0.55)';
            eCtx.fillRect(sx, sy, sw, sw);
          }
        } else if (style === 'marquina' || style === 'nero-gold') {
          drawVeinsLayer(ctx, bCtx, eCtx, size, seed + 101, {
            count: style === 'nero-gold' ? 9 : (isCeiling ? 8 : 13),
            width: style === 'nero-gold' ? 2.0 : 2.9,
            widthJitter: 2.4,
            jagged: 0.48,
            primaryColor: 'rgba(248, 206, 98, 0.92)',
            secondaryColor: 'rgba(245, 242, 235, 0.72)',
            haloColor: 'rgba(202, 148, 42, 0.24)',
            secondaryHalo: 'rgba(255, 255, 255, 0.12)',
            troughColor: 'rgba(0, 0, 0, 0.72)',
            specularColor: 'rgba(255, 245, 204, 0.94)',
            branchColor: 'rgba(242, 196, 86, 0.70)',
            emissiveColor: 'rgba(255, 212, 98, 0.92)',
            branches: 4
          });
          if (style === 'nero-gold') {
            const rFlk = makePrng(seed + 606);
            for (let i = 0; i < 260; i++) {
              const sx = rFlk() * size;
              const sy = rFlk() * size;
              const sw = 1.2 + rFlk() * 2.6;
              ctx.fillStyle = 'rgba(246, 204, 96, 0.55)';
              ctx.fillRect(sx, sy, sw, sw);
              eCtx.fillStyle = 'rgba(255, 214, 102, 0.62)';
              eCtx.fillRect(sx, sy, sw, sw);
            }
          }
        } else if (style === 'amethyst' || style === 'amethyst-silk') {
          drawVeinsLayer(ctx, bCtx, eCtx, size, seed + 101, {
            count: isCeiling ? 7 : 10,
            width: 2.2,
            widthJitter: 1.8,
            primaryColor: 'rgba(242, 198, 152, 0.78)',
            secondaryColor: 'rgba(136, 88, 186, 0.42)',
            haloColor: 'rgba(244, 202, 178, 0.24)',
            troughColor: 'rgba(92, 54, 134, 0.26)',
            specularColor: 'rgba(255, 244, 232, 0.88)',
            branchColor: 'rgba(234, 182, 168, 0.56)',
            emissiveColor: 'rgba(248, 212, 176, 0.78)',
            branches: 3
          });
        } else if (style === 'calacatta') {
          drawVeinsLayer(ctx, bCtx, eCtx, size, seed + 101, {
            count: isCeiling ? 9 : 14,
            width: isCeiling ? 1.6 : 2.3,
            widthJitter: 2.0,
            primaryColor: 'rgba(122, 130, 146, 0.44)',
            secondaryColor: 'rgba(192, 154, 84, 0.48)',
            haloColor: 'rgba(166, 174, 188, 0.16)',
            secondaryHalo: 'rgba(205, 182, 134, 0.18)',
            branchColor: 'rgba(145, 153, 166, 0.28)',
            emissiveColor: 'rgba(220, 184, 108, 0.45)',
            emissiveSecondary: true,
            branches: 3
          });
        } else if (style === 'obsidian') {
          drawVeinsLayer(ctx, bCtx, eCtx, size, seed + 101, {
            count: 6,
            width: 1.4,
            widthJitter: 1.2,
            primaryColor: 'rgba(72, 84, 112, 0.26)',
            secondaryColor: 'rgba(186, 152, 92, 0.20)',
            haloColor: 'rgba(30, 38, 56, 0.16)',
            branchColor: 'rgba(64, 74, 98, 0.20)',
            branches: 2
          });
        }

        // Crisp architectural bookmatched 2x2 slab joints
        const seamCol = (style === 'calacatta' || style === 'amethyst' || style === 'amethyst-silk')
          ? 'rgba(140, 130, 142, 0.22)'
          : 'rgba(255, 255, 255, 0.10)';
        ctx.strokeStyle = seamCol;
        ctx.lineWidth = 1.5;
        ctx.strokeRect(1, 1, size - 2, size - 2);
        ctx.beginPath();
        ctx.moveTo(size / 2, 0); ctx.lineTo(size / 2, size);
        ctx.moveTo(0, size / 2); ctx.lineTo(size, size / 2);
        ctx.stroke();

        bCtx.strokeStyle = '#484848';
        bCtx.lineWidth = 2.5;
        bCtx.strokeRect(1, 1, size - 2, size - 2);
        bCtx.beginPath();
        bCtx.moveTo(size / 2, 0); bCtx.lineTo(size / 2, size);
        bCtx.moveTo(0, size / 2); bCtx.lineTo(size, size / 2);
        bCtx.stroke();

        return { diffCanvas, bumpCanvas, emissiveCanvas };
      }

      function createStripTextureForTheme(theme) {
        const canvas = document.createElement('canvas');
        canvas.width = 32;
        canvas.height = 512;
        const ctx = canvas.getContext('2d');
        const g = ctx.createLinearGradient(0, 0, 0, 512);
        const stops = theme.stripStops || ['#f3c969', '#ffe8b5', '#e8a6ab', '#f3c969', '#ffe8b5'];
        stops.forEach((col, i) => {
          g.addColorStop(i / Math.max(1, stops.length - 1), col);
        });
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, 32, 512);
        const tex = new THREE.CanvasTexture(canvas);
        tex.needsUpdate = true;
        return tex;
      }

      // Brushed 24K champagne & rose-gold corridor rail texture (default Rose Agate helper)
      function createGoldStripTexture() {
        return createStripTextureForTheme(MARBLE_THEMES['rose-agate']);
      }

      function getThemeTextures(themeId) {
        const id = resolveThemeId(themeId);
        if (themeTextureCache[id]) return themeTextureCache[id];

        const theme = MARBLE_THEMES[id];
        if (!theme.procedural) {
          // Default Rose-Quartz & 24K Gold uses real bookmatched JPG artwork
          const wallSide = createBookmatchedMarbleSet('./textures/rose-agate-gold.webp', {
            variant: 'agate', repeatX: 5, repeatY: 1
          });
          const wallEnd = createBookmatchedMarbleSet('./textures/rose-agate-gold.webp', {
            variant: 'agate', repeatX: 2, repeatY: 1
          });
          const ceiling = createBookmatchedMarbleSet('./textures/rose-agate-gold.webp', {
            variant: 'agate', repeatX: 2, repeatY: 6
          });
          const floor = createBookmatchedMarbleSet('./textures/rose-gold-silk.webp', {
            variant: 'silk', repeatX: 2, repeatY: 4
          });
          const column = createBookmatchedMarbleSet('./textures/rose-gold-silk.webp', {
            variant: 'silk', repeatX: 1, repeatY: 1
          });
          const bundle = {
            wallSide,
            wallEnd,
            ceiling,
            floor,
            column,
            strip: createGoldStripTexture(),
            monument: createMonumentTexture(theme)
          };
          themeTextureCache[id] = bundle;
          return bundle;
        }

        // Procedural 1024x1024 POT domain-warped luxury stone & terrazzo textures (cached once per theme)
        const baseSeed = id.split('').reduce((acc, ch) => acc * 31 + ch.charCodeAt(0), 17) >>> 0;
        const wallCanvases = generateMarbleCanvasSet(theme.wallStyle, baseSeed, false);
        const floorCanvases = generateMarbleCanvasSet(theme.floorStyle, baseSeed + 577, false);
        const colSource = theme.columnUsesWall ? wallCanvases : floorCanvases;
        const fRep = theme.floorRepeat || [2, 5];

        const bundle = {
          wallSide: {
            map: wrapCanvasTexture(wallCanvases.diffCanvas, 5, 1, 8),
            bump: wrapCanvasTexture(wallCanvases.bumpCanvas, 5, 1, 4),
            emissive: wrapCanvasTexture(wallCanvases.emissiveCanvas, 5, 1, 4)
          },
          wallEnd: {
            map: wrapCanvasTexture(wallCanvases.diffCanvas, 2, 1, 8),
            bump: wrapCanvasTexture(wallCanvases.bumpCanvas, 2, 1, 4),
            emissive: wrapCanvasTexture(wallCanvases.emissiveCanvas, 2, 1, 4)
          },
          ceiling: {
            map: wrapCanvasTexture(wallCanvases.diffCanvas, 2, 6, 8),
            bump: wrapCanvasTexture(wallCanvases.bumpCanvas, 2, 6, 4),
            emissive: wrapCanvasTexture(wallCanvases.emissiveCanvas, 2, 6, 4)
          },
          floor: {
            map: wrapCanvasTexture(floorCanvases.diffCanvas, fRep[0], fRep[1], 8),
            bump: wrapCanvasTexture(floorCanvases.bumpCanvas, fRep[0], fRep[1], 4),
            emissive: wrapCanvasTexture(floorCanvases.emissiveCanvas, fRep[0], fRep[1], 4)
          },
          column: {
            map: wrapCanvasTexture(colSource.diffCanvas, 1, 1, 8),
            bump: wrapCanvasTexture(colSource.bumpCanvas, 1, 1, 4),
            emissive: wrapCanvasTexture(colSource.emissiveCanvas, 1, 1, 4)
          },
          strip: createStripTextureForTheme(theme),
          monument: createMonumentTexture(theme)
        };

        themeTextureCache[id] = bundle;
        return bundle;
      }

      // Custom GLSL Theme-Aware Dichroic & Mother-of-Pearl Iridescent Material (Three.js r128 compatible)
      function createDichroicMaterial(phaseOffset = 0) {
        const d = MARBLE_THEMES[DEFAULT_THEME_ID].dichroic;
        return new THREE.ShaderMaterial({
          uniforms: {
            uTime: { value: 0 },
            uPhase: { value: phaseOffset },
            uPrismMode: { value: d.prism },
            uColor0: { value: new THREE.Vector3(d.c0[0], d.c0[1], d.c0[2]) },
            uColor1: { value: new THREE.Vector3(d.c1[0], d.c1[1], d.c1[2]) },
            uColor2: { value: new THREE.Vector3(d.c2[0], d.c2[1], d.c2[2]) },
            uColor3: { value: new THREE.Vector3(d.c3[0], d.c3[1], d.c3[2]) },
            uSpecColor: { value: new THREE.Vector3(d.spec[0], d.spec[1], d.spec[2]) }
          },
          vertexShader: [
            'varying vec3 vWorldNormal;',
            'varying vec3 vWorldPos;',
            'void main() {',
            '  vec4 wp = modelMatrix * vec4(position, 1.0);',
            '  vWorldPos = wp.xyz;',
            '  vWorldNormal = normalize(mat3(modelMatrix) * normal);',
            '  gl_Position = projectionMatrix * viewMatrix * wp;',
            '}'
          ].join('\\n'),
          fragmentShader: [
            'uniform float uTime;',
            'uniform float uPhase;',
            'uniform float uPrismMode;',
            'uniform vec3 uColor0;',
            'uniform vec3 uColor1;',
            'uniform vec3 uColor2;',
            'uniform vec3 uColor3;',
            'uniform vec3 uSpecColor;',
            'varying vec3 vWorldNormal;',
            'varying vec3 vWorldPos;',
            'vec3 luxuryPalette(float t) {',
            '  float f = fract(t);',
            '  if (f < 0.25) return mix(uColor0, uColor1, f * 4.0);',
            '  if (f < 0.50) return mix(uColor1, uColor2, (f - 0.25) * 4.0);',
            '  if (f < 0.75) return mix(uColor2, uColor3, (f - 0.50) * 4.0);',
            '  return mix(uColor3, uColor0, (f - 0.75) * 4.0);',
            '}',
            'vec3 prismPalette(float t) {',
            '  vec3 a = vec3(0.56, 0.54, 0.64);',
            '  vec3 b = vec3(0.44, 0.43, 0.38);',
            '  vec3 c = vec3(1.0, 1.0, 1.0);',
            '  vec3 d = vec3(0.00, 0.33, 0.67);',
            '  return a + b * cos(6.28318 * (c * t + d));',
            '}',
            'void main() {',
            '  vec3 N = normalize(vWorldNormal);',
            '  vec3 V = normalize(cameraPosition - vWorldPos);',
            '  float ndotv = clamp(abs(dot(N, V)), 0.0, 1.0);',
            '  float fresnel = pow(1.0 - ndotv, 2.0);',
            '  vec3 L1 = normalize(vec3(0.45, 1.0, 0.55));',
            '  vec3 L2 = normalize(vec3(-0.6, 0.45, -0.4));',
            '  float diff = 0.60 + 0.40 * max(dot(N, L1), 0.0) + 0.22 * max(dot(N, L2), 0.0);',
            '  vec3 H = normalize(L1 + V);',
            '  float spec = pow(max(dot(N, H), 0.0), 42.0);',
            '  float shift = fresnel * (uPrismMode > 0.5 ? 1.1 : 0.92) + N.y * 0.22 + N.x * 0.18 + uTime * (uPrismMode > 0.5 ? 0.11 : 0.08) + uPhase;',
            '  vec3 irid = uPrismMode > 0.5 ? prismPalette(shift) : luxuryPalette(shift);',
            '  vec3 col = irid * diff + uSpecColor * (spec * 0.90 + fresnel * 0.32);',
            '  gl_FragColor = vec4(col, 1.0);',
            '}'
          ].join('\\n')
        });
      }

      // Custom GLSL Volumetric Skylight Beam Shader
      function createVolumetricRayMaterial(hexA, hexB) {
        return new THREE.ShaderMaterial({
          uniforms: {
            uColorA: { value: new THREE.Color(hexA) },
            uColorB: { value: new THREE.Color(hexB) },
            uOpacity: { value: 0.11 }
          },
          vertexShader: [
            'varying vec2 vUv;',
            'varying vec3 vNormalView;',
            'varying vec3 vViewDir;',
            'void main() {',
            '  vUv = uv;',
            '  vec4 mvPos = modelViewMatrix * vec4(position, 1.0);',
            '  vNormalView = normalize(normalMatrix * normal);',
            '  vViewDir = normalize(-mvPos.xyz);',
            '  gl_Position = projectionMatrix * mvPos;',
            '}'
          ].join('\\n'),
          fragmentShader: [
            'uniform vec3 uColorA;',
            'uniform vec3 uColorB;',
            'uniform float uOpacity;',
            'varying vec2 vUv;',
            'varying vec3 vNormalView;',
            'varying vec3 vViewDir;',
            'void main() {',
            '  float vertFade = smoothstep(0.0, 0.58, vUv.y) * smoothstep(1.0, 0.80, vUv.y);',
            '  float edgeFade = pow(abs(dot(normalize(vNormalView), normalize(vViewDir))), 1.35);',
            '  vec3 col = mix(uColorB, uColorA, vUv.y);',
            '  gl_FragColor = vec4(col, vertFade * edgeFade * uOpacity);',
            '}'
          ].join('\\n'),
          transparent: true,
          side: THREE.DoubleSide,
          depthWrite: false,
          blending: THREE.AdditiveBlending
        });
      }

      // Procedural fallback artwork texture (shown while live iframe boots or in Art Mode)
      function createPortfolioTexture(ed) {
        const canvas = document.createElement('canvas');
        canvas.width = 1024;
        canvas.height = 640;
        const ctx = canvas.getContext('2d');

        ctx.fillStyle = ed.bgHex || '#0b0d14';
        ctx.fillRect(0, 0, 1024, 640);

        const isLight = ed.themeKey === 'swiss';
        const fg = isLight ? '#111111' : '#f8fafc';
        const muted = isLight ? '#57534e' : '#94a3b8';

        if (ed.themeKey === 'terminal') {
          ctx.fillStyle = 'rgba(52, 211, 153, 0.04)';
          for (let y = 0; y < 640; y += 6) ctx.fillRect(0, y, 1024, 2);
          ctx.strokeStyle = ed.accent;
          ctx.lineWidth = 3;
          ctx.strokeRect(28, 28, 968, 584);
        } else if (ed.themeKey === 'swiss') {
          ctx.strokeStyle = 'rgba(0,0,0,0.08)';
          ctx.lineWidth = 1;
          for (let x = 64; x < 1024; x += 80) {
            ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 640); ctx.stroke();
          }
          ctx.fillStyle = ed.accent;
          ctx.fillRect(0, 0, 1024, 16);
          ctx.fillRect(64, 96, 180, 10);
        } else if (ed.themeKey === 'brutalist') {
          ctx.fillStyle = '#27272a';
          ctx.fillRect(36, 36, 952, 568);
          ctx.strokeStyle = ed.accent;
          ctx.lineWidth = 8;
          ctx.strokeRect(36, 36, 952, 568);
          ctx.fillStyle = ed.accent;
          ctx.fillRect(660, 74, 280, 56);
        } else if (ed.themeKey === 'glass') {
          const grad1 = ctx.createRadialGradient(260, 180, 20, 260, 180, 380);
          grad1.addColorStop(0, 'rgba(56, 189, 248, 0.42)');
          grad1.addColorStop(1, 'rgba(11, 16, 34, 0)');
          ctx.fillStyle = grad1;
          ctx.fillRect(0, 0, 1024, 640);
        } else if (ed.themeKey === 'noir') {
          const grad = ctx.createLinearGradient(0, 0, 1024, 640);
          grad.addColorStop(0, '#141418');
          grad.addColorStop(1, '#060608');
          ctx.fillStyle = grad;
          ctx.fillRect(0, 0, 1024, 640);
          ctx.strokeStyle = 'rgba(226, 163, 173, 0.45)';
          ctx.lineWidth = 1.5;
          ctx.strokeRect(42, 42, 940, 556);
        } else {
          const grad = ctx.createRadialGradient(512, 240, 30, 512, 320, 520);
          grad.addColorStop(0, 'rgba(243, 201, 105, 0.25)');
          grad.addColorStop(1, 'rgba(12, 10, 9, 0)');
          ctx.fillStyle = grad;
          ctx.fillRect(0, 0, 1024, 640);
        }

        ctx.fillStyle = muted;
        ctx.font = '600 18px "JetBrains Mono", monospace';
        ctx.fillText(\`AREEB AZHAR // EDITION \${ed.num}\`, 64, 78);
        ctx.fillStyle = ed.accent;
        ctx.fillText(\`\${ed.year}\`, 860, 78);

        ctx.strokeStyle = isLight ? 'rgba(0,0,0,0.16)' : 'rgba(255,255,255,0.14)';
        ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(64, 102); ctx.lineTo(960, 102); ctx.stroke();

        ctx.fillStyle = fg;
        ctx.font = ed.themeKey === 'noir' || ed.themeKey === 'spatial' ? '600 66px Georgia, serif' : '800 56px Inter, sans-serif';
        ctx.fillText(ed.title, 64, 205);

        ctx.fillStyle = ed.accent;
        ctx.font = '500 22px Inter, sans-serif';
        ctx.fillText(ed.subtitle, 64, 250);

        const projects = [
          { name: 'CHRONOS 3D', tag: 'Next.js 16 · Three.js · GLSL' },
          { name: 'RustBot', tag: 'Rust · Local Store · APIs' },
          { name: 'DegreeChain', tag: 'Hyperledger · Docker · AWS' }
        ];
        projects.forEach((proj, idx) => {
          const cx = 64 + idx * 306;
          const cy = 310;
          const cw = 282;
          const ch = 195;
          ctx.fillStyle = isLight ? '#ffffff' : 'rgba(255,255,255,0.06)';
          ctx.fillRect(cx, cy, cw, ch);
          ctx.strokeStyle = isLight ? 'rgba(0,0,0,0.18)' : 'rgba(255,255,255,0.15)';
          ctx.lineWidth = 1.5;
          ctx.strokeRect(cx, cy, cw, ch);
          ctx.fillStyle = ed.accent;
          ctx.fillRect(cx + 18, cy + 20, 44, 6);
          ctx.fillStyle = fg;
          ctx.font = '600 22px Inter, sans-serif';
          ctx.fillText(proj.name, cx + 18, cy + 68);
          ctx.fillStyle = muted;
          ctx.font = '400 15px "JetBrains Mono", monospace';
          ctx.fillText(proj.tag, cx + 18, cy + 100);
        });

        ctx.fillStyle = muted;
        ctx.font = '500 16px "JetBrains Mono", monospace';
        ctx.fillText(ed.stack.join('  ·  '), 64, 568);
        ctx.fillStyle = ed.accent;
        ctx.fillText('LOADING LIVE WEBSITE VIEW →', 660, 568);

        const tex = new THREE.CanvasTexture(canvas);
        tex.anisotropy = 8;
        tex.needsUpdate = true;
        return tex;
      }

      function createPlaqueTexture(ed, theme) {
        const t = theme || MARBLE_THEMES[state.themeId] || MARBLE_THEMES[DEFAULT_THEME_ID];
        const pq = t.plaque;
        const canvas = document.createElement('canvas');
        canvas.width = 512;
        canvas.height = 256;
        const ctx = canvas.getContext('2d');

        ctx.fillStyle = pq.bg;
        ctx.fillRect(0, 0, 512, 256);

        const borderGrad = ctx.createLinearGradient(0, 0, 512, 256);
        borderGrad.addColorStop(0, t.useEditionRimAccent ? ed.accent : pq.b0);
        borderGrad.addColorStop(0.5, pq.b1);
        borderGrad.addColorStop(1, pq.b2);
        ctx.strokeStyle = borderGrad;
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, 496, 240);

        ctx.fillStyle = t.useEditionRimAccent ? ed.accent : pq.num;
        ctx.font = '600 22px "JetBrains Mono", monospace';
        ctx.fillText(\`EDITION \${ed.num}  //  \${ed.year}\`, 34, 62, 444);

        ctx.fillStyle = pq.title;
        ctx.font = '600 34px Georgia, serif';
        ctx.fillText(ed.title, 34, 126, 444);

        ctx.fillStyle = pq.sub;
        ctx.font = '400 17px Inter, sans-serif';
        ctx.fillText(ed.subtitle, 34, 174, 444);

        ctx.fillStyle = pq.hint;
        ctx.font = '500 17px "JetBrains Mono", monospace';
        ctx.fillText('[ CLICK OR PRESS E TO INSPECT ]', 34, 222, 444);

        const tex = new THREE.CanvasTexture(canvas);
        tex.needsUpdate = true;
        return tex;
      }

      function createMonumentTexture(theme) {
        const t = theme || MARBLE_THEMES[DEFAULT_THEME_ID];
        const m = t.monument;
        const canvas = document.createElement('canvas');
        canvas.width = 1024;
        canvas.height = 512;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = m.bg;
        ctx.fillRect(0, 0, 1024, 512);

        const aura1 = ctx.createRadialGradient(300, 190, 20, 300, 190, 420);
        aura1.addColorStop(0, m.aura1);
        aura1.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = aura1;
        ctx.fillRect(0, 0, 1024, 512);

        const aura2 = ctx.createRadialGradient(740, 320, 20, 740, 320, 420);
        aura2.addColorStop(0, m.aura2);
        aura2.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = aura2;
        ctx.fillRect(0, 0, 1024, 512);

        const borderGrad = ctx.createLinearGradient(32, 32, 992, 480);
        borderGrad.addColorStop(0, m.b0);
        borderGrad.addColorStop(0.5, m.b1);
        borderGrad.addColorStop(1, m.b2);
        ctx.strokeStyle = borderGrad;
        ctx.lineWidth = 4;
        ctx.strokeRect(32, 32, 960, 448);

        ctx.textAlign = 'center';
        ctx.fillStyle = m.kickerCol;
        ctx.font = '500 22px "JetBrains Mono", monospace';
        ctx.fillText(m.kicker, 512, 152);

        ctx.fillStyle = m.title;
        ctx.font = '500 84px Georgia, serif';
        ctx.fillText('AREEB AZHAR', 512, 258);

        ctx.fillStyle = m.sub;
        ctx.font = '400 22px Inter, sans-serif';
        ctx.fillText('SOFTWARE ENGINEERING · 3D INTERACTIVE SYSTEMS · CHRONOS', 512, 326);

        const barGrad = ctx.createLinearGradient(310, 0, 714, 0);
        barGrad.addColorStop(0, m.b1);
        barGrad.addColorStop(0.5, m.b0);
        barGrad.addColorStop(1, m.b2);
        ctx.fillStyle = barGrad;
        ctx.fillRect(362, 352, 300, 3);

        ctx.fillStyle = m.link;
        ctx.font = '400 18px "JetBrains Mono", monospace';
        ctx.fillText('github.com/AREEB-AZHAR', 512, 404);

        const tex = new THREE.CanvasTexture(canvas);
        tex.needsUpdate = true;
        return tex;
      }

      // ============================================================
      // 5. THREE.JS LUXURY MARBLE PAVILION SETUP (8 LIVE SHADES)
      //    (Alpha-transparent WebGL layered over CSS3D live websites)
      // ============================================================
      const container = document.getElementById('canvas-container');
      const css3dContainer = document.getElementById('css3d-container');
      const css3dCameraEl = document.getElementById('css3d-camera');

      const scene = new THREE.Scene();
      scene.background = null;
      scene.fog = new THREE.FogExp2(0xf6e3e6, 0.0085);

      const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 120);
      camera.rotation.order = 'YXZ';

      // Automatic quality tier (no user toggle): low = touch / low-memory, medium = few cores, high = desktop
      const QUALITY_TIER = (isCoarsePointer || (navigator.deviceMemory && navigator.deviceMemory <= 4) || (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4))
        ? 'low' : ((navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 6) ? 'medium' : 'high');
      const TIER_DPR_MAX = { low: 1, medium: 1.25, high: 1.75 }[QUALITY_TIER];
      const TIER_DPR_MIN = 0.75;
      let currentDpr = Math.min(window.devicePixelRatio || 1, TIER_DPR_MAX);
      let lastInputMs = performance.now();
      ['pointermove', 'pointerdown', 'keydown', 'touchstart', 'wheel'].forEach(function (evName) {
        window.addEventListener(evName, function () { lastInputMs = performance.now(); }, { passive: true });
      });

      let renderer;
      try {
        renderer = new THREE.WebGLRenderer({ alpha: true, antialias: QUALITY_TIER !== 'low', powerPreference: 'high-performance' });
        renderer.setClearColor(0x000000, 0);
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(currentDpr);
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 0.98;
        container.appendChild(renderer.domElement);
      } catch (err) {
        const fallbackSplash = document.getElementById('splash-overlay');
        if (fallbackSplash) fallbackSplash.classList.add('hidden-splash');
        container.style.cursor = 'auto';
        container.innerHTML = \`
          <div class="flex flex-col items-center justify-center h-full text-slate-100 p-8 text-center gap-4">
            <p class="max-w-md text-sm text-slate-300">WebGL is unavailable on this browser or device. Explore all five real portfolio generations in the 2D Editions Index instead.</p>
            <div class="flex flex-wrap gap-3 justify-center">
              <a href="./portfolio/" class="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-amber-200 text-slate-950 font-semibold text-sm hover:bg-amber-100 transition-colors">Enter Latest Portfolio →</a>
              <a href="./editions/" class="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/10 text-white font-medium text-sm hover:bg-white/15 transition-colors">Open 2D Editions Index</a>
            </div>
          </div>
        \`;
        return;
      }

      // Warm Luminous Rose-Quartz & Champagne Museum Lighting (dynamically re-tuned per marble theme)
      const hemiLight = new THREE.HemisphereLight(0xfff7f6, 0xdcaeb7, 0.94);
      scene.add(hemiLight);

      const dirLight = new THREE.DirectionalLight(0xfff4e4, 0.45);
      dirLight.position.set(4, 14, 10);
      scene.add(dirLight);

      const corridorLights = [];
      const corridorLightConfigs = [
        { z: 20, hex: 0xffe8d2 },
        { z: 10, hex: 0xffdce3 },
        { z: 0,  hex: 0xffe8d2 },
        { z: -10, hex: 0xffdce3 },
        { z: -20, hex: 0xffe8d2 }
      ];
      corridorLightConfigs.forEach((cfg, cfgIdx) => {
        if (QUALITY_TIER === 'low' && cfgIdx % 2 === 1) return;
        const pl = new THREE.PointLight(cfg.hex, 0.56, 26, 1.6);
        pl.position.set(0, 7.6, cfg.z);
        scene.add(pl);
        corridorLights.push(pl);
      });

      // Bookmatched Rose-Quartz & 24K Gold Foil Agate (Walls & Ceiling) + Sculpted Rose-Gold Silk (Floor, Benches & Pedestals)
      const wallSideTex = createBookmatchedMarbleSet('./textures/rose-agate-gold.webp', {
        variant: 'agate', repeatX: 5, repeatY: 1
      });
      const wallEndTex = createBookmatchedMarbleSet('./textures/rose-agate-gold.webp', {
        variant: 'agate', repeatX: 2, repeatY: 1
      });
      const ceilingTex = createBookmatchedMarbleSet('./textures/rose-agate-gold.webp', {
        variant: 'agate', repeatX: 2, repeatY: 6
      });
      const floorSilkTex = createBookmatchedMarbleSet('./textures/rose-gold-silk.webp', {
        variant: 'silk', repeatX: 2, repeatY: 4
      });
      const columnSilkTex = createBookmatchedMarbleSet('./textures/rose-gold-silk.webp', {
        variant: 'silk', repeatX: 1, repeatY: 1
      });

      const wallSideMat = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        map: wallSideTex.map,
        bumpMap: wallSideTex.bump,
        bumpScale: 0.013,
        emissiveMap: wallSideTex.emissive,
        emissive: new THREE.Color(0xffe5a0),
        emissiveIntensity: 0.30,
        roughness: 0.24,
        metalness: 0.08
      });
      const wallEndMat = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        map: wallEndTex.map,
        bumpMap: wallEndTex.bump,
        bumpScale: 0.013,
        emissiveMap: wallEndTex.emissive,
        emissive: new THREE.Color(0xffe5a0),
        emissiveIntensity: 0.30,
        roughness: 0.24,
        metalness: 0.08
      });
      const ceilingMat = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        map: ceilingTex.map,
        bumpMap: ceilingTex.bump,
        bumpScale: 0.010,
        emissiveMap: ceilingTex.emissive,
        emissive: new THREE.Color(0xffe5a0),
        emissiveIntensity: 0.24,
        roughness: 0.30,
        metalness: 0.06
      });
      const floorMat = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        map: floorSilkTex.map,
        bumpMap: floorSilkTex.bump,
        bumpScale: 0.015,
        emissiveMap: floorSilkTex.emissive,
        emissive: new THREE.Color(0xffd3bc),
        emissiveIntensity: 0.16,
        roughness: 0.14,
        metalness: 0.18
      });
      const ribMat = new THREE.MeshStandardMaterial({
        color: 0xf7e3e6,
        bumpMap: wallEndTex.bump,
        bumpScale: 0.008,
        roughness: 0.34,
        metalness: 0.08
      });
      const goldMat = new THREE.MeshStandardMaterial({
        color: 0xf0c76e,
        roughness: 0.22,
        metalness: 0.70,
        emissive: new THREE.Color(0x6e4a10),
        emissiveIntensity: 0.34
      });
      const roseGoldTrimMat = new THREE.MeshStandardMaterial({
        color: 0xe6a199,
        roughness: 0.24,
        metalness: 0.66,
        emissive: new THREE.Color(0x5a2824),
        emissiveIntensity: 0.28
      });
      const baseTrimMat = new THREE.MeshStandardMaterial({
        color: 0xf0c76e,
        roughness: 0.22,
        metalness: 0.70,
        emissive: new THREE.Color(0x6e4a10),
        emissiveIntensity: 0.34
      });
      const crownTrimMat = new THREE.MeshStandardMaterial({
        color: 0xf0c76e,
        roughness: 0.22,
        metalness: 0.70,
        emissive: new THREE.Color(0x6e4a10),
        emissiveIntensity: 0.34
      });

      const floor = new THREE.Mesh(new THREE.PlaneGeometry(18, 58), floorMat);
      floor.rotation.x = -Math.PI / 2;
      scene.add(floor);

      const ceiling = new THREE.Mesh(new THREE.PlaneGeometry(18, 58), ceilingMat);
      ceiling.rotation.x = Math.PI / 2;
      ceiling.position.set(0, 9, 0);
      scene.add(ceiling);

      const leftWall = new THREE.Mesh(new THREE.PlaneGeometry(58, 9), wallSideMat);
      leftWall.rotation.y = Math.PI / 2;
      leftWall.position.set(-9, 4.5, 0);
      scene.add(leftWall);

      const rightWall = new THREE.Mesh(new THREE.PlaneGeometry(58, 9), wallSideMat);
      rightWall.rotation.y = -Math.PI / 2;
      rightWall.position.set(9, 4.5, 0);
      scene.add(rightWall);

      const backWall = new THREE.Mesh(new THREE.PlaneGeometry(18, 9), wallEndMat);
      backWall.position.set(0, 4.5, -28);
      scene.add(backWall);

      const entranceWall = new THREE.Mesh(new THREE.PlaneGeometry(18, 9), wallEndMat);
      entranceWall.rotation.y = Math.PI;
      entranceWall.position.set(0, 4.5, 28);
      scene.add(entranceWall);

      // Architectural baseboards & crown molding along all side walls
      [-8.95, 8.95].forEach(x => {
        const baseTrim = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.14, 56), baseTrimMat);
        baseTrim.position.set(x, 0.07, 0);
        scene.add(baseTrim);

        const crownTrim = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.10, 56), crownTrimMat);
        crownTrim.position.set(x, 8.92, 0);
        scene.add(crownTrim);
      });

      // Single reused CanvasTexture for Monument Wall Plaque
      const monumentTex = createMonumentTexture();
      const monumentFrameMat = createDichroicMaterial(0.45);
      const monumentFrame = new THREE.Mesh(
        new THREE.BoxGeometry(10.0, 5.2, 0.18),
        monumentFrameMat
      );
      monumentFrame.position.set(0, 4.1, -27.84);
      scene.add(monumentFrame);

      const monumentMat = new THREE.MeshStandardMaterial({
        map: monumentTex,
        emissiveMap: monumentTex,
        emissive: new THREE.Color(0xffffff),
        emissiveIntensity: 0.56,
        roughness: 0.32
      });
      const monumentMesh = new THREE.Mesh(new THREE.PlaneGeometry(9.6, 4.8), monumentMat);
      monumentMesh.position.set(0, 4.1, -27.72);
      scene.add(monumentMesh);

      // Inlaid corridor guide rails along the marble floor
      const goldStripTex = createGoldStripTexture();
      const stripMat = new THREE.MeshBasicMaterial({ map: goldStripTex, transparent: true, opacity: 0.88 });
      [-2.8, 2.8].forEach(x => {
        const strip = new THREE.Mesh(new THREE.PlaneGeometry(0.07, 50), stripMat);
        strip.rotation.x = -Math.PI / 2;
        strip.position.set(x, 0.016, -1);
        scene.add(strip);
      });

      // Seed Rose Agate texture bundle in cache to guarantee zero duplicate texture creation
      themeTextureCache['rose-agate'] = {
        wallSide: wallSideTex,
        wallEnd: wallEndTex,
        ceiling: ceilingTex,
        floor: floorSilkTex,
        column: columnSilkTex,
        strip: goldStripTex,
        monument: monumentTex
      };

      // Structural bay pillars & ceiling beams with per-bay themeable inlays
      const bayPillarZs = [26, 19, 5, -9, -23];
      const bayInlayMats = [];
      bayPillarZs.forEach((z, idx) => {
        const inlayMat = new THREE.MeshStandardMaterial({
          color: idx % 2 === 0 ? 0xf0c76e : 0xe6a199,
          roughness: 0.24,
          metalness: 0.68,
          emissive: new THREE.Color(idx % 2 === 0 ? 0x6e4a10 : 0x5a2824),
          emissiveIntensity: 0.32
        });
        bayInlayMats.push(inlayMat);

        [-8.6, 8.6].forEach(x => {
          const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.8, 9, 0.9), ribMat);
          pillar.position.set(x, 4.5, z);
          scene.add(pillar);

          const inlay = new THREE.Mesh(new THREE.BoxGeometry(0.065, 8.85, 0.08), inlayMat);
          inlay.position.set(x > 0 ? x - 0.41 : x + 0.41, 4.5, z);
          scene.add(inlay);
        });
        const beam = new THREE.Mesh(new THREE.BoxGeometry(18, 0.65, 0.88), ribMat);
        beam.position.set(0, 8.68, z);
        scene.add(beam);

        const beamStripe = new THREE.Mesh(new THREE.BoxGeometry(17.2, 0.055, 0.075), inlayMat);
        beamStripe.position.set(0, 8.34, z);
        scene.add(beamStripe);
      });

      const skylightMats = [];
      [22.5, 12, -2, -16].forEach((z) => {
        const skyMat = new THREE.MeshBasicMaterial({ color: 0xfff1dc, transparent: true, opacity: 0.88 });
        skylightMats.push(skyMat);
        const skyStrip = new THREE.Mesh(new THREE.PlaneGeometry(6.0, 0.32), skyMat);
        skyStrip.rotation.x = Math.PI / 2;
        skyStrip.position.set(0, 8.95, z);
        scene.add(skyStrip);
      });

      const solidObstacles = [];

      function resolveObstacleCollisions(pos, radius) {
        for (let i = 0; i < solidObstacles.length; i++) {
          const box = solidObstacles[i];
          const closestX = Math.max(box.minX, Math.min(pos.x, box.maxX));
          const closestZ = Math.max(box.minZ, Math.min(pos.z, box.maxZ));
          const dx = pos.x - closestX;
          const dz = pos.z - closestZ;
          const distSq = dx * dx + dz * dz;
          if (distSq < radius * radius) {
            if (distSq > 1e-6) {
              const dist = Math.sqrt(distSq);
              const overlap = radius - dist;
              pos.x += (dx / dist) * overlap;
              pos.z += (dz / dist) * overlap;
            } else {
              const toLeft = Math.abs(pos.x - box.minX);
              const toRight = Math.abs(box.maxX - pos.x);
              const toFront = Math.abs(pos.z - box.minZ);
              const toBack = Math.abs(box.maxZ - pos.z);
              const minPen = Math.min(toLeft, toRight, toFront, toBack);
              if (minPen === toLeft) pos.x = box.minX - radius;
              else if (minPen === toRight) pos.x = box.maxX + radius;
              else if (minPen === toFront) pos.z = box.minZ - radius;
              else pos.z = box.maxZ + radius;
            }
          }
        }
      }

      // Sculpted marble benches & pedestals with metallic trim accents
      const pedestalBaseMat = new THREE.MeshStandardMaterial({ color: 0x2a141c, roughness: 0.30, metalness: 0.55 });
      const pedestalColMat = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        map: columnSilkTex.map,
        bumpMap: columnSilkTex.bump,
        bumpScale: 0.015,
        emissiveMap: columnSilkTex.emissive,
        emissive: new THREE.Color(0xffd8be),
        emissiveIntensity: 0.22,
        roughness: 0.20,
        metalness: 0.16
      });
      const exhibitPlinthMat = new THREE.MeshStandardMaterial({ color: 0x221017, roughness: 0.30, metalness: 0.55 });
      const exhibitFrameMat = new THREE.MeshStandardMaterial({ color: 0x1d0e14, roughness: 0.26, metalness: 0.78 });

      const benchGroup = new THREE.Group();
      const benchTop = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.14, 4.2), pedestalColMat);
      benchTop.position.set(0, 0.52, 5);
      benchGroup.add(benchTop);
      [-1.5, 1.5].forEach(dz => {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.45, 0.18), goldMat);
        leg.position.set(0, 0.225, 5 + dz);
        benchGroup.add(leg);
      });
      scene.add(benchGroup);
      solidObstacles.push({ type: 'bench', minX: -0.75, maxX: 0.75, minZ: 2.85, maxZ: 7.15 });

      const bench2 = benchGroup.clone();
      bench2.position.set(0, 0, -14);
      scene.add(bench2);
      solidObstacles.push({ type: 'bench', minX: -0.75, maxX: 0.75, minZ: -11.15, maxZ: -6.85 });

      // Volumetric Skylight Beams + Dichroic Iridescent Center Sculptures
      const rayGeo = new THREE.CylinderGeometry(1.35, 3.85, 8.8, 24, 1, true);
      const sculptureWireMat = new THREE.MeshBasicMaterial({
        color: 0xf3c969,
        wireframe: true,
        transparent: true,
        opacity: 0.50
      });

      const dichroicMats = [];
      const volumetricRayMats = [];
      const pedestalGlowRingMats = [];
      const pedestalSculptures = [];

      const pedestalConfigs = [
        { z: 12,  kind: 'icosahedron', accent: 0xf3c969, rayA: 0xffe4aa, rayB: 0xf8bcc6, phase: 0.0 },
        { z: -2,  kind: 'torusKnot',   accent: 0xf4a8b4, rayA: 0xffd2da, rayB: 0xf3c969, phase: 0.34 },
        { z: -16, kind: 'octahedron',  accent: 0xf3c969, rayA: 0xffe4aa, rayB: 0xe69aa6, phase: 0.67 }
      ];

      pedestalConfigs.forEach((cfg, idx) => {
        const volMat = createVolumetricRayMaterial(cfg.rayA, cfg.rayB);
        volumetricRayMats.push(volMat);
        const ray = new THREE.Mesh(rayGeo, volMat);
        ray.position.set(0, 4.5, cfg.z);
        scene.add(ray);

        const pedGroup = new THREE.Group();
        pedGroup.position.set(0, 0, cfg.z);

        const basePlinth = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.16, 1.45), pedestalBaseMat);
        basePlinth.position.y = 0.08;
        pedGroup.add(basePlinth);

        const column = new THREE.Mesh(new THREE.BoxGeometry(0.96, 1.06, 0.96), pedestalColMat);
        column.position.y = 0.69;
        pedGroup.add(column);

        const goldCap = new THREE.Mesh(new THREE.BoxGeometry(1.08, 0.07, 1.08), goldMat);
        goldCap.position.y = 1.255;
        pedGroup.add(goldCap);

        const glowRingMat = new THREE.MeshBasicMaterial({ color: cfg.accent, side: THREE.DoubleSide, transparent: true, opacity: 0.85 });
        pedestalGlowRingMats.push(glowRingMat);
        const glowRing = new THREE.Mesh(
          new THREE.RingGeometry(0.32, 0.45, 32),
          glowRingMat
        );
        glowRing.rotation.x = -Math.PI / 2;
        glowRing.position.y = 1.295;
        pedGroup.add(glowRing);

        const artPivot = new THREE.Group();
        artPivot.position.y = 2.08;

        const dMat = createDichroicMaterial(cfg.phase);
        dichroicMats.push(dMat);

        if (cfg.kind === 'icosahedron') {
          const core = new THREE.Mesh(new THREE.IcosahedronGeometry(0.48, 0), dMat);
          const ring = new THREE.Mesh(new THREE.TorusGeometry(0.70, 0.028, 14, 52), goldMat);
          ring.rotation.x = Math.PI / 3;
          artPivot.add(core);
          artPivot.add(ring);
        } else if (cfg.kind === 'torusKnot') {
          const knot = new THREE.Mesh(new THREE.TorusKnotGeometry(0.36, 0.115, 84, 16), dMat);
          const halo = new THREE.Mesh(new THREE.IcosahedronGeometry(0.68, 1), sculptureWireMat);
          artPivot.add(knot);
          artPivot.add(halo);
        } else {
          const inner = new THREE.Mesh(new THREE.OctahedronGeometry(0.45, 0), dMat);
          const outer = new THREE.Mesh(new THREE.DodecahedronGeometry(0.66, 0), sculptureWireMat);
          artPivot.add(inner);
          artPivot.add(outer);
        }

        pedGroup.add(artPivot);
        scene.add(pedGroup);

        pedestalSculptures.push({ pivot: artPivot, baseY: 2.08, phase: idx * 2.1 });
        solidObstacles.push({ type: 'pedestal', minX: -0.78, maxX: 0.78, minZ: cfg.z - 0.78, maxZ: cfg.z + 0.78 });
      });

      // Floating ambient glitter dust motes (color spectrum updates live per marble theme)
      const particleCount = QUALITY_TIER === 'low' ? 80 : (QUALITY_TIER === 'medium' ? 180 : 300);
      const pGeo = new THREE.BufferGeometry();
      const pPos = new Float32Array(particleCount * 3);
      const pColors = new Float32Array(particleCount * 3);
      const particleSpectrum = [
        new THREE.Color(0xf5cd72),
        new THREE.Color(0xffe7aa),
        new THREE.Color(0xf6b8c0),
        new THREE.Color(0xe69891),
        new THREE.Color(0xfff2f4)
      ];
      for (let i = 0; i < particleCount; i++) {
        pPos[i * 3] = (Math.random() - 0.5) * 16;
        pPos[i * 3 + 1] = 0.4 + Math.random() * 8.0;
        pPos[i * 3 + 2] = (Math.random() - 0.5) * 52;
        const c = particleSpectrum[i % particleSpectrum.length];
        pColors[i * 3] = c.r;
        pColors[i * 3 + 1] = c.g;
        pColors[i * 3 + 2] = c.b;
      }
      pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
      pGeo.setAttribute('color', new THREE.BufferAttribute(pColors, 3));
      const pMat = new THREE.PointsMaterial({
        size: 0.072,
        vertexColors: true,
        transparent: true,
        opacity: 0.68,
        depthWrite: false
      });
      const dustParticles = new THREE.Points(pGeo, pMat);
      scene.add(dustParticles);

      // ============================================================
      // 6. HYBRID CSS3D + WEBGL LIVE WEBSITE MONOLITH EXHIBITS
      // ============================================================
      const SCREEN_WORLD_W = 4.96;
      const SCREEN_WORLD_H = 3.1;
      const CSS_IFRAME_W = 1280;
      const CSS_IFRAME_H = 800;
      const CSS_SCALE_X = SCREEN_WORLD_W / CSS_IFRAME_W;
      const CSS_SCALE_Y = SCREEN_WORLD_H / CSS_IFRAME_H;

      const cutoutMat = new THREE.MeshBasicMaterial({
        color: 0x000000,
        opacity: 0,
        transparent: false,
        blending: THREE.NoBlending,
        fog: false,
        side: THREE.FrontSide
      });

      function eps(value) {
        return Math.abs(value) < 1e-10 ? 0 : value;
      }

      function getCameraCSSMatrix(matrix) {
        const e = matrix.elements;
        return 'matrix3d(' +
          eps(e[0]) + ',' + eps(-e[1]) + ',' + eps(e[2]) + ',' + eps(e[3]) + ',' +
          eps(e[4]) + ',' + eps(-e[5]) + ',' + eps(e[6]) + ',' + eps(e[7]) + ',' +
          eps(e[8]) + ',' + eps(-e[9]) + ',' + eps(e[10]) + ',' + eps(e[11]) + ',' +
          eps(e[12]) + ',' + eps(-e[13]) + ',' + eps(e[14]) + ',' + eps(e[15]) +
        ')';
      }

      function getObjectCSSMatrix(matrix) {
        const e = matrix.elements;
        return 'matrix3d(' +
          eps(e[0]) + ',' + eps(e[1]) + ',' + eps(e[2]) + ',' + eps(e[3]) + ',' +
          eps(-e[4]) + ',' + eps(-e[5]) + ',' + eps(-e[6]) + ',' + eps(-e[7]) + ',' +
          eps(e[8]) + ',' + eps(e[9]) + ',' + eps(e[10]) + ',' + eps(e[11]) + ',' +
          eps(e[12]) + ',' + eps(e[13]) + ',' + eps(e[14]) + ',' + eps(e[15]) +
        ')';
      }

      function resolvePreviewUrl(ed) {
        return ed.previewUrl || ed.url || './portfolio/?preview=1';
      }

      const exhibitObjects = [];
      const clickableMeshes = [];
      const LIVE_RADIUS = 6.5, LIVE_IDLE_MS = 400;
      const MAX_LIVE_WALLS = isCoarsePointer ? 0 : 1;
      let lastLivePickMs = 0, lastMoveMs = 0;
      const lastLivePos = new THREE.Vector3(1e9, 0, 0);

      function mountWallIframe(obj) {
        if (obj.iframeEl) return;
        const iframe = document.createElement('iframe');
        iframe.src = resolvePreviewUrl(obj.edition);
        iframe.title = obj.edition.title + ' live wall canvas';
        iframe.loading = 'eager';
        iframe.tabIndex = -1;
        iframe.setAttribute('aria-hidden', 'true');
        iframe.setAttribute('scrolling', 'no');
        iframe.addEventListener('load', () => {
          obj.iframeLoaded = true;
        });
        obj.cssScreenEl.appendChild(iframe);
        obj.iframeEl = iframe;
      }

      function unmountWallIframe(obj) {
        if (!obj.iframeEl) return;
        obj.iframeEl.src = 'about:blank';
        obj.iframeEl.remove();
        obj.iframeEl = null;
        obj.iframeLoaded = false;
      }

      function buildExhibits() {
        editions.forEach((ed) => {
          const isLeft = ed.wing === 'left';
          const xWall = isLeft ? -8.35 : 8.35;
          const rotY = isLeft ? Math.PI / 2 : -Math.PI / 2;

          const group = new THREE.Group();
          group.position.set(xWall, 0, ed.zPos);
          group.rotation.y = rotY;

          const plinth = new THREE.Mesh(
            new THREE.BoxGeometry(5.6, 0.42, 0.85),
            exhibitPlinthMat
          );
          plinth.position.set(0, 0.21, 0.25);
          group.add(plinth);

          const plinthGoldTrim = new THREE.Mesh(new THREE.BoxGeometry(5.64, 0.04, 0.88), goldMat);
          plinthGoldTrim.position.set(0, 0.42, 0.25);
          group.add(plinthGoldTrim);

          const frameMesh = new THREE.Mesh(
            new THREE.BoxGeometry(5.26, 3.38, 0.18),
            exhibitFrameMat
          );
          frameMesh.position.set(0, 2.75, 0.08);
          group.add(frameMesh);

          const rimMat = new THREE.MeshBasicMaterial({
            color: new THREE.Color(0xf3c969),
            transparent: true,
            opacity: 0.62
          });
          const rimMesh = new THREE.Mesh(new THREE.BoxGeometry(5.38, 3.50, 0.06), rimMat);
          rimMesh.position.set(0, 2.75, 0.02);
          group.add(rimMesh);

          const artTex = createPortfolioTexture(ed);
          const fallbackScreenMat = new THREE.MeshStandardMaterial({
            map: artTex,
            emissiveMap: artTex,
            emissive: new THREE.Color(0xffffff),
            emissiveIntensity: 0.68,
            roughness: 0.25,
            metalness: 0.08
          });

          // Upgrade wall canvas to crisp real WebP screenshot poster (loads async, zero iframe cost)
          (function loadWallPoster(mat, editionId) {
            const pImg = new Image();
            pImg.decoding = 'async';
            pImg.onload = () => {
              const pTex = new THREE.Texture(pImg);
              pTex.encoding = THREE.sRGBEncoding;
              pTex.minFilter = THREE.LinearFilter;
              pTex.magFilter = THREE.LinearFilter;
              pTex.generateMipmaps = false;
              pTex.anisotropy = ({ low: 2, medium: 4, high: 8 }[QUALITY_TIER] || 4);
              pTex.needsUpdate = true;
              const prev = mat.map;
              mat.map = pTex;
              mat.emissiveMap = pTex;
              mat.needsUpdate = true;
              if (prev && prev !== pTex) prev.dispose();
            };
            pImg.src = './posters/' + editionId + '.webp';
          })(fallbackScreenMat, ed.id);
          const screenMesh = new THREE.Mesh(new THREE.PlaneGeometry(SCREEN_WORLD_W, SCREEN_WORLD_H), fallbackScreenMat);
          screenMesh.position.set(0, 2.75, 0.18);
          screenMesh.userData.editionId = ed.id;
          group.add(screenMesh);
          clickableMeshes.push(screenMesh);

          const plaqueTex = createPlaqueTexture(ed);
          const plaqueMesh = new THREE.Mesh(
            new THREE.PlaneGeometry(1.15, 0.58),
            new THREE.MeshStandardMaterial({
              map: plaqueTex,
              emissiveMap: plaqueTex,
              emissive: new THREE.Color(0xffffff),
              emissiveIntensity: 0.48,
              roughness: 0.38
            })
          );
          plaqueMesh.position.set(3.25, 1.65, 0.12);
          plaqueMesh.userData.editionId = ed.id;
          group.add(plaqueMesh);
          clickableMeshes.push(plaqueMesh);

          const accentLight = new THREE.PointLight(new THREE.Color(0xffe0b2), 0.58, 10, 1.75);
          accentLight.position.set(0, 5.2, 2.2);
          group.add(accentLight);

          const poolMat = new THREE.MeshBasicMaterial({
            color: new THREE.Color(0xf3c969),
            transparent: true,
            opacity: 0.11,
            blending: THREE.AdditiveBlending,
            depthWrite: false
          });
          const pool = new THREE.Mesh(new THREE.PlaneGeometry(5.4, 2.8), poolMat);
          pool.rotation.x = -Math.PI / 2;
          pool.position.set(0, 0.02, 1.8);
          group.add(pool);

          scene.add(group);

          group.updateMatrixWorld(true);
          screenMesh.updateWorldMatrix(true, false);
          const scaledMatrix = screenMesh.matrixWorld.clone().multiply(
            new THREE.Matrix4().makeScale(CSS_SCALE_X, CSS_SCALE_Y, 1)
          );

          const cssScreenEl = document.createElement('div');
          cssScreenEl.className = 'css3d-screen';
          cssScreenEl.style.background = ed.bgHex || '#0b0d14';
          cssScreenEl.style.transform = getObjectCSSMatrix(scaledMatrix) + ' translate(-50%,-50%)';
          css3dCameraEl.appendChild(cssScreenEl);

          const viewX = isLeft ? -3.2 : 3.2;
          const viewYaw = isLeft ? Math.PI / 2 : -Math.PI / 2;
          const worldScreenX = xWall + (isLeft ? 0.18 : -0.18);

          const exhibitObj = {
            edition: ed,
            group,
            screenMesh,
            fallbackScreenMat,
            plaqueMesh,
            rimMat,
            accentLight,
            poolMat,
            cssScreenEl,
            iframeEl: null,
            iframeLoaded: false,
            viewPos: new THREE.Vector3(viewX, 2.1, ed.zPos),
            viewYaw,
            worldCenter: new THREE.Vector3(worldScreenX, 2.75, ed.zPos),
            edgeA: new THREE.Vector3(worldScreenX, 2.75, ed.zPos - SCREEN_WORLD_W * 0.5),
            edgeB: new THREE.Vector3(worldScreenX, 2.75, ed.zPos + SCREEN_WORLD_W * 0.5),
            normalX: isLeft ? 1 : -1
          };

          exhibitObjects.push(exhibitObj);
        });
      }

      buildExhibits();

      function updateCSS3DLayer() {
        const w = window.innerWidth;
        const h = window.innerHeight;
        const widthHalf = w * 0.5;
        const heightHalf = h * 0.5;
        const fov = camera.projectionMatrix.elements[5] * heightHalf;

        css3dContainer.style.perspective = fov + 'px';
        css3dCameraEl.style.transform =
          'translate3d(' + widthHalf + 'px,' + heightHalf + 'px,' + fov + 'px) ' +
          getCameraCSSMatrix(camera.matrixWorldInverse);

        const suspendForModal = state.mode === 'modal';
        const camInv = camera.matrixWorldInverse;

        // Live walls are on demand: at most ONE live iframe (desktop), none on touch devices.
        const nowMs = performance.now();
        if (nowMs - lastLivePickMs > 250) {
          lastLivePickMs = nowMs;
          if (camera.position.distanceToSquared(lastLivePos) > 0.01) { lastLivePos.copy(camera.position); lastMoveMs = nowMs; }
          let want = null;
          if (MAX_LIVE_WALLS > 0 && state.liveWalls && !suspendForModal && state.mode === 'explore' && nowMs - lastMoveMs > LIVE_IDLE_MS) {
            let bestD = LIVE_RADIUS;
            for (let i = 0; i < exhibitObjects.length; i++) {
              const o = exhibitObjects[i];
              const d = camera.position.distanceTo(o.worldCenter);
              if (d < bestD && (camera.position.x - o.worldCenter.x) * o.normalX > 0.1) { bestD = d; want = o; }
            }
          }
          for (let i = 0; i < exhibitObjects.length; i++) {
            if (exhibitObjects[i] === want) mountWallIframe(want);
            else unmountWallIframe(exhibitObjects[i]);
          }
        }

        for (let i = 0; i < exhibitObjects.length; i++) {
          const obj = exhibitObjects[i];

          const centerCamZ = scratchCamSpace.copy(obj.worldCenter).applyMatrix4(camInv).z;
          const edgeAZ = scratchPos.copy(obj.edgeA).applyMatrix4(camInv).z;
          const edgeBZ = scratchPos.copy(obj.edgeB).applyMatrix4(camInv).z;
          const facingFront = (camera.position.x - obj.worldCenter.x) * obj.normalX > 0.1;

          const safeInFront = facingFront && centerCamZ < -0.55 && edgeAZ < -0.25 && edgeBZ < -0.25;
          const showLive = state.liveWalls && !suspendForModal && obj.iframeLoaded && safeInFront;

          if (showLive) {
            if (obj.screenMesh.material !== cutoutMat) obj.screenMesh.material = cutoutMat;
            if (obj.cssScreenEl.style.visibility !== 'visible') obj.cssScreenEl.style.visibility = 'visible';
          } else {
            if (obj.screenMesh.material !== obj.fallbackScreenMat) obj.screenMesh.material = obj.fallbackScreenMat;
            if (obj.cssScreenEl.style.visibility !== 'hidden') obj.cssScreenEl.style.visibility = 'hidden';
          }
        }
      }

      function refreshExhibitTextures(edId) {
        const obj = exhibitObjects.find(o => o.edition.id === edId);
        if (!obj) return;
        const ed = editions.find(e => e.id === edId);
        obj.edition = ed;

        const oldScreenTex = obj.fallbackScreenMat.map;
        const newTex = createPortfolioTexture(ed);
        obj.fallbackScreenMat.map = newTex;
        obj.fallbackScreenMat.emissiveMap = newTex;
        obj.fallbackScreenMat.needsUpdate = true;
        if (oldScreenTex) oldScreenTex.dispose();

        const oldPlaqueTex = obj.plaqueMesh.material.map;
        const newPlaque = createPlaqueTexture(ed);
        obj.plaqueMesh.material.map = newPlaque;
        obj.plaqueMesh.material.emissiveMap = newPlaque;
        obj.plaqueMesh.material.needsUpdate = true;
        if (oldPlaqueTex) oldPlaqueTex.dispose();

        if (obj.iframeEl) {
          obj.iframeLoaded = false;
          obj.iframeEl.src = resolvePreviewUrl(ed);
        }

        const activeTheme = MARBLE_THEMES[state.themeId] || MARBLE_THEMES[DEFAULT_THEME_ID];
        if (activeTheme.useEditionRimAccent) {
          obj.rimMat.color.set(ed.accent);
          obj.accentLight.color.set(ed.accent);
          obj.poolMat.color.set(ed.accent);
        } else {
          obj.rimMat.color.setHex(activeTheme.exhibitRimHex);
          obj.accentLight.color.setHex(activeTheme.exhibitLightHex);
          obj.poolMat.color.setHex(activeTheme.exhibitPoolHex);
        }
      }

      // ============================================================
      // 6.5 PUBLIC MARBLE THEME SWITCHER & LIVE 3D PAVILION SYNC
      // ============================================================
      function updateStandardMaterial(mat, texTriple, spec) {
        mat.color.setHex(spec.color !== undefined ? spec.color : 0xffffff);
        mat.map = texTriple.map;
        mat.bumpMap = texTriple.bump;
        mat.bumpScale = spec.bumpScale;
        mat.emissiveMap = texTriple.emissive;
        mat.emissive.setHex(spec.emissive);
        mat.emissiveIntensity = spec.emissiveIntensity;
        mat.roughness = spec.roughness;
        mat.metalness = spec.metalness;
        mat.needsUpdate = true;
      }

      function applyMetallicSpec(mat, spec) {
        mat.color.setHex(spec.color);
        mat.roughness = spec.roughness;
        mat.metalness = spec.metalness;
        mat.emissive.setHex(spec.emissive);
        mat.emissiveIntensity = spec.emissiveIntensity;
        mat.needsUpdate = true;
      }

      function applyDichroicSpec(mat, d) {
        mat.uniforms.uPrismMode.value = d.prism;
        mat.uniforms.uColor0.value.set(d.c0[0], d.c0[1], d.c0[2]);
        mat.uniforms.uColor1.value.set(d.c1[0], d.c1[1], d.c1[2]);
        mat.uniforms.uColor2.value.set(d.c2[0], d.c2[1], d.c2[2]);
        mat.uniforms.uColor3.value.set(d.c3[0], d.c3[1], d.c3[2]);
        mat.uniforms.uSpecColor.value.set(d.spec[0], d.spec[1], d.spec[2]);
      }

      function updateThemePickerActiveState() {
        const theme = MARBLE_THEMES[state.themeId] || MARBLE_THEMES[DEFAULT_THEME_ID];
        const hallEl = document.getElementById('hud-pavilion-name');
        const btnLabel = document.getElementById('label-marble-theme');
        const splashLabel = document.getElementById('splash-pavilion-label');
        const splashDesc = document.getElementById('splash-description');
        if (hallEl) hallEl.textContent = theme.hallBadge;
        if (btnLabel) btnLabel.textContent = theme.shortName;
        if (splashLabel) splashLabel.textContent = theme.pavilionLabel;
        if (splashDesc) splashDesc.textContent = theme.description;

        const metaTheme = document.querySelector('meta[name="theme-color"]');
        if (metaTheme) metaTheme.setAttribute('content', theme.metaColor);
        document.title = 'Areeb Azhar — ' + theme.titleSuffix;

        document.querySelectorAll('[data-theme-option]').forEach((btn) => {
          const isActive = btn.dataset.themeOption === theme.id;
          btn.classList.toggle('is-active', isActive);
          btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
          const check = btn.querySelector('[data-theme-check]');
          if (check) check.classList.toggle('hidden', !isActive);
        });
      }

      function applyTheme(themeId, options = {}) {
        const id = resolveThemeId(themeId);
        const theme = MARBLE_THEMES[id];
        const prevId = state.themeId;
        if (prevId === id && !options.force) {
          updateThemePickerActiveState();
          return;
        }
        state.themeId = id;
        document.documentElement.dataset.theme = id;
        if (!options.skipSave) persistThemeId(id);

        const texSet = getThemeTextures(id);

        // 1. Fog, Exposure & Lighting Mood
        scene.fog.color.setHex(theme.fogColor);
        scene.fog.density = theme.fogDensity;
        renderer.toneMappingExposure = theme.exposure;

        hemiLight.color.setHex(theme.hemiSky);
        hemiLight.groundColor.setHex(theme.hemiGround);
        hemiLight.intensity = theme.hemiIntensity;

        dirLight.color.setHex(theme.dirColor);
        dirLight.intensity = theme.dirIntensity;

        for (let i = 0; i < corridorLights.length; i++) {
          corridorLights[i].color.setHex(theme.corridorLights[i % theme.corridorLights.length]);
          corridorLights[i].intensity = theme.corridorIntensity;
        }

        // 2. Architectural Stone, Walls, Ceiling, Floor, Benches & Pedestals
        updateStandardMaterial(wallSideMat, texSet.wallSide, theme.wallMat);
        updateStandardMaterial(wallEndMat, texSet.wallEnd, theme.wallMat);
        updateStandardMaterial(ceilingMat, texSet.ceiling, theme.ceilingMat);
        updateStandardMaterial(floorMat, texSet.floor, theme.floorMat);
        updateStandardMaterial(pedestalColMat, texSet.column, theme.pedestalColMat);

        ribMat.color.setHex(theme.ribMat.color);
        ribMat.bumpMap = texSet.wallEnd.bump;
        ribMat.bumpScale = theme.ribMat.bumpScale;
        ribMat.roughness = theme.ribMat.roughness;
        ribMat.metalness = theme.ribMat.metalness;
        ribMat.needsUpdate = true;

        applyMetallicSpec(goldMat, theme.primaryTrim);
        applyMetallicSpec(roseGoldTrimMat, theme.secondaryTrim);

        // Baseboard & Crown Molding Trim (unlit neon for Prismatic; brushed metal for luxury marbles)
        if (theme.trimUnlit) {
          baseTrimMat.color.setHex(theme.baseTrimHex);
          baseTrimMat.emissive.setHex(theme.baseTrimHex);
          baseTrimMat.emissiveIntensity = 0.92;
          baseTrimMat.roughness = 0.15;
          baseTrimMat.metalness = 0.2;
          crownTrimMat.color.setHex(theme.crownTrimHex);
          crownTrimMat.emissive.setHex(theme.crownTrimHex);
          crownTrimMat.emissiveIntensity = 0.92;
          crownTrimMat.roughness = 0.15;
          crownTrimMat.metalness = 0.2;
        } else {
          applyMetallicSpec(baseTrimMat, theme.primaryTrim);
          baseTrimMat.color.setHex(theme.baseTrimHex);
          applyMetallicSpec(crownTrimMat, theme.primaryTrim);
          crownTrimMat.color.setHex(theme.crownTrimHex);
        }

        // Per-Bay Pillar & Beam Inlays
        for (let i = 0; i < bayInlayMats.length; i++) {
          const bm = bayInlayMats[i];
          const hex = theme.bayInlays[i % theme.bayInlays.length];
          if (theme.bayInlayUnlit) {
            bm.color.setHex(hex);
            bm.emissive.setHex(hex);
            bm.emissiveIntensity = 0.92;
            bm.roughness = 0.18;
            bm.metalness = 0.22;
          } else {
            const spec = i % 2 === 0 ? theme.primaryTrim : theme.secondaryTrim;
            applyMetallicSpec(bm, spec);
            bm.color.setHex(hex);
          }
        }

        // Skylight Strips & Floor Guide Rails
        for (let i = 0; i < skylightMats.length; i++) {
          skylightMats[i].color.setHex(theme.skylights[i % theme.skylights.length]);
          skylightMats[i].opacity = theme.skylightOpacity;
        }
        stripMat.map = texSet.strip;
        stripMat.opacity = theme.stripOpacity;
        stripMat.needsUpdate = true;

        // 3. Monument Wall & Iridescent Dichroic Sculptures + Volumetric Light Beams
        monumentMat.map = texSet.monument;
        monumentMat.emissiveMap = texSet.monument;
        monumentMat.needsUpdate = true;
        applyDichroicSpec(monumentFrameMat, theme.dichroic);

        for (let i = 0; i < dichroicMats.length; i++) {
          applyDichroicSpec(dichroicMats[i], theme.dichroic);
        }
        for (let i = 0; i < volumetricRayMats.length; i++) {
          const pair = theme.rays[i % theme.rays.length];
          volumetricRayMats[i].uniforms.uColorA.value.setHex(pair[0]);
          volumetricRayMats[i].uniforms.uColorB.value.setHex(pair[1]);
          volumetricRayMats[i].uniforms.uOpacity.value = theme.rayOpacity;
        }
        for (let i = 0; i < pedestalGlowRingMats.length; i++) {
          pedestalGlowRingMats[i].color.setHex(theme.pedestalAccents[i % theme.pedestalAccents.length]);
        }

        pedestalBaseMat.color.setHex(theme.pedestalBaseHex);
        exhibitPlinthMat.color.setHex(theme.exhibitPlinthHex);
        exhibitFrameMat.color.setHex(theme.exhibitFrameHex);
        sculptureWireMat.color.setHex(theme.wireColor);
        sculptureWireMat.opacity = theme.wireOpacity;

        // 4. Ambient Glitter Dust Motes
        const pColorAttr = pGeo.attributes.color;
        const pColArr = pColorAttr.array;
        const tmpCol = new THREE.Color();
        for (let i = 0; i < particleCount; i++) {
          tmpCol.setHex(theme.particles[i % theme.particles.length]);
          pColArr[i * 3] = tmpCol.r;
          pColArr[i * 3 + 1] = tmpCol.g;
          pColArr[i * 3 + 2] = tmpCol.b;
        }
        pColorAttr.needsUpdate = true;
        pMat.size = theme.particleSize;
        pMat.opacity = theme.particleOpacity;
        pMat.blending = theme.particleAdditive ? THREE.AdditiveBlending : THREE.NormalBlending;
        pMat.needsUpdate = true;

        // 5. Exhibit Rim Lighting, Floor Pools & Plaques (dispose previous plaque texture cleanly)
        const needPlaqueRefresh = prevId !== id || !options.skipPlaqueOnFirst;
        for (let i = 0; i < exhibitObjects.length; i++) {
          const obj = exhibitObjects[i];
          if (theme.useEditionRimAccent) {
            obj.rimMat.color.set(obj.edition.accent);
            obj.accentLight.color.set(obj.edition.accent);
            obj.poolMat.color.set(obj.edition.accent);
          } else {
            obj.rimMat.color.setHex(theme.exhibitRimHex);
            obj.accentLight.color.setHex(theme.exhibitLightHex);
            obj.poolMat.color.setHex(theme.exhibitPoolHex);
          }
          if (needPlaqueRefresh) {
            const oldPlaque = obj.plaqueMesh.material.map;
            const newPlaque = createPlaqueTexture(obj.edition, theme);
            obj.plaqueMesh.material.map = newPlaque;
            obj.plaqueMesh.material.emissiveMap = newPlaque;
            obj.plaqueMesh.material.needsUpdate = true;
            if (oldPlaque) oldPlaque.dispose();
          }
        }

        updateThemePickerActiveState();
        if (!options.silent) {
          playChime(523.25);
          showToast(theme.name + ' pavilion active · Synced with 2D Editions');
        }
      }

      const themePopoverEl = document.getElementById('theme-popover');
      const themeBtnEl = document.getElementById('btn-marble-theme');
      const splashThemeBtnEl = document.getElementById('btn-splash-theme');

      function setThemeAriaExpanded(isOpen) {
        if (themeBtnEl) {
          themeBtnEl.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
          themeBtnEl.classList.toggle('hud-btn-active', isOpen);
        }
        if (splashThemeBtnEl) {
          splashThemeBtnEl.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        }
      }

      function openThemePopover() {
        releaseMouseLock();
        const helpEl = document.getElementById('help-popover');
        if (helpEl) helpEl.classList.add('hidden');
        state.themePickerOpen = true;
        if (themePopoverEl) themePopoverEl.classList.remove('hidden');
        setThemeAriaExpanded(true);
      }

      function closeThemePopover() {
        state.themePickerOpen = false;
        if (themePopoverEl) themePopoverEl.classList.add('hidden');
        setThemeAriaExpanded(false);
      }

      function toggleThemePopover() {
        if (state.themePickerOpen) closeThemePopover();
        else openThemePopover();
      }

      function renderThemePicker() {
        const archiveGrid = document.getElementById('theme-grid-archive');
        const atelierGrid = document.getElementById('theme-grid-atelier');
        if (!archiveGrid || !atelierGrid) return;
        archiveGrid.innerHTML = '';
        atelierGrid.innerHTML = '';

        THEME_ORDER.forEach((id) => {
          const theme = MARBLE_THEMES[id];
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'marble-swatch-card';
          btn.dataset.themeOption = theme.id;
          btn.setAttribute('aria-pressed', state.themeId === theme.id ? 'true' : 'false');
          btn.innerHTML = \`
            <div class="marble-swatch-preview" style="background:\${theme.swatchCss};">
              <span data-theme-check class="\${state.themeId === theme.id ? '' : 'hidden'} absolute top-1.5 right-1.5 w-4 h-4 rounded-full bg-black/75 text-white text-[10px] flex items-center justify-center border border-white/40">✓</span>
            </div>
            <span class="text-xs font-semibold text-white leading-tight truncate">\${theme.name}</span>
            <span class="mt-0.5 text-[10px] hud-muted leading-tight truncate">\${theme.stoneTag}</span>
          \`;
          btn.addEventListener('click', () => {
            applyTheme(theme.id);
          });

          if (theme.group === 'archive') archiveGrid.appendChild(btn);
          else atelierGrid.appendChild(btn);
        });

        updateThemePickerActiveState();
      }

      window.addEventListener('storage', (ev) => {
        if (ev.key === THEME_STORAGE_KEY && ev.newValue && Object.prototype.hasOwnProperty.call(MARBLE_THEMES, ev.newValue)) {
          if (ev.newValue !== state.themeId) {
            applyTheme(ev.newValue, { silent: true, skipSave: true });
          }
        }
      });

      // ============================================================
      // 7. POINTER LOCK (MOUSE CURSOR BOUND TO 3D CAMERA MOVEMENT)
      // ============================================================
      function updateMouseLockUI() {
        const btn = document.getElementById('btn-mouse-lock');
        const label = document.getElementById('label-mouse-lock');
        if (!btn || !label) return;
        if (state.isPointerLocked) {
          label.textContent = 'Mouse Bound (Esc)';
          btn.classList.add('hud-btn-active');
        } else {
          label.textContent = 'Lock Mouse';
          btn.classList.remove('hud-btn-active');
        }
      }

      function updateLiveWallsUI() {
        const btn = document.getElementById('btn-toggle-live');
        const label = document.getElementById('label-live');
        if (!btn) return;
        if (state.liveWalls) {
          btn.classList.add('text-emerald-300', 'border-emerald-300/45');
          btn.classList.remove('hud-muted');
          if (label) label.textContent = 'Live Walls';
        } else {
          btn.classList.remove('text-emerald-300', 'border-emerald-300/45');
          btn.classList.add('hud-muted');
          if (label) label.textContent = 'Art Mode';
        }
      }

      function updateCinemaUI() {
        const btn = document.getElementById('btn-toggle-cinema');
        const mobileBtn = document.getElementById('btn-toggle-cinema-mobile');
        document.body.classList.toggle('cinema-bars', state.cinemaBars);
        if (btn) btn.classList.toggle('hud-btn-active', state.cinemaBars);
        if (mobileBtn) mobileBtn.textContent = state.cinemaBars ? 'On' : 'Off';
      }

      function requestMouseLock() {
        if (isCoarsePointer || state.mode !== 'explore' || state.themePickerOpen) return;
        const el = renderer && renderer.domElement;
        if (!el || typeof el.requestPointerLock !== 'function') return;
        try {
          const maybePromise = el.requestPointerLock();
          if (maybePromise && typeof maybePromise.catch === 'function') {
            maybePromise.catch(() => {});
          }
        } catch (e) { /* pointer lock unavailable or declined */ }
      }

      function releaseMouseLock() {
        if (document.pointerLockElement && typeof document.exitPointerLock === 'function') {
          try { document.exitPointerLock(); } catch (e) {}
        }
      }

      document.addEventListener('pointerlockchange', () => {
        const locked = document.pointerLockElement === renderer.domElement;
        state.isPointerLocked = locked;
        document.body.classList.toggle('pointer-locked', locked);
        container.classList.toggle('locked-look', locked);
        if (locked) {
          state.isDragging = false;
          container.classList.remove('dragging');
        }
        updateMouseLockUI();
      });

      window.addEventListener('mousemove', (ev) => {
        if (state.mode !== 'explore' || !state.isPointerLocked) return;
        const dx = Math.max(-120, Math.min(120, ev.movementX || 0));
        const dy = Math.max(-120, Math.min(120, ev.movementY || 0));
        if (dx === 0 && dy === 0) return;

        if (state.autoTour) {
          state.autoTour = false;
          updateTourUI();
        }
        state.glide = null;

        const sensitivityX = 0.0024;
        const sensitivityY = 0.0022;
        state.targetYaw -= dx * sensitivityX;
        state.targetPitch = Math.max(-0.58, Math.min(0.68, state.targetPitch - dy * sensitivityY));
      });

      // ============================================================
      // 8. CAMERA GLIDE & NAVIGATION HELPERS
      // ============================================================
      function normalizeAngle(a) {
        while (a > Math.PI) a -= Math.PI * 2;
        while (a < -Math.PI) a += Math.PI * 2;
        return a;
      }

      function startGlideTo(endPos, endYaw, endPitch, duration = 1.15, onComplete = null) {
        state.autoTour = false;
        updateTourUI();
        const startYaw = state.yaw;
        const diffYaw = normalizeAngle(endYaw - startYaw);
        state.glide = {
          startPos: state.pos.clone(),
          endPos: endPos.clone(),
          startYaw,
          endYaw: startYaw + diffYaw,
          startPitch: state.pitch,
          endPitch,
          t: 0,
          duration,
          onComplete
        };
      }

      function focusExhibit(edId, openModalAfter = true) {
        const obj = exhibitObjects.find(o => o.edition.id === edId);
        if (!obj) return;
        if (openModalAfter) releaseMouseLock();
        playChime(587.33);
        startGlideTo(obj.viewPos, obj.viewYaw, 0.08, 1.05, () => {
          if (openModalAfter) openInspector(edId);
        });
        highlightDock(edId);
      }

      // ============================================================
      // 9. LIVE INTERACTIVE WEBSITE PREVIEW RENDERER (INSPECTOR MODAL)
      // ============================================================
      function updateModalIframeScale() {
        const stage = document.getElementById('live-preview-stage');
        const iframe = stage && stage.querySelector('iframe.live-modal-frame');
        const scaleBtn = document.getElementById('btn-frame-scale');
        if (!stage || !iframe) return;

        if (state.modalFitDesktop) {
          iframe.classList.add('fit-desktop');
          iframe.classList.remove('native-responsive');
          const rect = stage.getBoundingClientRect();
          const scale = Math.max(0.25, rect.width / 1280);
          iframe.style.transform = 'scale(' + scale.toFixed(4) + ')';
          iframe.style.height = Math.max(800, Math.round(rect.height / scale)) + 'px';
          if (scaleBtn) scaleBtn.textContent = 'Fit';
        } else {
          iframe.classList.remove('fit-desktop');
          iframe.classList.add('native-responsive');
          iframe.style.transform = '';
          iframe.style.height = '';
          if (scaleBtn) scaleBtn.textContent = '1:1';
        }
      }

      function renderLivePreview(ed) {
        const stage = document.getElementById('live-preview-stage');
        const liveUrl = resolvePreviewUrl(ed);
        const displayUrl = (ed.url || liveUrl).startsWith('./')
          ? 'areebazhar.dev/' + (ed.url || liveUrl).replace(/^\\.\\//, '')
          : (ed.url || liveUrl).replace(/^https?:\\/\\//, '');
        document.getElementById('mock-url-bar').textContent = displayUrl;

        stage.innerHTML = '';
        const wrap = document.createElement('div');
        wrap.className = 'modal-iframe-wrap';

        const loader = document.createElement('div');
        loader.className = 'absolute inset-0 z-10 flex flex-col items-center justify-center gap-2.5 bg-black/90 hud-soft transition-opacity duration-300 pointer-events-none';
        loader.innerHTML = '<div class="w-6 h-6 rounded-full border-2 border-white/20 border-t-white animate-spin"></div><span class="text-[11px] font-mono-tech uppercase tracking-[0.2em] hud-accent">Loading Live Edition…</span>';

        const iframe = document.createElement('iframe');
        iframe.className = 'live-modal-frame opacity-0';
        iframe.src = liveUrl;
        iframe.title = ed.title + ' — Live Interactive Preview';
        iframe.addEventListener('load', () => {
          iframe.classList.remove('opacity-0');
          loader.classList.add('opacity-0');
          setTimeout(() => loader.remove(), 320);
        });

        wrap.appendChild(loader);
        wrap.appendChild(iframe);
        stage.appendChild(wrap);
        requestAnimationFrame(updateModalIframeScale);

        const chipsEl = document.getElementById('modal-case-chips');
        if (chipsEl) {
          const links = ed.featuredLinks || [];
          chipsEl.innerHTML = links.map((item, idx) => \`
            <a href="\${item.href}" class="preview-card-link items-center gap-1 px-2.5 py-1 rounded-full bg-white/5 border hud-divider hover:bg-white/15 \${idx % 2 === 0 ? 'hud-accent' : 'hud-accent-2'} text-[11px] font-mono-tech">
              <span>\${item.label}</span>
              <span class="opacity-80">↗</span>
            </a>
          \`).join('');
        }
      }

      // ============================================================
      // 10. MODAL & UI CONTROLS
      // ============================================================
      const splashEl = document.getElementById('splash-overlay');
      const hudTop = document.getElementById('hud-top');
      const hudBottom = document.getElementById('hud-bottom');
      const reticleEl = document.getElementById('reticle');
      const promptWrap = document.getElementById('exhibit-prompt');
      const modalEl = document.getElementById('inspector-modal');

      function showToast(msg) {
        const toast = document.getElementById('toast');
        toast.textContent = msg;
        toast.classList.remove('opacity-0');
        toast.classList.add('opacity-100');
        clearTimeout(toast._timer);
        toast._timer = setTimeout(() => {
          toast.classList.remove('opacity-100');
          toast.classList.add('opacity-0');
        }, 2600);
      }

      function enterGallery(startTour = false) {
        closeThemePopover();
        state.pos.copy(camera.position);
        state.vel.set(0, 0, 0);
        const euler = new THREE.Euler().setFromQuaternion(camera.quaternion, 'YXZ');
        state.yaw = euler.y;
        state.pitch = Math.max(-0.55, Math.min(0.65, euler.x));
        state.targetYaw = state.yaw;
        state.targetPitch = state.pitch;

        state.mode = 'explore';
        splashEl.classList.add('hidden-splash');
        hudTop.classList.remove('opacity-0');
        hudBottom.classList.remove('opacity-0');
        reticleEl.classList.remove('hidden');

        if (startTour) {
          releaseMouseLock();
          state.glide = null;
          state.autoTour = true;
          state.tourTime = 0;
          updateTourUI();
          showToast('Cinematic Auto-Tour active — press WASD or click scene to take control');
        } else {
          state.autoTour = false;
          updateTourUI();
          startGlideTo(new THREE.Vector3(0, 1.78, 19.5), 0, 0.02, 0.65);
          if (!isCoarsePointer) {
            requestMouseLock();
            showToast('Mouse bound to camera — move to look, Click/E to inspect live site, Esc for cursor');
          }
        }
        playChime(440);
      }

      function returnToSplash() {
        releaseMouseLock();
        closeThemePopover();
        closeInspector(false);
        state.mode = 'splash';
        state.autoTour = false;
        updateTourUI();
        splashEl.classList.remove('hidden-splash');
        hudTop.classList.add('opacity-0');
        hudBottom.classList.add('opacity-0');
        reticleEl.classList.add('hidden');
        promptWrap.classList.add('hidden');
      }

      function openInspector(edId) {
        const ed = editions.find(e => e.id === edId);
        if (!ed) return;
        releaseMouseLock();
        closeThemePopover();
        state.mode = 'modal';
        state.activeModalId = edId;
        state.editMode = false;
        syncModalContent(ed);
        modalEl.classList.remove('modal-closed');
        reticleEl.classList.add('hidden');
        promptWrap.classList.add('hidden');
        highlightDock(edId);
      }

      function syncModalContent(ed) {
        const badgeEl = document.getElementById('modal-edition-num');
        badgeEl.textContent = \`ED. \${ed.num}\`;

        document.getElementById('modal-title').textContent = ed.title;
        document.getElementById('modal-subtitle').textContent = \`\${ed.year} · \${ed.subtitle}\`;
        document.getElementById('modal-description').textContent = ed.description;
        document.getElementById('modal-aesthetic').textContent = ed.aesthetic;

        const stackEl = document.getElementById('modal-stack');
        stackEl.innerHTML = ed.stack.map(s => \`<span class="px-2.5 py-1 rounded-full text-[11px] bg-white/5 border hud-divider text-white">\${s}</span>\`).join('');

        const hlEl = document.getElementById('modal-highlights');
        hlEl.innerHTML = ed.highlights.map(h => \`<li class="flex items-start gap-2"><span class="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0" style="background:\${ed.accent};"></span><span>\${h}</span></li>\`).join('');

        const liveBtn = document.getElementById('btn-launch-live');
        const liveLabel = document.getElementById('label-launch-live');
        const targetUrl = ed.url || './portfolio/';
        const isExternal = /^https?:\\/\\//i.test(targetUrl);
        liveBtn.href = targetUrl;
        if (isExternal) {
          liveBtn.target = '_blank';
          liveBtn.rel = 'noopener noreferrer';
          liveLabel.textContent = 'Launch External Link';
        } else {
          liveBtn.removeAttribute('target');
          liveBtn.removeAttribute('rel');
          liveLabel.textContent = targetUrl === './portfolio/' ? 'Enter Current Flagship' : targetUrl === './projects/' ? 'Browse All 19 Projects' : 'Open Full Edition';
        }

        const allowEdit = isLocalHost && state.editMode;
        const editForm = document.getElementById('modal-edit-form');
        if (isLocalHost && editForm) {
          document.getElementById('edit-title').value = ed.title;
          document.getElementById('edit-year').value = ed.year;
          document.getElementById('edit-accent').value = ed.accent;
          document.getElementById('edit-url').value = ed.url;
          document.getElementById('edit-desc').value = ed.description;
          editForm.classList.toggle('hidden', !allowEdit);
        }
        document.getElementById('modal-info-view').classList.toggle('hidden', allowEdit);

        renderLivePreview(ed);
      }

      function closeInspector(reLockMouse = false) {
        if (state.mode !== 'modal') return;
        modalEl.classList.add('modal-closed');
        const stage = document.getElementById('live-preview-stage');
        if (stage) stage.innerHTML = '';
        state.mode = 'explore';
        state.activeModalId = null;
        state.editMode = false;
        reticleEl.classList.remove('hidden');
        if (reLockMouse && !isCoarsePointer) {
          requestMouseLock();
        }
      }

      function stepModal(delta) {
        if (!state.activeModalId) return;
        const idx = editions.findIndex(e => e.id === state.activeModalId);
        const nextIdx = (idx + delta + editions.length) % editions.length;
        const nextEd = editions[nextIdx];
        state.activeModalId = nextEd.id;
        state.editMode = false;
        syncModalContent(nextEd);
        const obj = exhibitObjects.find(o => o.edition.id === nextEd.id);
        if (obj) startGlideTo(obj.viewPos, obj.viewYaw, 0.08, 0.9);
        highlightDock(nextEd.id);
        playChime(delta > 0 ? 587.33 : 493.88);
      }

      function updateTourUI() {
        const iconPlay = document.getElementById('icon-tour-play');
        const iconPause = document.getElementById('icon-tour-pause');
        const label = document.getElementById('label-tour');
        const btn = document.getElementById('btn-toggle-tour');
        if (state.autoTour) {
          iconPlay.classList.add('hidden');
          iconPause.classList.remove('hidden');
          iconPause.classList.add('inline-flex');
          label.textContent = 'Touring';
          btn.classList.add('hud-btn-active');
        } else {
          iconPause.classList.add('hidden');
          iconPause.classList.remove('inline-flex');
          iconPlay.classList.remove('hidden');
          label.textContent = 'Auto-Tour';
          btn.classList.remove('hud-btn-active');
        }
      }

      function updateAudioUI() {
        const iconOff = document.getElementById('icon-audio-off');
        const iconOn = document.getElementById('icon-audio-on');
        const label = document.getElementById('label-audio');
        const btn = document.getElementById('btn-toggle-audio');
        if (state.audioEnabled) {
          iconOff.classList.add('hidden');
          iconOn.classList.remove('hidden');
          iconOn.classList.add('inline-flex');
          label.textContent = 'Ambient On';
          btn.classList.add('hud-btn-active');
        } else {
          iconOn.classList.add('hidden');
          iconOn.classList.remove('inline-flex');
          iconOff.classList.remove('hidden');
          label.textContent = 'Sound Off';
          btn.classList.remove('hud-btn-active');
        }
      }

      function buildDock() {
        const dock = document.getElementById('edition-dock');
        dock.innerHTML = '';

        const overviewBtn = document.createElement('button');
        overviewBtn.type = 'button';
        overviewBtn.className = 'px-3 py-1.5 rounded-full text-[11px] font-mono-tech uppercase tracking-wider hud-soft hover:text-white hover:bg-white/10 transition-colors shrink-0';
        overviewBtn.textContent = 'Hall';
        overviewBtn.dataset.dockId = 'hall';
        overviewBtn.addEventListener('click', () => {
          closeInspector(false);
          startGlideTo(new THREE.Vector3(0, 1.8, 20), 0, 0.02, 1.15);
          highlightDock('hall');
        });
        dock.appendChild(overviewBtn);

        editions.forEach(ed => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-full text-xs font-medium hud-soft hover:text-white hover:bg-white/10 transition-all shrink-0';
          btn.dataset.dockId = ed.id;
          btn.innerHTML = \`<span class="w-2 h-2 rounded-full" style="background:\${ed.accent};"></span><span class="font-mono-tech text-[10px] opacity-85">\${ed.num}</span><span class="hidden md:inline">\${ed.year}</span>\`;
          btn.addEventListener('click', () => focusExhibit(ed.id, true));
          dock.appendChild(btn);
        });
      }

      function highlightDock(activeId) {
        document.querySelectorAll('#edition-dock button').forEach(btn => {
          const isMatch = btn.dataset.dockId === activeId;
          btn.classList.toggle('hud-btn-active', isMatch);
        });
      }

      buildDock();

      // ============================================================
      // 11. EVENT LISTENERS (KEYBOARD, POINTER, TOUCH, RAYCASTING)
      // ============================================================
      document.getElementById('btn-enter-gallery').addEventListener('click', () => enterGallery(false));
      document.getElementById('btn-start-tour').addEventListener('click', () => enterGallery(true));
      document.getElementById('btn-back-splash').addEventListener('click', returnToSplash);

      if (themeBtnEl) {
        themeBtnEl.addEventListener('click', (ev) => {
          ev.stopPropagation();
          toggleThemePopover();
        });
      }
      if (splashThemeBtnEl) {
        splashThemeBtnEl.addEventListener('click', (ev) => {
          ev.stopPropagation();
          toggleThemePopover();
        });
      }
      const closeThemeBtn = document.getElementById('btn-close-theme');
      if (closeThemeBtn) {
        closeThemeBtn.addEventListener('click', (ev) => {
          ev.stopPropagation();
          closeThemePopover();
        });
      }
      document.addEventListener('pointerdown', (ev) => {
        if (!state.themePickerOpen) return;
        const target = ev.target;
        if (
          (themePopoverEl && themePopoverEl.contains(target)) ||
          (themeBtnEl && themeBtnEl.contains(target)) ||
          (splashThemeBtnEl && splashThemeBtnEl.contains(target))
        ) {
          return;
        }
        closeThemePopover();
      });

      const mouseLockBtn = document.getElementById('btn-mouse-lock');
      if (mouseLockBtn) {
        mouseLockBtn.addEventListener('click', () => {
          if (state.isPointerLocked) {
            releaseMouseLock();
          } else {
            closeThemePopover();
            if (state.mode === 'modal') closeInspector(false);
            state.autoTour = false;
            updateTourUI();
            requestMouseLock();
          }
        });
      }

      document.getElementById('btn-toggle-live').addEventListener('click', () => {
        state.liveWalls = !state.liveWalls;
        updateLiveWallsUI();
        showToast(state.liveWalls ? 'Live website wall displays enabled' : 'Lightweight procedural art mode enabled');
      });

      document.getElementById('btn-toggle-tour').addEventListener('click', () => {
        closeThemePopover();
        if (state.mode === 'modal') closeInspector(false);
        state.autoTour = !state.autoTour;
        if (state.autoTour) releaseMouseLock();
        state.glide = null;
        updateTourUI();
        showToast(state.autoTour ? 'Cinematic Auto-Tour resumed' : 'Manual walkthrough mode');
      });

      function toggleCinemaBars() {
        state.cinemaBars = !state.cinemaBars;
        updateCinemaUI();
      }
      document.getElementById('btn-toggle-cinema').addEventListener('click', toggleCinemaBars);
      const mobileCinemaBtn = document.getElementById('btn-toggle-cinema-mobile');
      if (mobileCinemaBtn) mobileCinemaBtn.addEventListener('click', toggleCinemaBars);

      document.getElementById('btn-toggle-audio').addEventListener('click', () => {
        setAudioEnabled(!state.audioEnabled);
      });

      document.getElementById('btn-toggle-help').addEventListener('click', () => {
        closeThemePopover();
        document.getElementById('help-popover').classList.toggle('hidden');
      });
      document.getElementById('btn-close-help').addEventListener('click', () => {
        document.getElementById('help-popover').classList.add('hidden');
      });

      document.getElementById('btn-prompt-inspect').addEventListener('click', () => {
        const targetId = state.hoveredId || state.nearestId;
        if (targetId) focusExhibit(targetId, true);
      });

      document.getElementById('btn-modal-close').addEventListener('click', () => closeInspector(false));
      document.getElementById('btn-modal-walk').addEventListener('click', () => closeInspector(true));
      document.getElementById('btn-modal-prev').addEventListener('click', () => stepModal(-1));
      document.getElementById('btn-modal-next').addEventListener('click', () => stepModal(1));

      document.getElementById('btn-frame-scale').addEventListener('click', () => {
        state.modalFitDesktop = !state.modalFitDesktop;
        updateModalIframeScale();
      });
      document.getElementById('btn-frame-reload').addEventListener('click', () => {
        const ed = editions.find(e => e.id === state.activeModalId);
        if (ed) renderLivePreview(ed);
      });

      // Localhost-only Customizer event bindings (never registered on public deployments)
      if (isLocalHost) {
        const editToggleBtn = document.getElementById('btn-modal-edit-toggle');
        const resetBtn = document.getElementById('btn-reset-exhibit');
        const editForm = document.getElementById('modal-edit-form');

        if (editToggleBtn) {
          editToggleBtn.addEventListener('click', () => {
            state.editMode = !state.editMode;
            const ed = editions.find(e => e.id === state.activeModalId);
            if (ed) syncModalContent(ed);
          });
        }

        if (resetBtn) {
          resetBtn.addEventListener('click', () => {
            const idx = editions.findIndex(e => e.id === state.activeModalId);
            if (idx === -1) return;
            editions[idx] = Object.assign({}, DEFAULT_EDITIONS[idx]);
            saveEditions(editions);
            refreshExhibitTextures(editions[idx].id);
            buildDock();
            syncModalContent(editions[idx]);
            showToast('Exhibit reset to default');
          });
        }

        if (editForm) {
          editForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const ed = editions.find(x => x.id === state.activeModalId);
            if (!ed) return;
            ed.title = document.getElementById('edit-title').value.trim() || ed.title;
            ed.year = document.getElementById('edit-year').value.trim() || ed.year;
            ed.accent = document.getElementById('edit-accent').value || ed.accent;
            const newUrl = document.getElementById('edit-url').value.trim();
            if (newUrl) {
              ed.url = newUrl;
              ed.previewUrl = newUrl === './portfolio/' ? './portfolio/?preview=1' : newUrl === './projects/' ? './projects/?preview=1' : newUrl;
            }
            ed.description = document.getElementById('edit-desc').value.trim() || ed.description;
            saveEditions(editions);
            refreshExhibitTextures(ed.id);
            buildDock();
            state.editMode = false;
            syncModalContent(ed);
            showToast('Local 3D Monolith & live preview updated');
          });
        }
      }

      modalEl.addEventListener('click', (e) => {
        if (e.target === modalEl) closeInspector(false);
      });

      window.addEventListener('keydown', (e) => {
        if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
        const k = e.key.toLowerCase();

        if (k === 'escape') {
          if (state.mode === 'modal') closeInspector(false);
          closeThemePopover();
          document.getElementById('help-popover').classList.add('hidden');
          return;
        }

        if (state.themePickerOpen) return;

        state.keys[k] = true;

        if (state.mode === 'modal') {
          if (e.key === 'ArrowRight') stepModal(1);
          if (e.key === 'ArrowLeft') stepModal(-1);
          return;
        }

        if (state.mode === 'explore') {
          const onInteractiveEl = Boolean(e.target && e.target.closest && e.target.closest('button, a, select'));
          if (['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(k)) {
            if (state.autoTour) {
              state.autoTour = false;
              updateTourUI();
            }
            state.glide = null;
          }
          if ((k === 'e' || k === 'enter') && !onInteractiveEl) {
            const targetId = state.hoveredId || state.nearestId;
            if (targetId) focusExhibit(targetId, true);
          }
          if (['1', '2', '3', '4', '5', '6'].includes(k) && !onInteractiveEl) {
            const idx = parseInt(k, 10) - 1;
            if (editions[idx]) focusExhibit(editions[idx].id, true);
          }
        }
      });

      window.addEventListener('keyup', (e) => {
        state.keys[e.key.toLowerCase()] = false;
      });

      document.querySelectorAll('.dpad-btn').forEach(btn => {
        const dir = btn.dataset.move;
        const start = (ev) => {
          ev.preventDefault();
          state.touchMove[dir] = true;
          btn.classList.add('pressed');
          if (state.autoTour) { state.autoTour = false; updateTourUI(); }
          state.glide = null;
        };
        const stop = () => {
          state.touchMove[dir] = false;
          btn.classList.remove('pressed');
        };
        btn.addEventListener('pointerdown', start);
        btn.addEventListener('pointerup', stop);
        btn.addEventListener('pointerleave', stop);
        btn.addEventListener('pointercancel', stop);
      });

      const raycaster = new THREE.Raycaster();
      const pointerNDC = new THREE.Vector2();

      function updatePointerNDC(ev) {
        const rect = renderer.domElement.getBoundingClientRect();
        pointerNDC.x = ((ev.clientX - rect.left) / rect.width) * 2 - 1;
        pointerNDC.y = -((ev.clientY - rect.top) / rect.height) * 2 + 1;
      }

      container.addEventListener('pointerdown', (ev) => {
        if (state.mode !== 'explore') return;
        if (state.themePickerOpen) {
          closeThemePopover();
          return;
        }

        if (state.isPointerLocked) {
          if (ev.button === 0 && state.hoveredId) {
            focusExhibit(state.hoveredId, true);
          }
          return;
        }

        state.isDragging = true;
        state.dragMoved = false;
        state.lastPointer.x = ev.clientX;
        state.lastPointer.y = ev.clientY;
        container.classList.add('dragging');
      });

      window.addEventListener('pointermove', (ev) => {
        if (state.mode !== 'explore' || state.isPointerLocked) return;
        updatePointerNDC(ev);

        if (state.isDragging) {
          const dx = ev.clientX - state.lastPointer.x;
          const dy = ev.clientY - state.lastPointer.y;
          if (Math.abs(dx) > 4 || Math.abs(dy) > 4) {
            state.dragMoved = true;
            if (state.autoTour) { state.autoTour = false; updateTourUI(); }
            state.glide = null;
          }
          state.targetYaw -= dx * 0.0042;
          state.targetPitch = Math.max(-0.55, Math.min(0.65, state.targetPitch - dy * 0.0036));
          state.lastPointer.x = ev.clientX;
          state.lastPointer.y = ev.clientY;
        } else if (ev.pointerType !== 'touch') {
          raycaster.setFromCamera(pointerNDC, camera);
          const hits = raycaster.intersectObjects(clickableMeshes, false);
          if (hits.length > 0 && hits[0].distance < 22) {
            const hitId = hits[0].object.userData.editionId;
            if (state.hoveredId !== hitId) {
              state.hoveredId = hitId;
              playChime(659.25);
            }
            container.classList.add('hover-exhibit');
          } else {
            state.hoveredId = null;
            container.classList.remove('hover-exhibit');
          }
        }
      });

      window.addEventListener('pointerup', (ev) => {
        if (!state.isDragging) return;
        state.isDragging = false;
        container.classList.remove('dragging');

        if (!state.dragMoved && state.mode === 'explore') {
          updatePointerNDC(ev);
          raycaster.setFromCamera(pointerNDC, camera);
          const hits = raycaster.intersectObjects(clickableMeshes, false);
          if (hits.length > 0 && hits[0].distance < 26) {
            const hitId = hits[0].object.userData.editionId;
            focusExhibit(hitId, true);
          } else if (ev.pointerType === 'mouse' && !isCoarsePointer) {
            if (state.autoTour) {
              state.autoTour = false;
              updateTourUI();
            }
            requestMouseLock();
          }
        }
      });

      window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
        updateModalIframeScale();
      });

      const clock = new THREE.Clock();
      document.addEventListener('visibilitychange', () => {
        state.isTabHidden = document.hidden;
        if (!document.hidden) {
          clock.getDelta();
        }
      });

      // ============================================================
      // 12. MINIMAP FLOORPLAN RADAR
      // ============================================================
      const minimapCanvas = document.getElementById('minimap-canvas');
      const mCtx = minimapCanvas ? minimapCanvas.getContext('2d') : null;
      const radarCoords = document.getElementById('radar-coords');

      function drawMinimap() {
        if (!mCtx) return;
        const mm = (MARBLE_THEMES[state.themeId] || MARBLE_THEMES[DEFAULT_THEME_ID]).minimap;
        const w = minimapCanvas.width;
        const h = minimapCanvas.height;
        mCtx.clearRect(0, 0, w, h);

        mCtx.fillStyle = mm.fill;
        mCtx.fillRect(10, 6, w - 20, h - 12);
        mCtx.strokeStyle = mm.stroke;
        mCtx.lineWidth = 1;
        mCtx.strokeRect(10, 6, w - 20, h - 12);

        const mapX = (x) => 10 + ((x + 9) / 18) * (w - 20);
        const mapZ = (z) => 6 + ((z + 28) / 56) * (h - 12);

        exhibitObjects.forEach(obj => {
          const ex = mapX(obj.edition.wing === 'left' ? -8.2 : 8.2);
          const ez = mapZ(obj.edition.zPos);
          mCtx.fillStyle = obj.edition.accent;
          mCtx.fillRect(ex - 2, ez - 6, 4, 12);
        });

        solidObstacles.forEach(obs => {
          const rx = mapX(obs.minX);
          const rz = mapZ(obs.minZ);
          const rw = Math.max(3, mapX(obs.maxX) - rx);
          const rh = Math.max(3, mapZ(obs.maxZ) - rz);
          mCtx.fillStyle = obs.type === 'pedestal' ? mm.ped : mm.bench;
          mCtx.fillRect(rx, rz, rw, rh);
        });

        const px = mapX(state.pos.x);
        const pz = mapZ(state.pos.z);

        mCtx.save();
        mCtx.translate(px, pz);
        mCtx.rotate(-state.yaw);
        mCtx.beginPath();
        mCtx.moveTo(0, 0);
        mCtx.lineTo(-9, -16);
        mCtx.lineTo(9, -16);
        mCtx.closePath();
        mCtx.fillStyle = mm.fov;
        mCtx.fill();
        mCtx.restore();

        mCtx.beginPath();
        mCtx.arc(px, pz, 3.2, 0, Math.PI * 2);
        mCtx.fillStyle = mm.dot;
        mCtx.fill();

        if (radarCoords) {
          if (state.pos.z > 15) radarCoords.textContent = 'HALL · ENTRANCE';
          else if (state.pos.z > 4) radarCoords.textContent = 'WING I · ED 01–02';
          else if (state.pos.z > -9) radarCoords.textContent = 'WING II · ED 03–04';
          else radarCoords.textContent = 'WING III · ED 05–06';
        }
      }

      // ============================================================
      // 13. MAIN CINEMATIC RENDER & ANIMATION LOOP
      // ============================================================
      let frameParity = 0, perfFrames = 0, perfWindowStart = performance.now();
      function animate() {
        requestAnimationFrame(animate);
        if (state.isTabHidden) return;

        // Idle / splash throttle: ~30 fps when nothing is happening
        const frameNow = performance.now();
        if (state.mode === 'splash' || frameNow - lastInputMs > 10000) {
          frameParity ^= 1;
          if (frameParity) return;
        }

        // Adaptive pixel ratio from a rolling frame-time window
        perfFrames++;
        if (frameNow - perfWindowStart > 2000) {
          const fps = (perfFrames * 1000) / (frameNow - perfWindowStart);
          perfFrames = 0; perfWindowStart = frameNow;
          const expected = (state.mode === 'splash' || frameNow - lastInputMs > 10000) ? 30 : 60;
          let next = currentDpr;
          if (fps < expected * 0.82) next = Math.max(TIER_DPR_MIN, currentDpr - 0.25);
          else if (fps > expected * 0.96 && currentDpr < Math.min(window.devicePixelRatio || 1, TIER_DPR_MAX)) next = Math.min(TIER_DPR_MAX, currentDpr + 0.25);
          if (next !== currentDpr) {
            currentDpr = next;
            renderer.setPixelRatio(currentDpr);
            renderer.setSize(window.innerWidth, window.innerHeight);
          }
        }

        const dt = Math.min(clock.getDelta(), 0.05);
        const elapsed = clock.elapsedTime;

        // Animate Rose-Gold & Mother-of-Pearl GLSL iridescent sculptures
        monumentFrameMat.uniforms.uTime.value = elapsed;
        for (let i = 0; i < dichroicMats.length; i++) {
          dichroicMats[i].uniforms.uTime.value = elapsed;
        }

        for (let i = 0; i < pedestalSculptures.length; i++) {
          const s = pedestalSculptures[i];
          s.pivot.rotation.y = elapsed * 0.45 + s.phase;
          s.pivot.rotation.x = Math.sin(elapsed * 0.5 + s.phase) * 0.18;
          s.pivot.position.y = s.baseY + Math.sin(elapsed * 1.15 + s.phase) * 0.08;
        }

        if (state.mode !== 'modal' || state.glide) {
          const posArr = dustParticles.geometry.attributes.position.array;
          for (let i = 0; i < particleCount; i++) {
            posArr[i * 3 + 1] += Math.sin(elapsed * 0.4 + i) * 0.0012;
          }
          dustParticles.geometry.attributes.position.needsUpdate = true;
        }

        if (state.mode === 'splash') {
          const t = elapsed * 0.14;
          camera.position.set(Math.sin(t) * 2.2, 2.35 + Math.sin(t * 1.4) * 0.25, 22 - (Math.sin(t * 0.6) + 1) * 4.5);
          camera.lookAt(0, 2.5, -10);
        } else if (state.glide) {
          state.glide.t += dt / state.glide.duration;
          const u = Math.min(1, state.glide.t);
          const ease = u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;

          state.pos.lerpVectors(state.glide.startPos, state.glide.endPos, ease);
          state.yaw = state.glide.startYaw + (state.glide.endYaw - state.glide.startYaw) * ease;
          state.pitch = state.glide.startPitch + (state.glide.endPitch - state.glide.startPitch) * ease;
          state.targetYaw = state.yaw;
          state.targetPitch = state.pitch;

          camera.position.copy(state.pos);
          camera.rotation.set(state.pitch, state.yaw, 0);

          if (u >= 1) {
            const cb = state.glide.onComplete;
            state.glide = null;
            if (cb) cb();
          }
        } else if (state.autoTour && state.mode === 'explore') {
          state.tourTime += dt * 0.22;
          const cycle = state.tourTime % (Math.PI * 2);
          const z = 18 - ((state.tourTime * 3.2) % 40);
          const x = Math.sin(cycle * 2) * 2.6;
          state.pos.set(x, 1.9 + Math.sin(elapsed * 0.8) * 0.08, z);
          resolveObstacleCollisions(state.pos, 0.9);
          const lookX = Math.sin(cycle * 2 + 0.6) * 5.5;
          camera.position.copy(state.pos);
          camera.lookAt(lookX, 2.55, z - 6.5);
          state.yaw = camera.rotation.y;
          state.pitch = camera.rotation.x;
          state.targetYaw = state.yaw;
          state.targetPitch = state.pitch;
        } else if (state.mode === 'explore') {
          const lookLerp = state.isPointerLocked ? Math.min(1, dt * 24) : Math.min(1, dt * 12);
          state.yaw += (state.targetYaw - state.yaw) * lookLerp;
          state.pitch += (state.targetPitch - state.pitch) * lookLerp;

          const moveF = (state.keys['w'] || state.keys['arrowup'] || state.touchMove.forward ? 1 : 0) -
                        (state.keys['s'] || state.keys['arrowdown'] || state.touchMove.backward ? 1 : 0);
          const moveR = (state.keys['d'] || state.keys['arrowright'] || state.touchMove.right ? 1 : 0) -
                        (state.keys['a'] || state.keys['arrowleft'] || state.touchMove.left ? 1 : 0);

          const speed = 6.2;
          forwardVec.set(-Math.sin(state.yaw), 0, -Math.cos(state.yaw));
          rightVec.set(Math.cos(state.yaw), 0, -Math.sin(state.yaw));

          wishDir.set(0, 0, 0);
          wishDir.addScaledVector(forwardVec, moveF);
          wishDir.addScaledVector(rightVec, moveR);
          if (wishDir.lengthSq() > 0) wishDir.normalize();

          state.vel.lerp(wishDir.multiplyScalar(speed), Math.min(1, dt * 9));
          state.pos.addScaledVector(state.vel, dt);

          state.pos.x = Math.max(-6.2, Math.min(6.2, state.pos.x));
          state.pos.z = Math.max(-24.2, Math.min(24.8, state.pos.z));
          resolveObstacleCollisions(state.pos, 0.58);

          const horizSpeed = Math.hypot(state.vel.x, state.vel.z);
          if (horizSpeed > 0.25) {
            state.bobPhase += dt * 7.5;
          }
          const bobY = Math.sin(state.bobPhase) * 0.045 * Math.min(1, horizSpeed / 4);
          camera.position.set(state.pos.x, 1.78 + bobY, state.pos.z);
          camera.rotation.set(state.pitch, state.yaw, 0);

          if (state.isPointerLocked) {
            raycaster.setFromCamera(centerNDC, camera);
            const hits = raycaster.intersectObjects(clickableMeshes, false);
            if (hits.length > 0 && hits[0].distance < 22) {
              const hitId = hits[0].object.userData.editionId;
              if (state.hoveredId !== hitId) {
                state.hoveredId = hitId;
                playChime(659.25);
              }
            } else {
              state.hoveredId = null;
            }
          }
        }

        let closestId = null;
        let closestDist = 9.5;
        exhibitObjects.forEach(obj => {
          const dist = state.pos.distanceTo(obj.worldCenter);
          if (dist < closestDist) {
            closestDist = dist;
            closestId = obj.edition.id;
          }
          const isHighlighted = (state.hoveredId === obj.edition.id) || (closestId === obj.edition.id && dist < 8.5);
          const targetOpacity = isHighlighted ? 0.96 : 0.45;
          obj.rimMat.opacity += (targetOpacity - obj.rimMat.opacity) * Math.min(1, dt * 8);
          obj.accentLight.intensity += ((isHighlighted ? 0.96 : 0.52) - obj.accentLight.intensity) * Math.min(1, dt * 6);
        });
        state.nearestId = closestId;

        if (state.mode === 'explore') {
          const focusId = state.hoveredId || state.nearestId;
          reticleEl.classList.toggle('active', Boolean(state.hoveredId));
          if (focusId) {
            const ed = editions.find(e => e.id === focusId);
            if (ed) {
              const pb = document.getElementById('prompt-badge');
              pb.textContent = \`ED. \${ed.num}\`;
              document.getElementById('prompt-title').textContent = \`\${ed.title} (\${ed.year})\`;
              promptWrap.classList.remove('hidden', 'opacity-0', 'translate-y-2');
              promptWrap.classList.add('opacity-100', 'translate-y-0');
            }
          } else {
            promptWrap.classList.add('opacity-0', 'translate-y-2');
            promptWrap.classList.remove('opacity-100', 'translate-y-0');
          }
          drawMinimap();
        }

        camera.updateMatrixWorld();
        camera.matrixWorldInverse.copy(camera.matrixWorld).invert();
        updateCSS3DLayer();
        renderer.render(scene, camera);
      }

      renderThemePicker();
      if (state.themeId !== DEFAULT_THEME_ID) {
        applyTheme(state.themeId, { force: true, silent: true, skipSave: true, skipPlaqueOnFirst: true });
      } else {
        updateThemePickerActiveState();
      }
      if (window.lucide) lucide.createIcons();
      updateMouseLockUI();
      updateLiveWallsUI();
      updateCinemaUI();
      animate();
      if (pendingAction === 'enter') enterGallery(false);
      else if (pendingAction === 'tour') enterGallery(true);
      else if (pendingAction === 'theme') toggleThemePicker(true);
    }
    })();
  </script>
</body>
</html>
`;
