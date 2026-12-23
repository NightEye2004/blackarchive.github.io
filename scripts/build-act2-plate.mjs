// Builds the on-theme Act II archive title plate as an optimized WebP.
// The illustration is original vector artwork drawn for this site; typography uses the site's self-hosted fonts.
// Usage: node scripts/build-act2-plate.mjs
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { chromium } from 'playwright-core';
import sharp from 'sharp';

const root = path.resolve(import.meta.dirname, '..');
const font = (pkg, file) => pathToFileURL(path.join(root, 'node_modules', pkg, 'files', file)).href;

// ---------------------------------------------------------------------------
// Original withered rose illustration (SVG)
// ---------------------------------------------------------------------------
const CX = 330;
const CY = 250;

const smoothPetal = 'M0 10 C-46 4 -96 -42 -86 -104 C-78 -150 -38 -178 0 -162 C38 -178 78 -150 86 -104 C96 -42 46 4 0 10 Z';
const cleftPetal = 'M0 10 C-46 4 -96 -42 -86 -104 C-78 -148 -44 -170 -17 -165 L0 -151 L17 -167 C46 -174 78 -148 86 -104 C96 -42 46 4 0 10 Z';

function petal(angle, scale, ring) {
  const grad = ring === 0 ? 'petalOuter' : ring === 1 ? 'petalMid' : ring === 2 ? 'petalInner' : 'petalCore';
  const shape = ring === 0 ? cleftPetal : smoothPetal;
  return `<g transform="rotate(${angle} ${CX} ${CY}) translate(${CX} ${CY}) scale(${scale})">
    <path d="${shape}" fill="url(#${grad})" stroke="url(#goldEdge)" stroke-width="${ring === 0 ? 1.5 : 1.2}" stroke-opacity="${ring === 0 ? 0.6 : 0.42}"/>
    <path d="M0 8 C-10 -38 -6 -96 0 -146 M0 -8 C-28 -44 -38 -92 -30 -124 M0 -8 C28 -44 38 -92 30 -124" fill="none" stroke="#22050a" stroke-width="1.5" stroke-linecap="round" opacity="0.46"/>
    <path d="M-32 -22 C-64 -62 -62 -112 -38 -142" fill="none" stroke="#f0c9a2" stroke-width="1.3" stroke-linecap="round" opacity="0.2"/>
    <path d="M34 -26 C62 -64 60 -108 40 -136" fill="none" stroke="#f0c9a2" stroke-width="1" stroke-linecap="round" opacity="0.14"/>
  </g>`;
}

const ringOuter = [[-9, 1.17], [51, 1.08], [116, 1.15], [182, 1.1], [243, 1.14], [304, 1.07]].map(([a, s]) => petal(a, s, 0)).join('');
const ringMid = [[22, 0.95], [86, 0.88], [150, 0.93], [213, 0.9], [275, 0.94], [337, 0.89]].map(([a, s]) => petal(a, s, 1)).join('');
const ringInner = [[2, 0.73], [74, 0.68], [146, 0.74], [218, 0.7], [290, 0.71]].map(([a, s]) => petal(a, s, 2)).join('');
const ringCore = [[40, 0.53], [130, 0.5], [220, 0.54], [310, 0.51]].map(([a, s]) => petal(a, s, 3)).join('');
const ringBud = [[5, 0.35], [125, 0.33], [245, 0.34]].map(([a, s]) => petal(a, s, 3)).join('');

const roseSvg = `
<svg class="rose-art" viewBox="0 0 660 640" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <defs>
    <radialGradient id="halo" cx="50%" cy="45%" r="55%">
      <stop offset="0%" stop-color="#d8b56c" stop-opacity=".22"/>
      <stop offset="55%" stop-color="#8f3038" stop-opacity=".12"/>
      <stop offset="100%" stop-color="#080a10" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="petalOuter" x1="0" y1="1" x2="0" y2="0">
      <stop offset="0%" stop-color="#23050a"/>
      <stop offset="40%" stop-color="#4d1019"/>
      <stop offset="80%" stop-color="#7e222d"/>
      <stop offset="100%" stop-color="#a23842"/>
    </linearGradient>
    <linearGradient id="petalMid" x1="0" y1="1" x2="0" y2="0">
      <stop offset="0%" stop-color="#2b070d"/>
      <stop offset="42%" stop-color="#641520"/>
      <stop offset="82%" stop-color="#922a36"/>
      <stop offset="100%" stop-color="#bb4d58"/>
    </linearGradient>
    <linearGradient id="petalInner" x1="0" y1="1" x2="0" y2="0">
      <stop offset="0%" stop-color="#3b0b13"/>
      <stop offset="48%" stop-color="#7f202c"/>
      <stop offset="86%" stop-color="#b13f4b"/>
      <stop offset="100%" stop-color="#d7777c"/>
    </linearGradient>
    <linearGradient id="petalCore" x1="0" y1="1" x2="0" y2="0">
      <stop offset="0%" stop-color="#27060b"/>
      <stop offset="55%" stop-color="#6e1925"/>
      <stop offset="100%" stop-color="#bd4d57"/>
    </linearGradient>
    <linearGradient id="goldEdge" x1="0" y1="1" x2="0" y2="0">
      <stop offset="0%" stop-color="#6b5027" stop-opacity=".2"/>
      <stop offset="55%" stop-color="#c9a45c" stop-opacity=".85"/>
      <stop offset="100%" stop-color="#f0d9a8" stop-opacity=".95"/>
    </linearGradient>
    <linearGradient id="goldLine" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#ecd19a"/>
      <stop offset="45%" stop-color="#c9a45c"/>
      <stop offset="100%" stop-color="#8a6a32"/>
    </linearGradient>
    <linearGradient id="leaf" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#33483a"/>
      <stop offset="55%" stop-color="#1b2a22"/>
      <stop offset="100%" stop-color="#0d1512"/>
    </linearGradient>
    <linearGradient id="leafLight" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#405a47"/>
      <stop offset="65%" stop-color="#1e2d24"/>
      <stop offset="100%" stop-color="#0c1410"/>
    </linearGradient>
    <linearGradient id="stem" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#3a4f3f"/>
      <stop offset="100%" stop-color="#17241c"/>
    </linearGradient>
    <radialGradient id="dust" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#f0d9a8" stop-opacity=".9"/>
      <stop offset="100%" stop-color="#f0d9a8" stop-opacity="0"/>
    </radialGradient>
  </defs>

  <!-- Pointed archive niche -->
  <path d="M118 640V310Q118 132 330 54Q542 132 542 310V640" stroke="#d8b56c" stroke-opacity=".22" stroke-width="1.2"/>
  <path d="M138 640V316Q138 152 330 82Q522 152 522 316V640" stroke="#d8b56c" stroke-opacity=".11" stroke-width="1"/>
  <path d="M330 22V52M304 32L312 48M356 32L348 48" stroke="#d8b56c" stroke-opacity=".55" stroke-width="1.2" stroke-linecap="round"/>

  <!-- Halo rings -->
  <circle cx="${CX}" cy="${CY}" r="214" stroke="#d8b56c" stroke-opacity=".2" stroke-width="1"/>
  <circle cx="${CX}" cy="${CY}" r="204" stroke="#d8b56c" stroke-opacity=".42" stroke-width="1" stroke-dasharray="1 10" stroke-linecap="round"/>
  <circle cx="${CX}" cy="${CY}" r="178" stroke="#d8b56c" stroke-opacity=".13" stroke-width="1"/>
  <path d="M${CX} 24V42M${CX} 458V476M104 250H122M538 250H556" stroke="#d8b56c" stroke-opacity=".55" stroke-width="1.2" stroke-linecap="round"/>
  <path d="M${CX} 30L${CX + 4} 40L${CX + 14} 44L${CX + 4} 48L${CX} 58L${CX - 4} 48L${CX - 14} 44L${CX - 4} 40Z" fill="#ecd19a" fill-opacity=".7"/>
  <circle cx="${CX}" cy="${CY}" r="190" fill="url(#halo)"/>

  <!-- Stem -->
  <path d="M326 300C344 368 296 430 328 510C350 568 330 606 320 658" stroke="#0b120e" stroke-width="13" stroke-linecap="round"/>
  <path d="M326 300C344 368 296 430 328 510C350 568 330 606 320 658" stroke="url(#stem)" stroke-width="8" stroke-linecap="round"/>
  <path d="M324 304C338 368 294 430 324 510C344 566 326 606 317 652" stroke="#9aa981" stroke-opacity=".38" stroke-width="1.6" stroke-linecap="round"/>

  <!-- Thorns -->
  <g fill="#1b241d" stroke="#c9a45c" stroke-opacity=".4" stroke-width="1">
    <path d="M340 350C352 342 364 338 378 337C366 349 356 357 343 364Z"/>
    <path d="M311 392C296 388 282 386 268 389C282 398 296 403 314 403Z"/>
    <path d="M333 438C347 430 360 427 376 428C362 439 351 446 336 452Z"/>
    <path d="M312 480C297 477 284 477 270 481C284 488 298 492 314 491Z"/>
    <path d="M343 548C355 541 368 538 380 538C369 548 359 555 346 560Z"/>
    <path d="M326 586C312 584 300 584 288 588C300 594 312 598 327 597Z"/>
  </g>

  <!-- Leaves -->
  <g>
    <path d="M320 442C266 418 214 436 186 490C236 508 294 494 324 452Z" fill="url(#leaf)" stroke="#c9a45c" stroke-opacity=".35" stroke-width="1.1"/>
    <path d="M318 444C280 456 236 474 192 492" stroke="#c9a45c" stroke-opacity=".45" stroke-width="1.2" stroke-linecap="round"/>
    <path d="M286 456L268 438M264 466L244 450M240 476L222 462M276 462L262 486M250 474L236 496" stroke="#c9a45c" stroke-opacity=".26" stroke-width=".9" stroke-linecap="round"/>
    <path d="M336 500C380 480 432 490 476 532C428 550 376 542 336 514Z" fill="url(#leafLight)" stroke="#c9a45c" stroke-opacity=".38" stroke-width="1.1"/>
    <path d="M338 502C378 512 424 524 470 534" stroke="#c9a45c" stroke-opacity=".48" stroke-width="1.2" stroke-linecap="round"/>
    <path d="M368 508L386 490M394 514L414 498M420 522L440 508M386 522L404 542M412 528L426 546" stroke="#c9a45c" stroke-opacity=".26" stroke-width=".9" stroke-linecap="round"/>
  </g>

  <!-- Rose petals, outer to inner -->
  <g>
    ${ringOuter}
    ${ringMid}
    ${ringInner}
    ${ringCore}
    ${ringBud}
    <circle cx="${CX}" cy="${CY}" r="29" fill="#2a070d" stroke="#c9a45c" stroke-opacity=".45" stroke-width="1.2"/>
    <path d="M316 254C318 240 330 232 342 236C352 240 354 254 344 262C334 268 322 262 326 252C330 244 340 244 342 252" stroke="#d07a7f" stroke-opacity=".65" stroke-width="1.6" stroke-linecap="round"/>
    <path d="M320 246C326 238 338 236 346 242" stroke="#f0d9a8" stroke-opacity=".4" stroke-width="1.1" stroke-linecap="round"/>
  </g>

  <!-- Sepals peeking beneath petals -->
  <g fill="#1a2a21" stroke="#c9a45c" stroke-opacity=".42" stroke-width="1">
    <path d="M282 324C258 332 242 350 236 374C256 362 274 350 294 338Z"/>
    <path d="M378 324C402 332 418 350 424 374C404 362 386 350 366 338Z"/>
    <path d="M312 336C304 354 300 374 302 396C310 378 318 358 326 342Z"/>
  </g>

  <!-- Falling petals and dust -->
  <g opacity=".82">
    <path d="M0 0C-15-7-22-24-11-37C-2-46 11-41 15-28C19-15 11-5 0 0Z" fill="url(#petalMid)" stroke="#c9a45c" stroke-opacity=".4" transform="translate(492 336) rotate(38) scale(.72)"/>
    <path d="M0 0C-15-7-22-24-11-37C-2-46 11-41 15-28C19-15 11-5 0 0Z" fill="url(#petalOuter)" stroke="#c9a45c" stroke-opacity=".35" transform="translate(528 416) rotate(112) scale(.58)"/>
    <path d="M0 0C-15-7-22-24-11-37C-2-46 11-41 15-28C19-15 11-5 0 0Z" fill="url(#petalInner)" stroke="#c9a45c" stroke-opacity=".35" transform="translate(462 474) rotate(-28) scale(.5)"/>
    <path d="M0 0C-15-7-22-24-11-37C-2-46 11-41 15-28C19-15 11-5 0 0Z" fill="url(#petalOuter)" stroke="#c9a45c" stroke-opacity=".3" transform="translate(560 292) rotate(72) scale(.42)"/>
    <path d="M0 0C-15-7-22-24-11-37C-2-46 11-41 15-28C19-15 11-5 0 0Z" fill="url(#petalCore)" stroke="#c9a45c" stroke-opacity=".3" transform="translate(410 534) rotate(160) scale(.4)"/>
  </g>
  <g>
    <circle cx="474" cy="252" r="3" fill="url(#dust)"/>
    <circle cx="548" cy="360" r="2.2" fill="url(#dust)"/>
    <circle cx="446" cy="396" r="2" fill="url(#dust)"/>
    <circle cx="580" cy="220" r="2" fill="url(#dust)"/>
    <circle cx="510" cy="520" r="2.4" fill="url(#dust)"/>
    <circle cx="420" cy="158" r="1.8" fill="url(#dust)"/>
  </g>
</svg>`;

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<style>
  @font-face { font-family: 'Cinzel'; src: url('${font('@fontsource-variable/cinzel', 'cinzel-latin-wght-normal.woff2')}') format('woff2'); font-weight: 400 900; }
  @font-face { font-family: 'Cormorant'; src: url('${font('@fontsource-variable/cormorant-garamond', 'cormorant-garamond-latin-wght-normal.woff2')}') format('woff2'); font-weight: 300 700; font-style: normal; }
  @font-face { font-family: 'Cormorant'; src: url('${font('@fontsource-variable/cormorant-garamond', 'cormorant-garamond-latin-wght-italic.woff2')}') format('woff2'); font-weight: 300 700; font-style: italic; }
  @font-face { font-family: 'Spectral'; src: url('${font('@fontsource/spectral', 'spectral-latin-400-normal.woff2')}') format('woff2'); font-weight: 400; }

  * { box-sizing: border-box; }
  html, body { margin: 0; width: 1600px; height: 640px; background: #07090e; overflow: hidden; }

  .plate {
    position: relative;
    width: 1600px;
    height: 640px;
    overflow: hidden;
    background:
      radial-gradient(ellipse 42% 72% at 79% 44%, rgba(143, 48, 56, 0.22), transparent 70%),
      radial-gradient(ellipse 36% 60% at 78% 44%, rgba(216, 181, 108, 0.13), transparent 72%),
      radial-gradient(ellipse 45% 65% at 6% 12%, rgba(143, 48, 56, 0.1), transparent 65%),
      linear-gradient(180deg, #07090e 0%, #0b0e15 62%, #090b11 100%);
    color: #f4ecdc;
  }

  .backdrop-lines {
    position: absolute;
    inset: 0;
    opacity: 0.5;
    background-image:
      radial-gradient(1px 1px at 12% 22%, rgba(244, 236, 220, 0.55), transparent),
      radial-gradient(1.4px 1.4px at 37% 12%, rgba(216, 181, 108, 0.6), transparent),
      radial-gradient(1px 1px at 56% 76%, rgba(244, 236, 220, 0.35), transparent),
      radial-gradient(1.6px 1.6px at 91% 16%, rgba(216, 181, 108, 0.65), transparent),
      radial-gradient(1px 1px at 88% 84%, rgba(244, 236, 220, 0.4), transparent),
      radial-gradient(1px 1px at 67% 28%, rgba(244, 236, 220, 0.3), transparent);
    background-repeat: no-repeat;
  }

  .wash {
    position: absolute;
    inset: 0;
    z-index: 2;
    background:
      linear-gradient(90deg, rgba(7, 9, 14, 0.96) 0%, rgba(7, 9, 14, 0.9) 34%, rgba(7, 9, 14, 0.55) 50%, rgba(7, 9, 14, 0) 66%),
      linear-gradient(180deg, rgba(7, 9, 14, 0.55) 0%, transparent 20%, transparent 80%, rgba(7, 9, 14, 0.6) 100%);
  }

  .grain {
    position: absolute;
    inset: 0;
    z-index: 6;
    opacity: 0.055;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.82' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='180' height='180' filter='url(%23n)'/%3E%3C/svg%3E");
    mix-blend-mode: screen;
    pointer-events: none;
  }

  .rose-art {
    position: absolute;
    z-index: 1;
    top: 0;
    right: -16px;
    width: 676px;
    height: auto;
    filter: drop-shadow(0 26px 34px rgba(0, 0, 0, 0.55));
  }

  .frame-outer {
    position: absolute;
    inset: 18px;
    z-index: 5;
    border: 1px solid rgba(216, 181, 108, 0.52);
    pointer-events: none;
  }
  .frame-inner {
    position: absolute;
    inset: 26px;
    z-index: 5;
    border: 1px solid rgba(216, 181, 108, 0.17);
    pointer-events: none;
  }

  .corner {
    position: absolute;
    z-index: 7;
    width: 44px;
    height: 44px;
    color: #d8b56c;
  }
  .corner.tl { top: 8px; left: 8px; }
  .corner.tr { top: 8px; right: 8px; transform: scaleX(-1); }
  .corner.bl { bottom: 8px; left: 8px; transform: scaleY(-1); }
  .corner.br { bottom: 8px; right: 8px; transform: scale(-1); }

  .copy {
    position: absolute;
    z-index: 4;
    top: 0;
    bottom: 0;
    left: 86px;
    width: 880px;
    padding: 58px 0 58px;
    display: flex;
    flex-direction: column;
    justify-content: center;
  }

  .kicker {
    display: flex;
    align-items: center;
    gap: 15px;
    margin: 0;
    color: #d8b56c;
    font-family: 'Cinzel', serif;
    font-size: 15px;
    font-weight: 600;
    letter-spacing: 0.28em;
    text-transform: uppercase;
  }
  .kicker::before { content: ''; width: 38px; height: 1px; background: rgba(216, 181, 108, 0.8); }
  .kicker em { font-style: normal; color: #9a773c; }

  .act {
    margin: 27px 0 0;
    color: #ecd19a;
    font-family: 'Cinzel', serif;
    font-size: 54px;
    font-weight: 700;
    letter-spacing: 0.13em;
    line-height: 0.95;
    text-shadow: 0 4px 28px rgba(0, 0, 0, 0.55);
  }
  .act span {
    display: inline-block;
    margin-left: 16px;
    color: #b3a891;
    font-family: 'Cormorant', serif;
    font-size: 24px;
    font-style: italic;
    font-weight: 500;
    letter-spacing: 0.02em;
    vertical-align: 0.46em;
    text-transform: none;
  }

  h1 {
    margin: 12px 0 0;
    font-family: 'Cinzel', serif;
    font-weight: 600;
    line-height: 1.02;
    color: #fbf6ea;
    text-shadow: 0 6px 34px rgba(0, 0, 0, 0.6);
  }
  h1 .small {
    display: block;
    margin-bottom: 4px;
    color: #e7dbc4;
    font-family: 'Cormorant', serif;
    font-size: 47px;
    font-style: italic;
    font-weight: 500;
    letter-spacing: 0.01em;
    line-height: 1.05;
  }
  h1 .big {
    display: block;
    color: #f4ecdc;
    font-size: 84px;
    font-weight: 700;
    letter-spacing: 0.03em;
    white-space: nowrap;
  }
  h1 .big span { color: #ecd19a; }

  .rule {
    display: flex;
    align-items: center;
    gap: 15px;
    width: 590px;
    margin: 21px 0 16px;
    color: #d8b56c;
  }
  .rule::before, .rule::after {
    content: '';
    height: 1px;
    flex: 1;
    background: linear-gradient(90deg, rgba(216, 181, 108, 0.75), rgba(216, 181, 108, 0.1));
  }
  .rule::before { flex: 0 0 72px; background: #d8b56c; }
  .rule svg { width: 15px; height: 15px; flex: none; }

  .quote {
    max-width: 640px;
    margin: 0;
    color: #cfc3ac;
    font-family: 'Cormorant', serif;
    font-size: 25px;
    font-style: italic;
    font-weight: 500;
    line-height: 1.38;
    text-wrap: pretty;
  }

  .foot {
    display: flex;
    align-items: center;
    gap: 14px;
    margin-top: 24px;
    color: #9f947e;
    font-family: 'Spectral', serif;
    font-size: 13px;
    letter-spacing: 0.2em;
    text-transform: uppercase;
  }
  .foot .mark { width: 32px; height: 32px; color: #d8b56c; flex: none; }
  .foot strong {
    color: #e7dbc4;
    font-family: 'Cinzel', serif;
    font-size: 14px;
    font-weight: 600;
    letter-spacing: 0.17em;
  }
  .foot .dot { width: 4px; height: 4px; background: #9a773c; transform: rotate(45deg); }
</style>
</head>
<body>
  <div class="plate">
    <div class="backdrop-lines"></div>
    ${roseSvg}
    <div class="wash"></div>
    <div class="grain"></div>
    <div class="frame-outer"></div>
    <div class="frame-inner"></div>
    ${['tl', 'tr', 'bl', 'br'].map((pos) => `<svg class="corner ${pos}" viewBox="0 0 46 46" fill="none" aria-hidden="true"><path d="M1 16V1H16" stroke="currentColor" stroke-width="1.5"/><path d="M6 13V6H13" stroke="currentColor" stroke-width="1" opacity=".55"/><path d="M18 18L24 12L30 18L24 24L18 18Z" stroke="currentColor" stroke-width="1"/></svg>`).join('')}
    <div class="copy">
      <p class="kicker">The Sepherune Chronicle <em>·</em> Act II</p>
      <p class="act">ACT II<span>ten years later</span></p>
      <h1><span class="small">Descendants of the</span><span class="big">Withered <span>Rose</span></span></h1>
      <div class="rule">
        <svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M10 1L12 8L19 10L12 12L10 19L8 12L1 10L8 8L10 1Z" stroke="currentColor" stroke-width="1.1"/><circle cx="10" cy="10" r="1.6" fill="currentColor"/></svg>
      </div>
      <p class="quote">“The prophecy was no longer something written in ancient texts. It was walking toward them.”</p>
      <div class="foot">
        <svg class="mark" viewBox="0 0 64 64" fill="none" aria-hidden="true"><circle cx="32" cy="32" r="29" stroke="currentColor" stroke-width="1.4"/><circle cx="32" cy="32" r="25" stroke="currentColor" stroke-width=".7" opacity=".65"/><path d="M22 43V27.5C22 22.8 26.2 19 32 19s10 3.8 10 8.5V43" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/><path d="M32 9.5l1.7 5.6 5.6 1.7-5.6 1.7L32 24.1l-1.7-5.6-5.6-1.7 5.6-1.7L32 9.5z" fill="currentColor"/><path d="M17.5 43.5c4-2.1 9-1.9 14.5.9 5.5-2.8 10.5-3 14.5-.9M32 44.4v6.1" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>
        <strong>BlackArchive</strong><span class="dot"></span><span>Sepherune Chronicle</span>
      </div>
    </div>
  </div>
</body>
</html>`;

const tmpHtml = path.join(root, 'qa-artifacts', 'act2-plate.html');
fs.mkdirSync(path.dirname(tmpHtml), { recursive: true });
fs.writeFileSync(tmpHtml, html, 'utf8');

const executablePath = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
].filter(Boolean).find((p) => fs.existsSync(p));
const browser = await chromium.launch(
  executablePath ? { executablePath, headless: true, args: ['--disable-gpu'] } : { headless: true, args: ['--disable-gpu'] },
);
const page = await browser.newPage({ viewport: { width: 1600, height: 640 }, deviceScaleFactor: 1 });
await page.goto(pathToFileURL(tmpHtml).href, { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(500);

const outPng = path.join(root, 'qa-artifacts', 'act2-plate.png');
await page.screenshot({ path: outPng });
await page.screenshot({ path: path.join(root, 'qa-artifacts', 'act2-plate-preview.jpg'), type: 'jpeg', quality: 88 });
await browser.close();

const outWebp = path.join(root, 'public', 'images', 'kingdoms', 'act2-plate.webp');
await sharp(outPng).webp({ quality: 88, effort: 6 }).toFile(outWebp);
console.log('Wrote', path.relative(root, outWebp));
