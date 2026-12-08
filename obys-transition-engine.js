/* ==========================================================================
   SWISS EDITORIAL DESIGN SYSTEM — OBYS INSPIRED (FORMAT.OBYS.AGENCY × KIEM-TRA-CK)
   Strict 100vw x 100vh Stage • 3D Cinema Camera Rig • Geometric Format Morphing
   ========================================================================== */

:root,
html[data-theme="light"] {
  --bg: #F2EFE9;
  --bg-elev: #E7E2D8;
  --bg-panel: rgba(231, 226, 216, 0.55);
  --fg: #121212;
  --fg-muted: rgba(18, 18, 18, 0.64);
  --fg-faint: rgba(18, 18, 18, 0.10);
  --accent: #E63B2E;
  --accent-contrast: #F2EFE9;
  --grid-line: rgba(18, 18, 18, 0.14);
  --grid-strong: rgba(18, 18, 18, 0.34);
  --img-tint: rgba(242, 239, 233, 0.12);
  --success: #157347;
  --danger: #C92A2A;
  --studio-void: #141311;
  --studio-grid: rgba(242, 239, 233, 0.07);
}

html[data-theme="dark"] {
  --bg: #0E0E0E;
  --bg-elev: #161616;
  --bg-panel: rgba(255, 255, 255, 0.035);
  --fg: #F2EFE9;
  --fg-muted: rgba(242, 239, 233, 0.66);
  --fg-faint: rgba(242, 239, 233, 0.08);
  --accent: #FF4D00;
  --accent-contrast: #0E0E0E;
  --grid-line: rgba(242, 239, 233, 0.14);
  --grid-strong: rgba(242, 239, 233, 0.36);
  --img-tint: rgba(14, 14, 14, 0.18);
  --success: #2F9E44;
  --danger: #FF4D00;
  --studio-void: #050505;
  --studio-grid: rgba(255, 77, 0, 0.09);
}

*,
*::before,
*::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
  border-radius: 0 !important;
}

html,
body {
  width: 100vw;
  height: 100vh;
  overflow: hidden !important;
  background-color: var(--bg);
  color: var(--fg);
  font-family: 'Be Vietnam Pro', -apple-system, BlinkMacSystemFont, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  user-select: none;
  transition: background-color 0.45s cubic-bezier(0.19, 1, 0.22, 1),
              color 0.45s cubic-bezier(0.19, 1, 0.22, 1);
}

button {
  font-family: inherit;
  background: none;
  border: none;
  color: inherit;
  cursor: pointer;
}

img {
  display: block;
  max-width: 100%;
}

/* Typography Utilities */
.mono-label {
  font-family: 'JetBrains Mono', monospace;
  font-size: clamp(10px, 0.72vw, 12px);
  letter-spacing: 0.11em;
  text-transform: uppercase;
  font-weight: 500;
}

.serif-italic {
  font-family: 'Playfair Display', Georgia, serif;
  font-style: italic;
  font-weight: 500;
}

.accent-text {
  color: var(--accent);
}

.line-mask {
  overflow: hidden;
  display: block;
  padding-top: 0.14em;
  padding-bottom: 0.06em;
  margin-top: -0.10em;
}

.obys-word-mask {
  display: inline-block;
  overflow: hidden;
  vertical-align: bottom;
  padding-top: 0.08em;
  padding-bottom: 0.05em;
  margin-top: -0.08em;
}

.obys-word-inner {
  display: inline-block;
  will-change: transform, opacity;
}

/* ==========================================================================
   PRELOADER (OBYS CURTAIN & STAGGERED KINETIC LETTERS)
   ========================================================================== */
.preloader {
  position: fixed;
  inset: 0;
  z-index: 9000;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  color: #F2EFE9;
  pointer-events: all;
}

.preloader-curtain {
  position: absolute;
  inset: 0;
  transform-origin: top center;
  will-change: transform;
}

.preloader-curtain.curtain-top {
  background-color: #E63B2E;
  z-index: 1;
}

.preloader-curtain.curtain-main {
  background-color: #121212;
  z-index: 2;
}

.preloader-grid-lines {
  position: absolute;
  inset: 0;
  z-index: 3;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  pointer-events: none;
}

.preloader-grid-lines span {
  border-right: 1px solid rgba(242, 239, 233, 0.08);
}

.preloader-inner {
  position: relative;
  z-index: 4;
  width: 100%;
  height: 100%;
  padding: 3.2vh 3.5vw;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.preloader-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: rgba(242, 239, 233, 0.65);
  border-bottom: 1px solid rgba(242, 239, 233, 0.14);
  padding-bottom: 1.8vh;
}

.preloader-title-wrap {
  margin: auto 0;
}

.preloader-word {
  display: inline-flex;
  font-family: 'Be Vietnam Pro', sans-serif;
  font-weight: 900;
  font-size: clamp(3.6rem, 9.8vw, 9.6rem);
  line-height: 1.04;
  letter-spacing: -0.045em;
  text-transform: uppercase;
}

.preloader-word .char {
  display: inline-block;
  will-change: transform;
}

.preloader-word .char.space {
  width: 0.28em;
}

.preloader-sub {
  margin-top: 1.4vh;
  font-family: 'Playfair Display', serif;
  font-style: italic;
  font-size: clamp(1.05rem, 1.8vw, 1.65rem);
  color: rgba(242, 239, 233, 0.78);
}

.preloader-footer {
  display: flex;
  align-items: center;
  gap: 2vw;
  border-top: 1px solid rgba(242, 239, 233, 0.14);
  padding-top: 2vh;
}

.preloader-bar-track {
  flex: 1;
  height: 2px;
  background: rgba(242, 239, 233, 0.16);
  position: relative;
  overflow: hidden;
}

.preloader-bar-fill {
  position: absolute;
  inset: 0;
  background: #E63B2E;
  transform: scaleX(0);
  transform-origin: left center;
}

.preloader-counter {
  font-size: clamp(1rem, 1.5vw, 1.35rem);
  color: #F2EFE9;
  min-width: 5ch;
  text-align: right;
}

/* ==========================================================================
   CIRCULAR BURST SCREEN WIPE (PART I -> PART II)
   ========================================================================== */
.circular-wipe {
  position: fixed;
  left: 50%;
  top: 50%;
  width: 24px;
  height: 24px;
  margin-left: -12px;
  margin-top: -12px;
  border-radius: 50% !important;
  background-color: #0E0E0E;
  box-shadow: 0 0 0 2px #FF4D00, 0 0 40px rgba(255, 77, 0, 0.45);
  z-index: 4500;
  pointer-events: none;
  transform: scale(0);
  will-change: transform;
}

/* ==========================================================================
   ARCHITECTURAL SHELL: HEADER, STAGE, FOOTER & RAILS
   ========================================================================== */
.app-shell {
  position: relative;
  width: 100vw;
  height: 100vh;
  display: grid;
  grid-template-rows: 50px minmax(0, 1fr) 48px;
  overflow: hidden;
}

.swiss-rails {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 25;
}

.swiss-rails .rail-v {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 1px;
  background-color: var(--grid-line);
}

.swiss-rails .rail-1 { left: 25%; }
.swiss-rails .rail-2 { left: 50%; }
.swiss-rails .rail-3 { left: 75%; }

/* HUD Header */
.hud-header {
  position: relative;
  z-index: 40;
  display: grid;
  grid-template-columns: 20% minmax(0, 1fr) auto 9%;
  border-bottom: 1px solid var(--grid-line);
  background-color: var(--bg);
  transition: background-color 0.45s ease;
}

.hud-cell {
  display: flex;
  align-items: center;
  padding: 0 1.4vw;
  border-right: 1px solid var(--grid-line);
  min-width: 0;
  overflow: hidden;
  white-space: nowrap;
}

.hud-cell:last-child {
  border-right: none;
}

.hud-brand {
  gap: 10px;
  font-weight: 700;
}

.hud-dot {
  width: 8px;
  height: 8px;
  background-color: var(--accent);
  display: inline-block;
  flex-shrink: 0;
}

.hud-chapter {
  color: var(--fg-muted);
}

.hud-chapter .mono-label {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.hud-controls {
  justify-content: flex-end;
  gap: 6px;
  flex-shrink: 0;
}

.hud-btn {
  padding: 5px 9px;
  border: 1px solid var(--grid-line);
  color: var(--fg-muted);
  transition: all 0.2s ease;
}

.hud-btn:hover,
.hud-btn.is-active {
  background-color: var(--fg);
  color: var(--bg);
  border-color: var(--fg);
}

#btn-transition-mode {
  border-color: var(--accent);
  color: var(--accent);
  font-weight: 700;
}

#btn-transition-mode:hover {
  background-color: var(--accent);
  color: #F2EFE9;
}

.hud-counter {
  justify-content: flex-end;
  font-family: 'JetBrains Mono', monospace;
  font-size: clamp(13px, 1.05vw, 16px);
  font-weight: 700;
  gap: 5px;
}

.counter-current {
  color: var(--accent);
}

.counter-sep,
.counter-total {
  color: var(--fg-muted);
}

/* HUD Footer */
.hud-footer {
  position: relative;
  z-index: 40;
  background-color: var(--bg);
  border-top: 1px solid var(--grid-line);
  display: flex;
  flex-direction: column;
  transition: background-color 0.45s ease;
}

.hud-progress-line {
  position: absolute;
  top: -1px;
  left: 0;
  right: 0;
  height: 2px;
  background: transparent;
}

.hud-progress-fill {
  height: 100%;
  width: 4.54%;
  background-color: var(--accent);
  transition: width 0.6s cubic-bezier(0.19, 1, 0.22, 1);
}

.hud-footer-inner {
  flex: 1;
  display: grid;
  grid-template-columns: 25% 25% 50%;
}

.hud-presenter-cue strong {
  color: var(--fg);
  font-weight: 700;
}

.hud-transition-tag {
  color: var(--fg-muted);
}

.hud-nav-actions {
  justify-content: space-between;
}

.nav-step-btn {
  padding: 5px 12px;
  border: 1px solid var(--grid-line);
  color: var(--fg);
  transition: background-color 0.2s ease, color 0.2s ease;
}

.nav-step-btn:hover {
  background-color: var(--accent);
  border-color: var(--accent);
  color: #F2EFE9;
}

.nav-hint {
  color: var(--fg-muted);
}

/* ==========================================================================
   STAGE VIEWPORT — 3D CINEMA CAMERA RIG & OBYS FORMAT STUDIO FLOOR
   ========================================================================== */
.stage-viewport {
  position: relative;
  z-index: 10;
  width: 100%;
  height: 100%;
  overflow: hidden;
  background-color: var(--studio-void);
  perspective: 1800px;
  perspective-origin: 50% 50%;
  transform-style: preserve-3d;
}

/* 3D Studio Backdrop (Visible when scene sheets pull back into Z-depth) */
.studio-backdrop {
  position: absolute;
  inset: 0;
  z-index: 1;
  pointer-events: none;
  overflow: hidden;
  background:
    radial-gradient(circle at 50% 50%, rgba(230, 59, 46, 0.08) 0%, transparent 65%),
    linear-gradient(to right, var(--studio-grid) 1px, transparent 1px),
    linear-gradient(to bottom, var(--studio-grid) 1px, transparent 1px);
  background-size: 100% 100%, 6.25vw 6.25vw, 6.25vw 6.25vw;
}

.studio-floor-grid {
  position: absolute;
  left: -20%;
  right: -20%;
  bottom: -35%;
  height: 75%;
  background:
    linear-gradient(to right, rgba(242, 239, 233, 0.11) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(242, 239, 233, 0.11) 1px, transparent 1px);
  background-size: 4.5vw 4.5vw;
  transform: perspective(700px) rotateX(68deg);
  transform-origin: 50% 100%;
  opacity: 0.45;
  mask-image: linear-gradient(to top, rgba(0,0,0,1) 10%, transparent 90%);
  -webkit-mask-image: linear-gradient(to top, rgba(0,0,0,1) 10%, transparent 90%);
}

.studio-crosshair {
  position: absolute;
  font-family: 'JetBrains Mono', monospace;
  font-size: 14px;
  color: rgba(242, 239, 233, 0.35);
  line-height: 1;
}

.studio-crosshair.ch-tl { top: 20px; left: 24px; }
.studio-crosshair.ch-tr { top: 20px; right: 24px; }
.studio-crosshair.ch-bl { bottom: 20px; left: 24px; }
.studio-crosshair.ch-br { bottom: 20px; right: 24px; }
.studio-crosshair.ch-center {
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  font-size: 22px;
  color: var(--accent);
  opacity: 0.5;
}

.studio-telemetry {
  position: absolute;
  color: rgba(242, 239, 233, 0.42);
  font-size: 10px;
  letter-spacing: 0.14em;
}

.studio-telemetry.st-tl { top: 22px; left: 44px; }
.studio-telemetry.st-tr { top: 22px; right: 44px; color: var(--accent); }
.studio-telemetry.st-bl { bottom: 22px; left: 44px; }
.studio-telemetry.st-br { bottom: 22px; right: 44px; }

/* Scene Planes in 3D Space */
.scene-layer {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: hidden;
  visibility: hidden;
  pointer-events: none;
  background-color: var(--bg);
  transform-origin: 50% 50%;
  backface-visibility: hidden;
  will-change: transform, clip-path, opacity, filter;
}

.scene-layer::after {
  content: "";
  position: absolute;
  inset: 0;
  background: #000000;
  opacity: 0;
  pointer-events: none;
  z-index: 40;
  transition: opacity 0.35s ease;
}

.scene-layer.is-receding::after {
  opacity: 0.38;
}

.scene-layer.is-active {
  visibility: visible;
  pointer-events: auto;
  z-index: 5;
}

.scene-layer.is-transitioning {
  visibility: visible;
  z-index: 6;
  outline: 1px solid var(--grid-strong);
  box-shadow: 0 36px 110px rgba(0, 0, 0, 0.72), 0 0 0 1px rgba(230, 59, 46, 0.32);
}

.scene-layer > .scene-wrap {
  transform-origin: 50% 50%;
  will-change: transform, opacity;
}

/* ==========================================================================
   OBYS FORMAT SIGNATURE GEOMETRIC APERTURE FRAME & SHUTTERS
   ========================================================================== */
.format-aperture-hud {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 100%;
  height: 100%;
  transform: translate(-50%, -50%);
  z-index: 22;
  pointer-events: none;
  border: 2px solid var(--accent);
  opacity: 0;
  visibility: hidden;
  will-change: width, height, transform, opacity, border-radius;
}

.fmt-corner {
  position: absolute;
  width: 8px;
  height: 8px;
  background-color: var(--accent);
}

.fmt-nw { top: -5px; left: -5px; }
.fmt-ne { top: -5px; right: -5px; }
.fmt-sw { bottom: -5px; left: -5px; }
.fmt-se { bottom: -5px; right: -5px; }

.fmt-badge {
  position: absolute;
  top: -24px;
  left: -2px;
  background-color: var(--accent);
  color: #F2EFE9;
  padding: 2px 8px;
  font-size: 10px;
  font-weight: 700;
  white-space: nowrap;
}

.fmt-ratio {
  position: absolute;
  bottom: -24px;
  right: -2px;
  background-color: #121212;
  color: #F2EFE9;
  border: 1px solid var(--accent);
  padding: 2px 8px;
  font-size: 10px;
  white-space: nowrap;
}

.fmt-construct-svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  opacity: 0.38;
}

.fmt-construct-svg line {
  stroke: var(--accent);
  stroke-width: 1px;
  stroke-dasharray: 5 5;
}

/* Circle Format SVG Reticle */
.iris-reticle {
  position: absolute;
  left: 50%;
  top: 50%;
  width: min(56vw, 56vh);
  height: min(56vw, 56vh);
  transform: translate(-50%, -50%) scale(0.2);
  z-index: 23;
  pointer-events: none;
  opacity: 0;
  visibility: hidden;
  will-change: transform, opacity;
}

.iris-svg {
  width: 100%;
  height: 100%;
  overflow: visible;
}

.iris-ring-outer {
  fill: none;
  stroke: var(--accent);
  stroke-width: 1.5;
}

.iris-ring-dashed {
  fill: none;
  stroke: var(--accent);
  stroke-width: 1;
  stroke-dasharray: 6 6;
}

.iris-ring-inner {
  fill: none;
  stroke: rgba(242, 239, 233, 0.55);
  stroke-width: 1;
}

.iris-axis {
  stroke: rgba(230, 59, 46, 0.45);
  stroke-width: 1;
  stroke-dasharray: 3 4;
}

.iris-text {
  fill: var(--accent);
  font-family: 'JetBrains Mono', monospace;
  font-size: 10px;
  letter-spacing: 0.1em;
}

/* 4-Column Architectural Venetian Shutters */
.format-shutters {
  position: absolute;
  inset: 0;
  z-index: 24;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  pointer-events: none;
}

.shutter-col {
  position: relative;
  height: 100%;
  background-color: #121212;
  border-right: 1px solid rgba(242, 239, 233, 0.16);
  border-top: 2px solid var(--accent);
  border-bottom: 2px solid var(--accent);
  transform: scaleY(0);
  transform-origin: 50% 100%;
  display: flex;
  align-items: flex-end;
  padding: 2.2vh 1.4vw;
  will-change: transform;
}

.shutter-idx {
  color: rgba(242, 239, 233, 0.55);
  border-left: 2px solid var(--accent);
  padding-left: 8px;
}

/* Polygon Diagonal Laser Line */
.polygon-laser {
  position: absolute;
  inset: 0;
  z-index: 23;
  pointer-events: none;
  opacity: 0;
  background: linear-gradient(135deg, transparent 49.6%, var(--accent) 49.8%, var(--accent) 50.2%, transparent 50.4%);
  will-change: transform, opacity;
}

/* Pixel reveal canvas (FORMAT signature image reveal) */
.pixel-canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: 4;
  pointer-events: none;
  image-rendering: pixelated;
}

/* Chapter Plate — dual ink + vermilion curtain card for chapter breaks */
.chapter-plate {
  position: absolute;
  inset: 0;
  z-index: 30;
  background-color: #121212;
  color: #F2EFE9;
  transform: scaleY(0);
  transform-origin: 50% 100%;
  pointer-events: none;
  display: flex;
  align-items: center;
  justify-content: center;
  will-change: transform;
}

.plate-accent-strip {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 6px;
  background-color: var(--accent);
}

.plate-inner {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2.2vh;
  text-align: center;
}

.plate-kicker {
  color: rgba(242, 239, 233, 0.6);
  letter-spacing: 0.24em;
}

.plate-title {
  overflow: hidden;
  padding: 0.12em 0.05em 0.04em;
}

.plate-title-in {
  display: block;
  font-family: 'Be Vietnam Pro', sans-serif;
  font-weight: 900;
  font-size: clamp(2.6rem, 6.4vw, 7rem);
  line-height: 1.02;
  letter-spacing: -0.045em;
  text-transform: uppercase;
  will-change: transform;
}

.plate-num {
  color: #E63B2E;
}

/* Base Scene Grid Container */
.scene-wrap {
  position: relative;
  width: 100%;
  height: 100%;
  padding: clamp(16px, 2.5vh, 32px) clamp(20px, 3vw, 48px);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  overflow: hidden;
}

/* Giant Watermark Year / Index */
.bg-watermark {
  position: absolute;
  right: 2vw;
  bottom: -3.5vh;
  font-family: 'Be Vietnam Pro', sans-serif;
  font-weight: 900;
  font-size: clamp(7rem, 18vw, 19rem);
  line-height: 0.82;
  letter-spacing: -0.06em;
  color: var(--fg-faint);
  pointer-events: none;
  z-index: 0;
  white-space: nowrap;
  will-change: transform;
}

/* Kinetic Grid Rule */
.k-rule {
  width: 100%;
  height: 1px;
  background-color: var(--grid-strong);
  transform-origin: left center;
}

/* ==========================================================================
   EDITORIAL IMAGE FRAMES (FIXED ASPECT, ARCHIVAL MONOCHROME -> HOVER COLOR)
   ========================================================================== */
.editorial-frame {
  position: relative;
  width: 100%;
  height: 100%;
  min-height: 0;
  overflow: hidden;
  border: 1px solid var(--grid-line);
  background-color: var(--bg-elev);
}

.editorial-frame::after {
  content: "";
  position: absolute;
  inset: 0;
  background: var(--img-tint);
  mix-blend-mode: multiply;
  pointer-events: none;
  transition: opacity 0.45s ease;
}

html[data-theme="dark"] .editorial-frame::after {
  mix-blend-mode: screen;
  opacity: 0.25;
}

.editorial-frame img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 20%;
  filter: grayscale(100%) contrast(1.14) brightness(0.97);
  transform: scale(1.005);
  transition: filter 0.65s cubic-bezier(0.19, 1, 0.22, 1),
              transform 0.75s cubic-bezier(0.19, 1, 0.22, 1);
  will-change: transform, filter;
}

.editorial-frame:hover img {
  filter: grayscale(0%) contrast(1.04) brightness(1);
  transform: scale(1.05);
}

.editorial-frame:hover::after {
  opacity: 0;
}

.frame-caption {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 3;
  padding: 7px 12px;
  background: rgba(18, 18, 18, 0.84);
  color: #F2EFE9;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-top: 1px solid rgba(242, 239, 233, 0.16);
}

/* Geometric Polygon Morph Masks */
.poly-frame-a {
  clip-path: polygon(0% 0%, 94% 0%, 100% 8%, 100% 100%, 6% 100%, 0% 92%);
}

.poly-frame-b {
  clip-path: polygon(6% 0%, 100% 0%, 100% 92%, 94% 100%, 0% 100%, 0% 8%);
}

/* ==========================================================================
   SCENE ARCHETYPE 1: COVER (CẢNH 1)
   ========================================================================== */
.layout-cover {
  display: grid;
  grid-template-columns: 64% 36%;
  gap: 0;
  height: 100%;
  min-height: 0;
}

.cover-left {
  padding-right: 3vw;
  border-right: 1px solid var(--grid-line);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-height: 0;
}

.cover-kicker {
  display: flex;
  align-items: center;
  gap: 14px;
  padding-bottom: 1.4vh;
  border-bottom: 1px solid var(--grid-line);
}

.kicker-pill {
  padding: 3px 9px;
  background-color: var(--accent);
  color: #F2EFE9;
}

.cover-display {
  font-weight: 900;
  font-size: clamp(2.35rem, 4.9vw, 5.15rem);
  line-height: 1.03;
  letter-spacing: -0.04em;
  text-transform: uppercase;
  margin: auto 0;
}

.cover-display .highlight-serif {
  display: block;
  font-family: 'Playfair Display', serif;
  font-style: italic;
  font-weight: 600;
  color: var(--accent);
  text-transform: none;
  letter-spacing: -0.015em;
  font-size: 0.82em;
  margin-top: 0.14em;
}

.cover-sub-block {
  display: grid;
  grid-template-columns: 1.3fr 1fr;
  gap: 2vw;
  padding-top: 2vh;
  border-top: 1px solid var(--grid-strong);
}

.cover-subtitle {
  font-size: clamp(0.95rem, 1.25vw, 1.25rem);
  line-height: 1.5;
  color: var(--fg);
  font-weight: 500;
}

.cover-meta-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
  border-left: 1px solid var(--grid-line);
  padding-left: 1.4vw;
  justify-content: center;
}

.cover-right {
  padding-left: 2.5vw;
  display: grid;
  grid-template-rows: minmax(0, 1fr) auto;
  gap: 1.6vh;
  min-height: 0;
}

.cover-triptych {
  display: grid;
  grid-template-rows: 1.35fr 1fr;
  gap: 1.4vh;
  min-height: 0;
}

.cover-triptych-bottom {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.4vh;
  min-height: 0;
}

.cover-index-stamp {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  border-top: 1px solid var(--grid-line);
  padding-top: 1.2vh;
}

.cover-big-num {
  font-family: 'JetBrains Mono', monospace;
  font-size: clamp(1.8rem, 2.8vw, 2.8rem);
  font-weight: 700;
  line-height: 1;
}

/* ==========================================================================
   SCENE ARCHETYPE 2: TEAM ROSTER (CẢNH 2)
   ========================================================================== */
.layout-team {
  display: grid;
  grid-template-rows: auto minmax(0, 1fr);
  gap: 2.4vh;
  height: 100%;
  min-height: 0;
}

.team-hero {
  display: grid;
  grid-template-columns: 60% 40%;
  border-bottom: 1px solid var(--grid-strong);
  padding-bottom: 2.2vh;
  align-items: end;
}

.team-greeting {
  font-weight: 800;
  font-size: clamp(1.65rem, 3.05vw, 3.1rem);
  line-height: 1.16;
  letter-spacing: -0.03em;
}

.team-speakers-box {
  border-left: 1px solid var(--grid-line);
  padding-left: 2vw;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.team-speakers-names {
  font-family: 'Playfair Display', serif;
  font-style: italic;
  font-size: clamp(1.45rem, 2.2vw, 2.25rem);
  color: var(--accent);
  font-weight: 600;
}

.team-roster-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  border-top: 1px solid var(--grid-line);
  border-left: 1px solid var(--grid-line);
  min-height: 0;
}

.member-card {
  border-right: 1px solid var(--grid-line);
  border-bottom: 1px solid var(--grid-line);
  padding: clamp(14px, 2.2vh, 26px) clamp(14px, 1.6vw, 24px);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  background: var(--bg-panel);
  position: relative;
  transition: background-color 0.3s ease, transform 0.35s cubic-bezier(0.19, 1, 0.22, 1);
}

.member-card:hover {
  background-color: var(--bg-elev);
  transform: translateY(-3px);
}

.member-num {
  font-family: 'JetBrains Mono', monospace;
  font-size: clamp(2rem, 3.3vw, 3.4rem);
  font-weight: 700;
  color: var(--accent);
  line-height: 1;
}

.member-info {
  margin-top: auto;
}

.member-role {
  display: inline-block;
  padding: 4px 8px;
  border: 1px solid var(--grid-strong);
  margin-bottom: 1.2vh;
}

.member-card.is-leader .member-role {
  background-color: var(--accent);
  border-color: var(--accent);
  color: #F2EFE9;
}

.member-name {
  font-size: clamp(1.15rem, 1.55vw, 1.6rem);
  font-weight: 800;
  line-height: 1.25;
  letter-spacing: -0.02em;
}

.member-presenter-tag {
  margin-top: 1vh;
  color: var(--accent);
  display: block;
}

/* ==========================================================================
   SCENE ARCHETYPE 3: MONUMENTAL CHAPTER DIVIDER (CẢNH 3 & CẢNH 14)
   ========================================================================== */
.layout-chapter {
  display: grid;
  grid-template-columns: 65% 35%;
  height: 100%;
  min-height: 0;
  position: relative;
}

.chapter-main {
  padding-right: 3vw;
  border-right: 1px solid var(--grid-line);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-height: 0;
  z-index: 2;
}

.chapter-roman {
  font-family: 'Playfair Display', serif;
  font-style: italic;
  font-size: clamp(2.8rem, 5.5vw, 5.8rem);
  line-height: 1;
  color: var(--accent);
}

.chapter-title {
  font-weight: 900;
  font-size: clamp(2.5rem, 5.2vw, 5.5rem);
  line-height: 1.03;
  letter-spacing: -0.042em;
  text-transform: uppercase;
}

.chapter-subtitle {
  font-family: 'Playfair Display', serif;
  font-style: italic;
  font-size: clamp(1.2rem, 1.9vw, 1.95rem);
  line-height: 1.4;
  color: var(--fg-muted);
  max-width: 38ch;
  padding-top: 2vh;
  border-top: 1px solid var(--grid-strong);
}

.chapter-visual {
  padding-left: 2.5vw;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 1.8vh;
  min-height: 0;
  z-index: 2;
}

/* ==========================================================================
   SCENE ARCHETYPE 4: THREE HISTORICAL ERAS / THREE PILLARS (CẢNH 4, 7, 18)
   ========================================================================== */
.layout-columns-3 {
  display: grid;
  grid-template-rows: auto minmax(0, 1fr);
  gap: 2.2vh;
  height: 100%;
  min-height: 0;
}

.section-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  padding-bottom: 1.6vh;
  border-bottom: 1px solid var(--grid-strong);
  gap: 2vw;
}

.section-head-left {
  max-width: 70%;
}

.section-eyebrow {
  color: var(--accent);
  display: block;
  margin-bottom: 0.6vh;
}

.section-title {
  font-weight: 900;
  font-size: clamp(1.75rem, 3.2vw, 3.35rem);
  line-height: 1.08;
  letter-spacing: -0.035em;
  text-transform: uppercase;
}

.section-lead {
  font-size: clamp(0.88rem, 1.05vw, 1.06rem);
  color: var(--fg-muted);
  max-width: 36ch;
  text-align: right;
  line-height: 1.45;
}

.cols-3-matrix {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  border-left: 1px solid var(--grid-line);
  border-top: 1px solid var(--grid-line);
  min-height: 0;
}

.col-card {
  border-right: 1px solid var(--grid-line);
  border-bottom: 1px solid var(--grid-line);
  padding: clamp(14px, 2.2vh, 26px) clamp(16px, 1.8vw, 28px);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 1.4vh;
  min-height: 0;
  background: var(--bg-panel);
  position: relative;
  transition: background-color 0.3s ease;
}

.col-card:hover {
  background-color: var(--bg-elev);
}

.col-card-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid var(--grid-line);
  padding-bottom: 1vh;
}

.col-era-badge {
  color: var(--accent);
  font-weight: 700;
}

.col-index {
  color: var(--fg-muted);
}

.col-card-media {
  height: clamp(96px, 17.5vh, 190px);
  min-height: 0;
  flex-shrink: 1;
}

.col-card-title {
  font-size: clamp(1.2rem, 1.65vw, 1.72rem);
  font-weight: 800;
  line-height: 1.2;
  letter-spacing: -0.025em;
}

.col-card-sub {
  font-family: 'Playfair Display', serif;
  font-style: italic;
  font-size: clamp(0.95rem, 1.15vw, 1.18rem);
  color: var(--accent);
}

.col-card-desc {
  font-size: clamp(0.88rem, 1.02vw, 1.04rem);
  line-height: 1.55;
  color: var(--fg-muted);
}

.col-card-foot {
  margin-top: auto;
  padding-top: 1vh;
  border-top: 1px solid var(--grid-line);
  color: var(--fg);
}

/* ==========================================================================
   SCENE ARCHETYPE 5: EDITORIAL SPLIT FEATURE (CẢNH 5, 8, 15)
   ========================================================================== */
.layout-split-feature {
  display: grid;
  grid-template-columns: 56% 44%;
  height: 100%;
  min-height: 0;
  position: relative;
}

.split-left {
  padding-right: 3vw;
  border-right: 1px solid var(--grid-line);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-height: 0;
  z-index: 2;
}

.split-headline {
  font-weight: 900;
  font-size: clamp(1.85rem, 3.4vw, 3.55rem);
  line-height: 1.07;
  letter-spacing: -0.035em;
  text-transform: uppercase;
  margin-top: 0.6vh;
}

.split-years {
  font-family: 'Playfair Display', serif;
  font-style: italic;
  font-size: clamp(1.15rem, 1.6vw, 1.65rem);
  color: var(--accent);
  margin-top: 0.6vh;
}

.contrast-blocks {
  display: flex;
  flex-direction: column;
  gap: 1.5vh;
  margin: auto 0;
}

.editorial-point {
  padding: clamp(10px, 1.6vh, 18px) clamp(12px, 1.4vw, 20px);
  border-left: 3px solid var(--grid-strong);
  background: var(--bg-panel);
  transition: transform 0.3s ease, background-color 0.3s ease;
}

.editorial-point:hover {
  transform: translateX(4px);
  background: var(--bg-elev);
}

.editorial-point.is-accent {
  border-left-color: var(--accent);
}

.point-label {
  display: block;
  margin-bottom: 0.5vh;
  color: var(--accent);
}

.point-text {
  font-size: clamp(0.92rem, 1.08vw, 1.12rem);
  line-height: 1.54;
  color: var(--fg);
}

.split-quote {
  font-family: 'Playfair Display', serif;
  font-style: italic;
  font-size: clamp(1rem, 1.28vw, 1.32rem);
  line-height: 1.45;
  padding-top: 1.5vh;
  border-top: 1px solid var(--grid-strong);
  color: var(--fg);
}

.split-right {
  padding-left: 2.6vw;
  display: grid;
  grid-template-rows: minmax(0, 1fr) auto;
  gap: 1.5vh;
  min-height: 0;
  z-index: 2;
}

.split-dual-images {
  display: grid;
  grid-template-columns: 1.25fr 0.95fr;
  gap: 1.2vw;
  min-height: 0;
}

.split-meta-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 1vh;
  border-top: 1px solid var(--grid-line);
  color: var(--fg-muted);
}

/* ==========================================================================
   SCENE ARCHETYPE 6: INTERACTIVE PHYSICS LAB STAGE (CẢNH 6, 9, 13, 17)
   ========================================================================== */
.layout-lab {
  display: grid;
  grid-template-columns: 43% 57%;
  height: 100%;
  min-height: 0;
}

.lab-info {
  padding-right: 2.4vw;
  border-right: 1px solid var(--grid-line);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 1.4vh;
  min-height: 0;
}

.lab-title {
  font-weight: 900;
  font-size: clamp(1.6rem, 2.85vw, 3rem);
  line-height: 1.08;
  letter-spacing: -0.035em;
  text-transform: uppercase;
  margin-top: 0.5vh;
}

.magnetic-title .mag-char {
  display: inline-block;
  will-change: transform;
  transition: color 0.2s ease;
}

.lab-body-copy {
  display: flex;
  flex-direction: column;
  gap: 1.2vh;
  font-size: clamp(0.86rem, 0.99vw, 1.02rem);
  line-height: 1.52;
  color: var(--fg);
}

.lab-quote-box {
  padding: 1.2vh 1.1vw;
  border: 1px solid var(--grid-line);
  border-left: 3px solid var(--accent);
  background: var(--bg-panel);
  font-family: 'Playfair Display', serif;
  font-style: italic;
  font-size: clamp(0.86rem, 0.98vw, 1.02rem);
  line-height: 1.45;
}

.lab-mini-media {
  display: flex;
  align-items: center;
  gap: 1vw;
  padding: 0.8vh 0;
  border-top: 1px solid var(--grid-line);
}

.lab-thumb {
  width: 66px;
  height: 66px;
  flex-shrink: 0;
}

.lab-controls {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  padding-top: 1.2vh;
  border-top: 1px solid var(--grid-strong);
}

.swiss-action-btn {
  padding: 9px 14px;
  border: 1px solid var(--fg);
  font-family: 'JetBrains Mono', monospace;
  font-size: clamp(10px, 0.74vw, 12px);
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--fg);
  background: transparent;
  transition: all 0.2s ease;
}

.swiss-action-btn:hover,
.swiss-action-btn.is-active {
  background-color: var(--accent);
  border-color: var(--accent);
  color: #F2EFE9;
}

.swiss-action-btn.is-secondary {
  border-color: var(--grid-strong);
  color: var(--fg-muted);
}

.swiss-action-btn.is-secondary:hover {
  background-color: var(--fg);
  border-color: var(--fg);
  color: var(--bg);
}

.lab-stage-wrap {
  padding-left: 2.4vw;
  display: grid;
  grid-template-rows: auto minmax(0, 1fr) auto;
  gap: 1vh;
  min-height: 0;
}

.lab-telemetry {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 0.8vh;
  border-bottom: 1px solid var(--grid-line);
}

.telemetry-readout {
  color: var(--accent);
  font-weight: 700;
}

.lab-canvas-host {
  position: relative;
  width: 100%;
  height: 100%;
  min-height: 0;
  border: 1px solid var(--grid-strong);
  background-color: var(--bg-elev);
  overflow: hidden;
}

.lab-canvas-host canvas {
  display: block;
  width: 100%;
  height: 100%;
}

.lab-stage-caption {
  display: flex;
  justify-content: space-between;
  color: var(--fg-muted);
}

/* ==========================================================================
   SCENE ARCHETYPE 7: SCIENTISTS SHOWCASE / DIAL CARDS (CẢNH 10, 11, 16)
   ========================================================================== */
.layout-showcase {
  display: grid;
  grid-template-rows: auto minmax(0, 1fr);
  gap: 2vh;
  height: 100%;
  min-height: 0;
}

.showcase-grid-3 {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.6vw;
  min-height: 0;
}

.showcase-grid-2 {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 2.2vw;
  min-height: 0;
}

.scientist-card {
  position: relative;
  border: 1px solid var(--grid-line);
  background: var(--bg-panel);
  padding: clamp(14px, 2vh, 24px);
  display: grid;
  grid-template-rows: auto minmax(0, 1fr) auto;
  gap: 1.3vh;
  min-height: 0;
  overflow: hidden;
  transition: border-color 0.3s ease, background-color 0.3s ease;
}

.scientist-card:hover {
  border-color: var(--accent);
  background: var(--bg-elev);
}

.scientist-year-bg {
  position: absolute;
  right: 10px;
  top: 2px;
  font-family: 'Be Vietnam Pro', sans-serif;
  font-weight: 900;
  font-size: clamp(2.8rem, 4.8vw, 5.2rem);
  line-height: 1;
  letter-spacing: -0.05em;
  color: var(--fg-faint);
  pointer-events: none;
  z-index: 0;
}

.scientist-head {
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  gap: 3px;
  border-bottom: 1px solid var(--grid-line);
  padding-bottom: 1vh;
}

.scientist-meta {
  color: var(--accent);
}

.scientist-name {
  font-size: clamp(1.15rem, 1.58vw, 1.68rem);
  font-weight: 800;
  letter-spacing: -0.02em;
  line-height: 1.2;
}

.scientist-lifespan {
  font-family: 'Playfair Display', serif;
  font-style: italic;
  font-size: clamp(0.9rem, 1.05vw, 1.1rem);
  color: var(--fg-muted);
}

.scientist-body-split {
  position: relative;
  z-index: 2;
  display: grid;
  grid-template-columns: 44% 56%;
  gap: 1.1vw;
  min-height: 0;
  align-items: stretch;
}

.showcase-grid-3 .scientist-body-split {
  grid-template-columns: 40% 60%;
}

.scientist-portrait-wrap {
  min-height: 0;
  height: 100%;
}

.scientist-portrait-dual {
  display: grid;
  grid-template-rows: 1fr 1fr;
  gap: 6px;
  min-height: 0;
  height: 100%;
}

.scientist-desc {
  font-size: clamp(0.84rem, 0.98vw, 1.02rem);
  line-height: 1.52;
  color: var(--fg);
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 0.8vh;
}

.scientist-foot {
  position: relative;
  z-index: 2;
  padding-top: 0.9vh;
  border-top: 1px solid var(--grid-line);
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: var(--fg-muted);
}

/* ==========================================================================
   SCENE ARCHETYPE 8: CLASSICAL PHYSICS SYSTEM MATRIX (CẢNH 12)
   ========================================================================== */
.layout-system {
  display: grid;
  grid-template-rows: auto minmax(0, 1fr);
  gap: 2vh;
  height: 100%;
  min-height: 0;
}

.system-content {
  display: grid;
  grid-template-columns: 42% 58%;
  gap: 2.4vw;
  min-height: 0;
}

.system-newton-role {
  border: 1px solid var(--grid-strong);
  padding: clamp(16px, 2.4vh, 28px);
  background: var(--bg-panel);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-height: 0;
}

.role-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 1.4vh;
  margin: auto 0;
}

.role-list li {
  display: grid;
  grid-template-columns: 32px 1fr;
  gap: 10px;
  align-items: baseline;
  font-size: clamp(0.9rem, 1.04vw, 1.08rem);
  line-height: 1.48;
  padding-bottom: 1.1vh;
  border-bottom: 1px solid var(--grid-line);
}

.role-list li:last-child {
  border-bottom: none;
}

.branch-matrix-2x2 {
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-template-rows: 1fr 1fr;
  border-top: 1px solid var(--grid-line);
  border-left: 1px solid var(--grid-line);
  min-height: 0;
}

.branch-cell {
  border-right: 1px solid var(--grid-line);
  border-bottom: 1px solid var(--grid-line);
  padding: clamp(14px, 2vh, 24px);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  background: var(--bg-panel);
  transition: background-color 0.25s ease;
}

.branch-cell:hover {
  background: var(--bg-elev);
}

.branch-title {
  font-size: clamp(1.15rem, 1.5vw, 1.55rem);
  font-weight: 800;
  letter-spacing: -0.02em;
}

.branch-desc {
  font-size: clamp(0.86rem, 1vw, 1.04rem);
  line-height: 1.5;
  color: var(--fg-muted);
}

/* ==========================================================================
   SCENE ARCHETYPE 9: QUIZ TIME (CẢNH 19, 20, 21)
   ========================================================================== */
.layout-quiz {
  display: grid;
  grid-template-rows: auto minmax(0, 1fr) auto;
  gap: 2vh;
  height: 100%;
  min-height: 0;
  position: relative;
}

.quiz-question-block {
  padding-bottom: 1.8vh;
  border-bottom: 1px solid var(--grid-strong);
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 2vw;
}

.quiz-prompt {
  font-weight: 900;
  font-size: clamp(1.55rem, 2.75vw, 2.9rem);
  line-height: 1.15;
  letter-spacing: -0.03em;
  max-width: 34ch;
  margin-top: 0.6vh;
}

.quiz-options-text {
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-template-rows: 1fr 1fr;
  gap: 1.4vw;
  min-height: 0;
}

.quiz-option-btn {
  position: relative;
  border: 1px solid var(--grid-strong);
  background: var(--bg-panel);
  padding: clamp(16px, 2.5vh, 30px) clamp(18px, 2.2vw, 34px);
  display: flex;
  align-items: center;
  justify-content: space-between;
  text-align: left;
  transition: transform 0.25s ease, border-color 0.25s ease, background-color 0.25s ease;
}

.quiz-option-btn:hover:not(:disabled) {
  border-color: var(--accent);
  background: var(--bg-elev);
  transform: translateY(-2px);
}

.quiz-opt-left {
  display: flex;
  align-items: baseline;
  gap: 1.4vw;
}

.quiz-letter {
  font-family: 'JetBrains Mono', monospace;
  font-size: clamp(1.5rem, 2.3vw, 2.4rem);
  font-weight: 700;
  color: var(--accent);
}

.quiz-label {
  font-size: clamp(1.3rem, 2.05vw, 2.15rem);
  font-weight: 800;
  letter-spacing: -0.02em;
}

.quiz-state-tag {
  opacity: 0;
  transition: opacity 0.25s ease;
}

.quiz-option-btn.is-correct,
.quiz-portrait-card.is-correct {
  border-color: #2F9E44 !important;
  background: rgba(47, 158, 68, 0.18) !important;
}

.quiz-option-btn.is-wrong,
.quiz-portrait-card.is-wrong {
  border-color: #FF4D00 !important;
  background: rgba(255, 77, 0, 0.14) !important;
}

.quiz-option-btn.is-correct .quiz-state-tag,
.quiz-option-btn.is-wrong .quiz-state-tag {
  opacity: 1;
}

/* Quiz Question 3: 4 Portrait Plates */
.quiz-options-portraits {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.4vw;
  min-height: 0;
}

.quiz-portrait-card {
  border: 1px solid var(--grid-strong);
  background: var(--bg-panel);
  padding: 12px;
  display: grid;
  grid-template-rows: auto minmax(0, 1fr) auto;
  gap: 10px;
  min-height: 0;
  text-align: left;
  transition: border-color 0.25s ease, transform 0.25s ease;
}

.quiz-portrait-card:hover:not(:disabled) {
  border-color: var(--accent);
  transform: translateY(-3px);
}

.quiz-portrait-card .editorial-frame img {
  filter: grayscale(100%) contrast(1.12);
}

.quiz-portrait-card.is-correct .editorial-frame img {
  filter: grayscale(0%) contrast(1.05);
}

.quiz-portrait-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.quiz-portrait-reveal {
  font-size: clamp(0.85rem, 1vw, 1.02rem);
  font-weight: 700;
  color: var(--fg-muted);
  min-height: 1.4em;
}

.quiz-feedback-bar {
  min-height: 44px;
  border-top: 1px solid var(--grid-line);
  padding-top: 1.2vh;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: clamp(0.9rem, 1.08vw, 1.12rem);
}

.quiz-fx-canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 20;
}

/* ==========================================================================
   SCENE ARCHETYPE 10: FINALE + MATTER.JS FORMULA SANDBOX (CẢNH 22)
   ========================================================================== */
.layout-finale {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.finale-sandbox-host {
  position: absolute;
  inset: 0;
  z-index: 1;
  cursor: crosshair;
}

.finale-sandbox-host canvas {
  display: block;
  width: 100%;
  height: 100%;
}

.finale-overlay-top,
.finale-overlay-bottom {
  position: relative;
  z-index: 3;
  pointer-events: none;
}

.finale-overlay-top {
  max-width: 78%;
}

.finale-thankyou {
  font-weight: 900;
  font-size: clamp(2rem, 4.1vw, 4.3rem);
  line-height: 1.08;
  letter-spacing: -0.038em;
  text-transform: uppercase;
  margin-top: 1vh;
}

.finale-invite {
  font-family: 'Playfair Display', serif;
  font-style: italic;
  font-size: clamp(1.15rem, 1.8vw, 1.85rem);
  color: var(--accent);
  margin-top: 1.2vh;
}

.finale-overlay-bottom {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  padding-top: 1.6vh;
  border-top: 1px solid var(--grid-strong);
  background: linear-gradient(to top, rgba(14, 14, 14, 0.88), transparent);
}

.finale-sources {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.finale-actions {
  pointer-events: auto;
  display: flex;
  gap: 10px;
}

/* ==========================================================================
   PRESENTER NOTES OVERLAY (FORMAT.OBYS.AGENCY CUT-CORNER BEIGE CARD + MASK)
   ========================================================================== */
.presenter-notes {
  position: fixed;
  right: 2.6vw;
  bottom: 66px;
  width: min(460px, 90vw);
  z-index: 5000;
  pointer-events: none;
  -webkit-mask-image: linear-gradient(#000, #000);
  mask-image: linear-gradient(#000, #000);
  -webkit-mask-repeat: no-repeat;
  mask-repeat: no-repeat;
  -webkit-mask-position: top left;
  mask-position: top left;
  -webkit-mask-size: 100% 0%;
  mask-size: 100% 0%;
  transition: -webkit-mask-size 0.55s cubic-bezier(0.77, 0, 0.175, 1),
              mask-size 0.55s cubic-bezier(0.77, 0, 0.175, 1);
}

.presenter-notes.is-open {
  pointer-events: auto;
  -webkit-mask-size: 100% 100%;
  mask-size: 100% 100%;
}

.notes-card {
  background-color: #EAE3D2;
  color: #121212;
  padding: 22px 24px;
  border: 1px solid rgba(18, 18, 18, 0.25);
  clip-path: polygon(0 0, calc(100% - 28px) 0, 100% 28px, 100% 100%, 0 100%);
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.35);
}

.notes-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.notes-badge-group {
  display: flex;
  align-items: center;
  gap: 8px;
}

.notes-tag {
  background: #121212;
  color: #EAE3D2;
  padding: 3px 8px;
}

.notes-speaker {
  background: #E63B2E;
  color: #F2EFE9;
  padding: 3px 8px;
  font-weight: 700;
}

.notes-close {
  color: rgba(18, 18, 18, 0.65);
  padding: 2px 6px;
}

.notes-close:hover {
  color: #E63B2E;
}

.notes-divider {
  height: 1px;
  background: rgba(18, 18, 18, 0.18);
  margin: 12px 0;
}

.notes-scene-title {
  font-weight: 800;
  font-size: 1rem;
  margin-bottom: 8px;
  letter-spacing: -0.015em;
}

.notes-body {
  font-size: 0.92rem;
  line-height: 1.6;
  color: rgba(18, 18, 18, 0.88);
  max-height: 30vh;
  overflow-y: auto;
}

.notes-footer {
  margin-top: 14px;
  padding-top: 10px;
  border-top: 1px solid rgba(18, 18, 18, 0.18);
  display: flex;
  justify-content: space-between;
  color: rgba(18, 18, 18, 0.65);
}

/* ==========================================================================
   OVERVIEW GRID (22 SCENES INDEX MATRIX — TOGGLED BY 'G')
   ========================================================================== */
.overview-overlay {
  position: fixed;
  inset: 0;
  z-index: 6000;
  background-color: rgba(14, 14, 14, 0.96);
  color: #F2EFE9;
  padding: 2.5vh 3vw;
  display: grid;
  grid-template-rows: auto minmax(0, 1fr);
  gap: 2vh;
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
  transition: opacity 0.35s ease, visibility 0.35s ease;
}

.overview-overlay.is-open {
  opacity: 1;
  visibility: visible;
  pointer-events: auto;
}

.overview-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  padding-bottom: 1.5vh;
  border-bottom: 1px solid rgba(242, 239, 233, 0.2);
}

.overview-header .hud-btn {
  color: #F2EFE9;
  border-color: rgba(242, 239, 233, 0.45);
}

.overview-header .hud-btn:hover {
  background-color: #F2EFE9;
  color: #0E0E0E;
  border-color: #F2EFE9;
}

.overview-title-block h2 {
  font-size: clamp(1.4rem, 2.2vw, 2.2rem);
  font-weight: 900;
  letter-spacing: -0.03em;
  margin-top: 4px;
}

.overview-grid {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  grid-template-rows: repeat(4, 1fr);
  gap: 10px;
  min-height: 0;
}

.overview-tile {
  border: 1px solid rgba(242, 239, 233, 0.16);
  background: rgba(255, 255, 255, 0.03);
  padding: 10px 12px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  text-align: left;
  transition: all 0.2s ease;
  min-height: 0;
  overflow: hidden;
}

.overview-tile:hover {
  border-color: #FF4D00;
  background: rgba(255, 77, 0, 0.12);
  transform: translateY(-2px);
}

.overview-tile.is-current {
  border-color: #E63B2E;
  background: rgba(230, 59, 46, 0.22);
}

.overview-tile-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
}

.overview-num {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.92rem;
  font-weight: 700;
  color: #FF4D00;
}

.overview-polarity {
  font-family: 'JetBrains Mono', monospace;
  font-size: 9px;
  padding: 2px 5px;
  border: 1px solid rgba(242, 239, 233, 0.22);
  color: rgba(242, 239, 233, 0.7);
}

.overview-tile-title {
  font-size: clamp(0.75rem, 0.88vw, 0.92rem);
  font-weight: 700;
  line-height: 1.28;
  color: #F2EFE9;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.overview-tile-cat {
  font-family: 'JetBrains Mono', monospace;
  font-size: 9px;
  color: rgba(242, 239, 233, 0.52);
  text-transform: uppercase;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}