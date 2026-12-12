// ── THEME (Design-Kit Key: hb-theme) ──
const _storedTheme = localStorage.getItem('hb-theme');
let theme = (_storedTheme === 'dark' || _storedTheme === 'light')
  ? _storedTheme
  : (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

function applyTheme(t) {
  theme = t;
  document.documentElement.setAttribute('data-theme', t);
  localStorage.setItem('hb-theme', t);
  var f32 = document.getElementById('favicon-32');
  var f180 = document.getElementById('favicon-180');
  if (f32) f32.href = t === 'dark' ? 'favicon-white-32.png' : 'favicon-black-32.png';
  if (f180) f180.href = t === 'dark' ? 'favicon-white-180.png' : 'favicon-black-180.png';
}

function toggleTheme() {
  applyTheme(theme === 'dark' ? 'light' : 'dark');
}

// ── LANGUAGE (Design-Kit Key: hb-lang + Inline-SVG Flags) ──
const T = {
  de: {
    pageTitle: 'Lumix DMC-G81 CFW — cfw.holmebengt.com',
    heroEyebrow: 'Panasonic Lumix DMC-G81 · V1.60',
    heroTitleLead: 'Aufnahmelimit',
    heroTitleAccent: 'entfernt.',
    heroSub: 'Ein einziger 4-Byte-Patch entfernt die europäische 29:59-Videogrenze dauerhaft auf Hardware-Ebene.',
    metaBadge1: '4 Bytes · 0x800BF4A0',
    metaBadge2: 'Akku-raus-persistent',
    metaBadge3: 'Zero Binaries · Open Research',
    loadingModel: 'Kamera wird geladen…',
    ctrlFront: 'Front',
    ctrlSide: '90°',
    ctrlBack: 'Rückseite',
    demoEyebrow: 'Rundum',
    demoTitle: '180° in vier Sekunden.',
    storyEyebrow: 'Hintergrund',
    storyTitle: 'Kein Limit mehr bei 29:59! Meine G81 ist ein EU-Modell und hat bei 29:59 abgeschnitten.',
    storyP1: 'Zu sehen ist mein EU-Modell der Lumix G81, nachdem ich per RAM-Flash die Firmware-Lizenzprüfung deaktiviert und meine eigene Custom Firmware geflasht habe, die das 30-Minuten-Limit aufhebt. Unten zeige ich dir, wie du es selbst machen kannst: entweder klassisch über mein Repo, oder du kopierst den Prompt in deinen KI-Agenten und lässt dich durchführen. Viel Erfolg.',
    ctaEyebrow: 'Rechtlicher Hinweis & Quellcode',
    ctaTitle: 'Deine G81 kann das auch.',
    ctaCfwLabel: 'Persistente CFW — derzeit nicht verfügbar',
    ctaCfwText: 'Der Workflow für persistente Custom Firmware ist derzeit aus rechtlichen Gründen nicht verfügbar. Das Repository bleibt zu Dokumentationszwecken mit redigierten Stellen online.',
    ctaRamLabel: 'Volatiler RAM-Unlock — verfügbar',
    ctaRamText: 'Der nicht-destruktive volatile RAM-Unlock (0x01f74dac: 0x0000 -> 0x0001 über den USB-Service-Modus) funktioniert und wird beim Ausschalten automatisch zurückgesetzt.',
    ctaDesc: 'Aus urheberrechtlichen Gründen hostet cfw.holmebengt.com ausdrücklich keine fertigen Panasonic .bin-Dateien und keine Entschlüsselungsschlüssel. Dokumentiert werden ausschließlich Analyse, RAM-Protokoll und reproduzierbare Verifikation.',
    ctaHow: 'Und so geht es weiter: Kopiere den Prompt mit dem Button unten und schick ihn deinem KI-Agenten — er führt dich Schritt für Schritt durch den Prozess.',
    ctaBtnRepo: 'GitHub Repository',
    ctaBtnCopy: 'Prompt kopieren',
    ctaBtnCopied: 'Kopiert ✓',
    ctaPrompt: 'I have a Panasonic Lumix DMC-G81 (EU model, firmware V1.60) and want to lift the 29:59 recording limit.\n\nNote upfront: The persistent CFW path in this repo is currently [REDACTED] for legal reasons and does not work out of the box, but the volatile RAM write (`0x01f74dac: 0x0000 -> 0x0001`, reverts on power-off) works.\n\nWork through this repository: https://github.com/HBHManagement/lumix-g81-recording-limit-hack\nRead docs/VOLATILE-RAM-UNLOCK.md first, then set up the environment (Python 3, pip install pyusb libusb-package) and plan how we are going to do this. Walk me through the plan and explain clearly why CFW does not work right now while the volatile RAM write works.\n\nAlso explain the actual risks of trying this — comparing persistent CFW vs. volatile RAM write (flash/EEPROM/brick risk vs. zero-flash volatile RAM risk, 4 GB file split, thermal limits, power-off reset).\n\nGuide me step by step through the read-only check and the volatile RAM unlock, and tell me honestly wherever CFW, emulator, or signature-bypass steps are [REDACTED] or unavailable. Before any write access to the camera, tell me exactly what happens and wait for my explicit GO. If a step does not work or is unclear, say so honestly instead of guessing.',
    copyToastTitle: 'Prompt kopiert',
    copyToastText: 'Füge ihn jetzt in deinen KI-Agenten ein und schick ihn ab — er führt dich durch den Rest.',
    copyToastClose: 'Hinweis schließen',
    impressum: 'Impressum',
    agb: 'AGB',
    datenschutz: 'Datenschutz',
    impressumHref: 'https://holmebengt.com/impressum',
    agbHref: 'https://holmebengt.com/agb',
    datenschutzHref: 'https://holmebengt.com/datenschutz'
  },
  en: {
    pageTitle: 'Lumix DMC-G81 CFW — cfw.holmebengt.com',
    heroEyebrow: 'Panasonic Lumix DMC-G81 · V1.60',
    heroTitleLead: 'Recording limit',
    heroTitleAccent: 'lifted.',
    heroSub: 'A single 4-byte patch permanently removes the European 29:59 video recording limit at the firmware level.',
    metaBadge1: '4 Bytes · 0x800BF4A0',
    metaBadge2: 'Battery-pull persistent',
    metaBadge3: 'Zero Binaries · Open Research',
    loadingModel: 'Loading camera…',
    ctrlFront: 'Front',
    ctrlSide: '90°',
    ctrlBack: 'Rear',
    demoEyebrow: 'Turntable',
    demoTitle: '180° in four seconds.',
    storyEyebrow: 'Background',
    storyTitle: 'No more running out of time with the 29:59 limit! Mine is an EU model and it cut off at 29:59.',
    storyP1: 'Shown is my EU model of a Lumix G81 after I performed a RAM flash to disable the firmware license checking and then flashed my own custom firmware lifting the 30 min limit. And below I show you how you can do it yourself: either read through my repo and do it the old school way, or copy the prompt to your favorite AI agent of your choice and he will walk you through. Either way — enjoy.',
    ctaEyebrow: 'Legal Notice & Source',
    ctaTitle: 'Your G81 can do this too.',
    ctaCfwLabel: 'Persistent CFW — Currently Unavailable',
    ctaCfwText: 'The persistent custom firmware workflow is not available at present for legal reasons. The repository remains online for documentation with redacted sections.',
    ctaRamLabel: 'Volatile RAM Unlock — Available',
    ctaRamText: 'The non-destructive volatile RAM unlock (0x01f74dac: 0x0000 -> 0x0001 via USB service mode) works and resets automatically on power-off.',
    ctaDesc: 'For copyright reasons, cfw.holmebengt.com does not host patched Panasonic .bin files or decryption keys. Only technical analysis, RAM protocol notes, and verification tooling are published.',
    ctaHow: 'How to continue: copy the prompt with the button below and send it to your AI agent — it will walk you through the process step by step.',
    ctaBtnRepo: 'GitHub Repository',
    ctaBtnCopy: 'Copy prompt',
    ctaBtnCopied: 'Copied ✓',
    ctaPrompt: 'I have a Panasonic Lumix DMC-G81 (EU model, firmware V1.60) and want to lift the 29:59 recording limit.\n\nNote upfront: The persistent CFW path in this repo is currently [REDACTED] for legal reasons and does not work out of the box, but the volatile RAM write (`0x01f74dac: 0x0000 -> 0x0001`, reverts on power-off) works.\n\nWork through this repository: https://github.com/HBHManagement/lumix-g81-recording-limit-hack\nRead docs/VOLATILE-RAM-UNLOCK.md first, then set up the environment (Python 3, pip install pyusb libusb-package) and plan how we are going to do this. Walk me through the plan and explain clearly why CFW does not work right now while the volatile RAM write works.\n\nAlso explain the actual risks of trying this — comparing persistent CFW vs. volatile RAM write (flash/EEPROM/brick risk vs. zero-flash volatile RAM risk, 4 GB file split, thermal limits, power-off reset).\n\nGuide me step by step through the read-only check and the volatile RAM unlock, and tell me honestly wherever CFW, emulator, or signature-bypass steps are [REDACTED] or unavailable. Before any write access to the camera, tell me exactly what happens and wait for my explicit GO. If a step does not work or is unclear, say so honestly instead of guessing.',
    copyToastTitle: 'Prompt copied',
    copyToastText: 'Now paste it into your AI agent and send it — it will guide you through the rest.',
    copyToastClose: 'Dismiss notice',
    impressum: 'Legal Notice',
    agb: 'Terms',
    datenschutz: 'Privacy Policy',
    impressumHref: 'https://holmebengt.com/imprint',
    agbHref: 'https://holmebengt.com/terms',
    datenschutzHref: 'https://holmebengt.com/privacy'
  }
};

var HB_FLAGS = {
  gb: '<svg viewBox="0 0 60 30" width="18" height="12" aria-hidden="true" focusable="false"><clipPath id="hb-uk-clip"><path d="M30,15 h30 v15 z v15 h-30 z h-30 v-15 z v-15 h30 z"/></clipPath><rect width="60" height="30" fill="#00247d"/><path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" stroke-width="6"/><path d="M0,0 L60,30 M60,0 L0,30" clip-path="url(#hb-uk-clip)" stroke="#cf142b" stroke-width="4"/><path d="M30,0 v30 M0,15 h60" stroke="#fff" stroke-width="10"/><path d="M30,0 v30 M0,15 h60" stroke="#cf142b" stroke-width="6"/></svg>',
  de: '<svg viewBox="0 0 5 3" width="18" height="12" aria-hidden="true" focusable="false"><rect width="5" height="1" y="0" fill="#000000"/><rect width="5" height="1" y="1" fill="#dd0000"/><rect width="5" height="1" y="2" fill="#ffce00"/></svg>'
};

const _storedLang = localStorage.getItem('hb-lang');
let lang = (_storedLang === 'de' || _storedLang === 'en') ? _storedLang : 'de';

function applyLang(l) {
  lang = l;
  var t = T[l];
  document.title = t.pageTitle;
  document.querySelectorAll('[data-i18n]').forEach(function (el) {
    var k = el.getAttribute('data-i18n');
    if (t[k] !== undefined) el.textContent = t[k];
  });
  document.querySelectorAll('[data-i18n-href]').forEach(function (el) {
    var k = el.getAttribute('data-i18n-href');
    if (t[k] !== undefined) el.href = t[k];
  });
  document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
    var k = el.getAttribute('data-i18n-aria');
    if (t[k] !== undefined) el.setAttribute('aria-label', t[k]);
  });
  document.documentElement.lang = l;
  var flagEl = document.getElementById('lang-flag');
  if (flagEl) flagEl.innerHTML = l === 'de' ? HB_FLAGS.gb : HB_FLAGS.de;
  var labelEl = document.getElementById('lang-label');
  if (labelEl) labelEl.textContent = l === 'de' ? 'EN' : 'DE';
  localStorage.setItem('hb-lang', l);
}

function toggleLang() {
  applyLang(lang === 'de' ? 'en' : 'de');
}

// ── CANVAS SCROLL & DRAG CHOREOGRAPHY (96 Alpha WebP Frames + Aligned Rear HD) ──
function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

function easeInOutSine(x) {
  return -(Math.cos(Math.PI * x) - 1) / 2;
}

function pad4(n) {
  return String(n).padStart(4, '0');
}

function initCameraStage() {
  var stage = document.getElementById('camera-stage');
  var viewport = stage ? stage.querySelector('.camera-viewport') : null;
  var photoStage = document.getElementById('photo-stage');
  var canvas = document.getElementById('g81-canvas');
  var loader = document.getElementById('stage-loader');
  var fillEl = document.getElementById('stage-progress-fill');
  var angleEl = document.getElementById('stage-angle');
  var pills = [].slice.call(document.querySelectorAll('.stage-pill'));
  if (!stage || !canvas) return;

  // ── Content-based stage height ──
  // Reserve for everything that visually extends beyond the camera box:
  // the scaled/offset canvas overhang below its box + shadow blur reach.
  // Sticky math: stage = viewport + scroll span so the dock never gets pushed
  // below the fold; the rotation span is the pinned scroll distance.
  var NAV_H = 71;
  var DOCK_GAP = 26;   // camera box → dock bar
  var SHADOW_PAD = 56; // drop-shadow reach below the canvas (0 24px 32px blur ≈ 56px)
  var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Hug mode = the camera is far shorter than the viewport (portrait phones).
  // Set by syncStageHeight, read by the scroll mapping.
  function isHug() { return document.body.classList.contains('stage-hug'); }
  // Rotation runway (px of scroll) while the phone viewport is pinned. Cached
  // per innerWidth so iOS URL-bar height changes never snap the angle.
  var hugR = 480, hugLastW = 0;
  function syncStageHeight() {
    if (reducedMotion || !viewport) return;
    var scene = viewport.querySelector('.camera-scene');
    var dock = viewport.querySelector('.stage-dock');
    if (!scene || !dock) return;
    var sceneH = scene.offsetHeight || 0;
    var dockH = dock.offsetHeight || 0;
    if (!sceneH) return;

    var vpH = Math.max(1, window.innerHeight - NAV_H);

    // Read scale AND translateY from the applied transform so the geometry
    // below matches the stylesheet exactly (no duplicated magic numbers).
    var scaleV = 1, lift = 0;
    try {
      var trM = window.getComputedStyle(canvas).transform;
      if (trM && trM !== 'none') {
        var mm = trM.match(/matrix\(([^)]+)\)/);
        if (mm) {
          var parts = mm[1].split(',');
          scaleV = parseFloat(parts[0]) || 1;
          lift = parseFloat(parts[5]) || 0;
        }
      }
    } catch (_) {}

    // Camera pixel band inside the frame (measured from the 96 turntable frames)
    var CAM_TOP_F = 0.14074, CAM_BOT_F = 0.94815;
    var camTopRel = sceneH * 0.5 + (CAM_TOP_F - 0.5) * sceneH * scaleV + lift;
    var camBotRel = sceneH * 0.5 + (CAM_BOT_F - 0.5) * sceneH * scaleV + lift;
    var camVisH = camBotRel - camTopRel;

    // HUG mode: the camera is much shorter than the viewport (portrait phones).
    // Centering would park it between two huge empty bands, so instead the
    // content hugs the nav and the dock sits right under the camera pixels.
    var hug = (camVisH + 18 + dockH) < vpH * 0.8;
    document.body.classList.toggle('stage-hug', hug);

    var demoSection = document.querySelector('.demo-section');

    if (hug) {
      // ── PHONE MODE ──────────────────────────────────────────────────────
      // The camera is only ~265px tall inside a tall viewport, so it is pinned
      // at the exact position where it loads (right under the hero) instead of
      // screen centre. It holds 0deg there while the page scrolls and turns to
      // 180deg exactly when the pin releases. No blank band above/below.
      var padTop = Math.max(0, 12 - camTopRel);
      var padBot = Math.max(0, camBotRel - sceneH + 16);
      scene.style.paddingTop = Math.round(padTop) + 'px';
      scene.style.paddingBottom = Math.round(padBot) + 'px';
      if (demoSection) {
        demoSection.style.marginTop = '0px';
        demoSection.style.paddingTop = '18px';
      }

      var stageTopDoc = stage.getBoundingClientRect().top + window.scrollY;
      var viewportH = viewport.offsetHeight || (sceneH + dockH);

      if (window.innerWidth !== hugLastW) {
        hugLastW = window.innerWidth;
        hugR = Math.round(Math.max(360, window.innerHeight * 0.6));
      }

      var pinTop = Math.max(NAV_H, Math.min(stageTopDoc, window.innerHeight - viewportH - 40));
      viewport.style.top = Math.round(pinTop) + 'px';
      stage.style.height = Math.round(viewportH + hugR) + 'px';
      return;
    }

    // ── DESKTOP MODE ──────────────────────────────────────────────────────
    viewport.style.top = '';
    scene.style.paddingTop = '';
    scene.style.paddingBottom = '';

    var rotSpan = Math.round(vpH * 0.6);
    stage.style.height = Math.round(vpH + rotSpan) + 'px';

    // Where does the dock sit inside the sticky panel? Measured, not assumed.
    var dockBottomInVp = dock.getBoundingClientRect().bottom - viewport.getBoundingClientRect().top;

    // Exact pull so the demo video starts `gap` px below the dock the moment
    // the stage releases (then: stage bottom == nav + vpH):
    //   demoTop = nav + vpH + margin, and must equal nav + dockBottom + gap.
    if (demoSection) {
      var gap = 16;
      demoSection.style.paddingTop = '';
      demoSection.style.marginTop = Math.round(dockBottomInVp + gap - vpH) + 'px';
    }
  }
  syncStageHeight();

  var ctx = canvas.getContext('2d');
  var ticking = false;

  var totalFrames = 96;
  var rearBox = [0.179354, 0.11, 0.641291, 0.78];

  // Measured union content box of the 96 turntable frames: the camera only
  // occupies 60% width / 80.7% height of each render, the rest is transparent
  // padding that looked like dead space above and below the camera.
  // Zoom (removing the baked-in transparent frame margin) is done purely via
  // CSS: .g81-canvas { transform: scale(1.2385) } in styles.css. Do NOT crop in
  // drawFrame as well — that scales the camera twice and clips it.
  var frames = new Array(totalFrames);
  var rearHdBmp = null;
  var lastDrawnIdx = -1;
  // What is ACTUALLY on the canvas right now (lastDrawnIdx is also used as a
  // "force a redraw" signal by the loaders, so it cannot answer this).
  var paintedIdx = -1;
  var lastHdAlpha = -1;
  var manualProgress = null; // non-null when user drags or uses reduced-motion pills

  // ── Rotation speed limiter ──
  // The scroll position is the target, but the camera never rotates faster than
  // MAX_DEG_PER_SEC. A fast fling therefore no longer snaps straight to 180°.
  var MAX_DEG_PER_SEC = 170;
  var targetProgress = 0;
  var shownProgress = 0;
  var progressInitialized = false;
  var rafId = 0;
  var lastTick = 0;
  var draggingNow = false;

  function loadBitmap(url) {
    if ('createImageBitmap' in window && 'fetch' in window) {
      return fetch(url)
        .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.blob(); })
        .then(function (b) { return createImageBitmap(b); });
    }
    return new Promise(function (resolve, reject) {
      var im = new Image();
      im.onload = function () { resolve(im); };
      im.onerror = reject;
      im.src = url;
    });
  }

  function sizeCanvas() {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var rect = canvas.getBoundingClientRect();
    if (rect.width < 10 || rect.height < 10) return;
    var tw = Math.round(rect.width * dpr);
    var th = Math.round(rect.height * dpr);
    if (canvas.width !== tw || canvas.height !== th) {
      canvas.width = tw;
      canvas.height = th;
      lastDrawnIdx = -1;
    }
  }

  function findNearestLoaded(idx) {
    if (frames[idx]) return frames[idx];
    for (var d = 1; d < totalFrames; d++) {
      if (idx - d >= 0 && frames[idx - d]) return frames[idx - d];
      if (idx + d < totalFrames && frames[idx + d]) return frames[idx + d];
    }
    return null;
  }

  function drawFrame(idx, hdAlpha) {
    sizeCanvas();
    // Hold the last clean frame until the requested one has actually loaded.
    // Jumping to the nearest loaded frame made the camera snap to a wrong
    // angle while the first-run download was still in flight (= visible judder).
    var bmp = frames[idx];
    if (!bmp) {
      if (paintedIdx >= 0 && frames[paintedIdx]) return;
      bmp = findNearestLoaded(idx); // only for the very first paint
    }
    if (!bmp && !rearHdBmp) return;
    if (loader && !loader.classList.contains('is-hidden')) {
      loader.classList.add('is-hidden');
    }

    var cw = canvas.width;
    var ch = canvas.height;
    ctx.clearRect(0, 0, cw, ch);

    if (bmp && hdAlpha < 0.999) {
      ctx.globalAlpha = 1;
      ctx.drawImage(bmp, 0, 0, cw, ch);
    }
    if (rearHdBmp && hdAlpha > 0.005) {
      ctx.save();
      ctx.globalAlpha = hdAlpha;
      // Pixel-exact alignment using manifest.json rearBox coordinates
      var rx = cw * rearBox[0];
      var ry = ch * rearBox[1];
      var rw = cw * rearBox[2];
      var rh = ch * rearBox[3];
      ctx.drawImage(rearHdBmp, rx, ry, rw, rh);
      ctx.restore();
    }
    lastDrawnIdx = idx;
    paintedIdx = idx;
    lastHdAlpha = hdAlpha;
  }

  function setActivePill(preset) {
    pills.forEach(function (btn) {
      btn.classList.toggle('is-active', btn.getAttribute('data-preset') === preset);
    });
  }

  // Measured cumulative visual rotation across frame_0001..frame_0096.
  var FRAME_MOTION_LUT_RAW = [
    0, 0.0023, 0.00533, 0.00989, 0.01587, 0.0226, 0.0302, 0.03828, 0.04733, 0.05682,
    0.06704, 0.07748, 0.08886, 0.10005, 0.11123, 0.12251, 0.13386, 0.14551, 0.15738, 0.16912,
    0.18103, 0.19338, 0.20595, 0.21868, 0.23172, 0.24556, 0.25933, 0.27274, 0.28636, 0.29971,
    0.31262, 0.32564, 0.33875, 0.35188, 0.3659, 0.38019, 0.39419, 0.40993, 0.42554, 0.44156,
    0.457, 0.47294, 0.48853, 0.50385, 0.52011, 0.53631, 0.55226, 0.56809, 0.58284, 0.59735,
    0.61162, 0.62613, 0.64027, 0.65414, 0.66719, 0.68036, 0.69333, 0.70655, 0.71938, 0.73223,
    0.74505, 0.75793, 0.77057, 0.78315, 0.79589, 0.80835, 0.82004, 0.83186, 0.84326, 0.85438,
    0.86463, 0.87486, 0.88453, 0.89449, 0.90414, 0.91302, 0.92211, 0.93101, 0.93983, 0.94807,
    0.95648, 0.96446, 0.97136, 0.97753, 0.9831, 0.98773, 0.99109, 0.99422, 0.99685, 0.99806,
    0.99848, 0.99878, 0.99909, 0.9994, 0.99978, 1
  ];

  // The source clip eases out to a complete stop: the last frames are virtually
  // identical (0.04-0.2 deg each), so they show no rotation while the counter
  // kept running 170 -> 180. Drop that frozen tail and renormalise so the last
  // usable frame lands exactly on 100 % (= 180 deg).
  var FRAME_MOTION_LUT = (function (raw) {
    var MIN_TAIL_DEG = 1.0;
    var keep = raw.length;
    while (keep > 2 && (raw[raw.length - 1] - raw[keep - 2]) * 180 < MIN_TAIL_DEG) keep--;
    var out = raw.slice(0, keep);
    var last = out[keep - 1] || 1;
    for (var i = 0; i < keep; i++) out[i] = out[i] / last;
    out[keep - 1] = 1;
    return out;
  })(FRAME_MOTION_LUT_RAW);

  var LUT_FRAMES = FRAME_MOTION_LUT.length;

  function progressToFrameIndex(u, count) {
    var maxIdx = Math.min(count, LUT_FRAMES) - 1;
    if (u <= 0) return 0;
    if (u >= 1) return maxIdx;
    var lo = 0;
    var hi = maxIdx;
    while (hi - lo > 1) {
      var mid = (lo + hi) >> 1;
      if (FRAME_MOTION_LUT[mid] < u) lo = mid;
      else hi = mid;
    }
    return (u - FRAME_MOTION_LUT[lo]) <= (FRAME_MOTION_LUT[hi] - u) ? lo : hi;
  }

  // Real rotation of a frame, so the readout can never run ahead of the image
  function frameAngle(idx) {
    if (idx >= LUT_FRAMES) return 180;
    return FRAME_MOTION_LUT[idx] * 180;
  }

  function getScrollBounds() {
    var navH = 71;
    var stickyTop = navH;
    if (viewport) {
      var computedTop = parseFloat(window.getComputedStyle(viewport).top);
      if (!isNaN(computedTop)) stickyTop = computedTop;
    }

    // PHONE MODE: the viewport is pinned at pinTop, so rotation progress is
    // simply (pinTop - stageTop) / runway — 0deg at pin engagement (page top),
    // 180deg at release. The stage rect still flows, the pin does the holding.
    if (isHug()) {
      var pinTopHug = stickyTop;
      var runway = Math.max(120, hugR || 480);
      return { startTop: pinTopHug, endTop: pinTopHug - runway, span: runway };
    }

    var vpH = viewport ? viewport.offsetHeight : (window.innerHeight - navH);
    var stageDocTop = stage.getBoundingClientRect().top + window.scrollY;
    var preStickyGap = Math.max(0, stageDocTop - stickyTop);
    var leadIn = Math.max(0, Math.min(220, preStickyGap - 20));
    var startTop = stickyTop + leadIn;
    var endTop = stickyTop - Math.max(1, stage.offsetHeight - vpH);
    return { startTop: startTop, endTop: endTop, span: Math.max(1, startTop - endTop) };
  }

  function getScrollProgress() {
    var rect = stage.getBoundingClientRect();
    var b = getScrollBounds();
    return clamp((b.startTop - rect.top) / b.span, 0, 1);
  }

  function renderProgress(p) {
    var tRot = clamp(p, 0, 1);
    var idx = progressToFrameIndex(tRot, totalFrames);
    var hdAlpha = tRot > 0.985 ? clamp((tRot - 0.985) / 0.015, 0, 1) : 0;

    if (idx !== lastDrawnIdx || Math.abs(hdAlpha - lastHdAlpha) > 0.01) {
      drawFrame(idx, hdAlpha);
    }

    // Lock the readout to the frame actually on screen: while a target frame is
    // still downloading the counter must not run ahead of the image.
    var shownProg = tRot;
    if (!frames[idx] && paintedIdx >= 0 && frames[paintedIdx]) {
      shownProg = frameAngle(paintedIdx) / 180;
    }

    var deg = Math.round(tRot >= 1 ? 180 : shownProg * 180);
    if (fillEl) fillEl.style.width = (shownProg * 100).toFixed(1) + '%';
    if (angleEl) angleEl.textContent = deg + '°';

    var nextPreset = 'front';
    if (shownProg >= 0.72) nextPreset = 'back';
    else if (shownProg >= 0.28) nextPreset = 'side';
    setActivePill(nextPreset);
  }

  function update() {
    ticking = false;
    targetProgress = reducedMotion
      ? 1
      : (manualProgress !== null ? manualProgress : getScrollProgress());

    if (reducedMotion) {
      shownProgress = targetProgress;
      progressInitialized = true;
      renderProgress(shownProgress);
      return;
    }
    // On first run (e.g. reload mid-page) jump straight to the current pose
    if (!progressInitialized) {
      progressInitialized = true;
      shownProgress = targetProgress;
      renderProgress(shownProgress);
      return;
    }
    startTicker();
  }

  // Advances shownProgress toward targetProgress at a capped angular speed
  function ticker(now) {
    rafId = 0;
    if (!lastTick) lastTick = now;
    var dt = Math.min(0.06, (now - lastTick) / 1000);
    lastTick = now;

    var diff = targetProgress - shownProgress;

    if (draggingNow) {
      // Direct manipulation: follow the finger without lag
      shownProgress = targetProgress;
    } else if (Math.abs(diff) > 0.0008) {
      var maxStep = (MAX_DEG_PER_SEC / 180) * dt;
      // Exponential approach for a smooth landing, clamped to the speed limit
      var step = Math.min(Math.abs(diff), Math.min(maxStep, Math.abs(diff) * 0.3 + 0.0004));
      shownProgress = clamp(shownProgress + (diff > 0 ? step : -step), 0, 1);
    } else {
      shownProgress = targetProgress;
    }

    renderProgress(shownProgress);

    if (draggingNow || Math.abs(targetProgress - shownProgress) > 0.0008) {
      rafId = requestAnimationFrame(ticker);
    } else {
      lastTick = 0;
    }
  }

  function startTicker() {
    if (!rafId) {
      lastTick = 0;
      rafId = requestAnimationFrame(ticker);
    }
  }

  function requestUpdate() {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  }

  function scrollToProgress(targetP) {
    if (reducedMotion) {
      manualProgress = targetP;
      requestUpdate();
      return;
    }
    manualProgress = null;
    // Cap the jump: a large preset change still plays out at the rotation speed limit
    targetProgress = targetP;
    startTicker();
    var topAbs = stage.getBoundingClientRect().top + window.scrollY;
    var b = getScrollBounds();
    window.scrollTo({
      top: targetP <= 0 ? 0 : Math.max(0, topAbs - b.startTop + b.span * targetP),
      behavior: 'smooth'
    });
  }

  // Preset buttons
  pills.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var preset = btn.getAttribute('data-preset');
      if (preset === 'front') scrollToProgress(0.0);
      else if (preset === 'side') scrollToProgress(0.5);
      else if (preset === 'back') scrollToProgress(1.0);
    });
  });

  // Pointer drag-to-rotate on the camera stage
  if (photoStage) {
    var dragging = false;
    var dragStartX = 0;
    var dragStartP = 0;

    photoStage.addEventListener('pointerdown', function (e) {
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      dragging = true;
      draggingNow = true;
      dragStartX = e.clientX;
      dragStartP = manualProgress !== null ? manualProgress : getScrollProgress();
      photoStage.classList.add('is-dragging');
      if (photoStage.setPointerCapture) photoStage.setPointerCapture(e.pointerId);
    });

    photoStage.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      var delta = (e.clientX - dragStartX) / Math.max(240, photoStage.clientWidth * 0.65);
      manualProgress = clamp(dragStartP + delta, 0, 1);
      targetProgress = manualProgress;
      requestUpdate();
    });

    function endDrag(e) {
      if (!dragging) return;
      dragging = false;
      draggingNow = false;
      photoStage.classList.remove('is-dragging');
      if (photoStage.releasePointerCapture && e && e.pointerId !== undefined) {
        try { photoStage.releasePointerCapture(e.pointerId); } catch (_) {}
      }
    }
    photoStage.addEventListener('pointerup', endDrag);
    photoStage.addEventListener('pointercancel', endDrag);
  }

  // Return to scroll control whenever the user scrolls
  window.addEventListener('scroll', function () {
    if (manualProgress !== null && !reducedMotion) {
      manualProgress = null;
    }
    requestUpdate();
  }, { passive: true });

  window.addEventListener('resize', function () {
    syncStageHeight();
    lastDrawnIdx = -1;
    requestUpdate();
  }, { passive: true });
  window.addEventListener('orientationchange', function () {
    setTimeout(function () { syncStageHeight(); lastDrawnIdx = -1; requestUpdate(); }, 220);
  }, { passive: true });

  // Preload: Frame 1 + Last Frame + HD Rear first, then remaining frames in parallel
  function startLoading() {
    fetch('assets/frames/manifest.json')
      .then(function (r) { return r.ok ? r.json() : {}; })
      .catch(function () { return {}; })
      .then(function (meta) {
        totalFrames = meta.count || 96;
        if (Array.isArray(meta.rearBox) && meta.rearBox.length === 4) {
          rearBox = meta.rearBox;
        }
        frames = new Array(totalFrames);

        loadBitmap('assets/frames/frame_0001.webp').then(function (bmp) {
          frames[0] = bmp;
          lastDrawnIdx = -1;
          requestUpdate();
        }).catch(function () {});

        loadBitmap('assets/frames/frame_' + pad4(totalFrames) + '.webp').then(function (bmp) {
          frames[totalFrames - 1] = bmp;
          if (Math.abs((totalFrames - 1) - lastDrawnIdx) <= 2) {
            lastDrawnIdx = -1;
            requestUpdate();
          }
        }).catch(function () {});

        var nextIdx = 1;
        var lastIdx = totalFrames - 1;
        var pumpsRunning = 6;
        function pump() {
          if (nextIdx >= lastIdx) {
            // Rotation frames are all in: only now fetch the 3.3 MB HD rear
            // plate (needed at 180deg), which used to starve the frames.
            pumpsRunning--;
            if (pumpsRunning === 0 && !rearHdBmp) {
              loadBitmap('assets/g81-rear.png').then(function (bmp) {
                rearHdBmp = bmp;
                lastDrawnIdx = -1;
                requestUpdate();
              }).catch(function () {});
            }
            return;
          }
          var cur = nextIdx++;
          loadBitmap('assets/frames/frame_' + pad4(cur + 1) + '.webp')
            .then(function (bmp) {
              frames[cur] = bmp;
              if (Math.abs(cur - lastDrawnIdx) <= 2) {
                lastDrawnIdx = -1;
                requestUpdate();
              }
            })
            .catch(function () {})
            .finally(pump);
        }
        for (var k = 0; k < 6; k++) pump();
      });
  }

  startLoading();
  update();
}

// ── DEMO VIDEO PLAY / PAUSE + REDUCED MOTION ──
function initDemoVideo() {
  var video = document.getElementById('demo-video');
  var btn = document.getElementById('video-toggle');
  if (!video || !btn) return;

  var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion) {
    video.pause();
    btn.classList.add('is-paused');
  }

  function syncBtn() {
    var paused = video.paused;
    btn.classList.toggle('is-paused', paused);
    btn.setAttribute('aria-label', paused ? 'Video abspielen' : 'Video pausieren');
  }

  btn.addEventListener('click', function () {
    if (video.paused) {
      video.play().catch(function () {});
    } else {
      video.pause();
    }
  });
  video.addEventListener('play', syncBtn);
  video.addEventListener('pause', syncBtn);
  syncBtn();
}

// ── REVEAL & SCROLL CUE ──
function initReveal() {
  var items = [].slice.call(document.querySelectorAll('.reveal'));
  function check() {
    var vh = window.innerHeight || document.documentElement.clientHeight;
    for (var i = 0; i < items.length; i++) {
      var el = items[i];
      if (el.classList.contains('revealed')) continue;
      var r = el.getBoundingClientRect();
      if (r.top < vh - 8 && r.bottom > 0) el.classList.add('revealed');
    }
  }
  if (items.length && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('revealed');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -32px 0px' });
    items.forEach(function (el) { io.observe(el); });
  }
  window.addEventListener('scroll', check, { passive: true });
  window.addEventListener('resize', check, { passive: true });
  check();

  var cue = document.getElementById('scroll-cue');
  if (cue) {
    cue.addEventListener('click', function () {
      var stage = document.getElementById('camera-stage');
      if (stage) stage.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  window.addEventListener('scroll', function () {
    document.documentElement.classList.toggle('hide-cue', window.scrollY > 24);
  }, { passive: true });
}

// ── PROMPT COPY (CTA) ──
function initCopyPrompt() {
  var btn = document.getElementById('cta-copy');
  if (!btn || btn.dataset.bound) return;
  btn.dataset.bound = '1';
  var label = btn.querySelector('[data-i18n="ctaBtnCopy"]');
  var timer = null;

  function promptText() {
    var t = T[lang] || T.de;
    return t.ctaPrompt || '';
  }

  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.top = '-1000px';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }

  function feedback(ok) {
    var t = T[lang] || T.de;
    if (label) label.textContent = ok ? (t.ctaBtnCopied || 'Kopiert ✓') : (t.ctaBtnCopy || 'Prompt kopieren');
    btn.classList.toggle('is-copied', ok);
    if (ok) showToast();
    clearTimeout(timer);
    timer = setTimeout(function () {
      if (label) label.textContent = (T[lang] || T.de).ctaBtnCopy;
      btn.classList.remove('is-copied');
    }, 2000);
  }

  var toast = document.getElementById('copy-toast');
  var toastTimer = null;
  var hideTimer = null;

  function showToast() {
    if (!toast) return;
    clearTimeout(toastTimer);
    clearTimeout(hideTimer);
    toast.hidden = false;
    void toast.offsetWidth;
    toast.classList.add('is-visible');
    toastTimer = setTimeout(hideToast, 7000);
  }

  function hideToast() {
    if (!toast || toast.hidden) return;
    clearTimeout(toastTimer);
    toast.classList.remove('is-visible');
    hideTimer = setTimeout(function () {
      if (!toast.classList.contains('is-visible')) toast.hidden = true;
    }, 300);
  }

  var closeBtn = document.getElementById('copy-toast-close');
  if (closeBtn) closeBtn.addEventListener('click', hideToast);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') hideToast();
  });

  btn.addEventListener('click', function () {
    var text = promptText();
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        function () { feedback(true); },
        function () { feedback(fallbackCopy(text)); }
      );
    } else {
      feedback(fallbackCopy(text));
    }
  });
}

// ── INIT (Do not block on DOMContentLoaded) ──
var _cfwInited = false;
function cfwInit() {
  if (_cfwInited) return;
  _cfwInited = true;
  applyTheme(theme);
  applyLang(lang);
  initReveal();
  initCameraStage();
  initDemoVideo();
  initCopyPrompt();
}
cfwInit();
document.addEventListener('DOMContentLoaded', cfwInit, { once: true });
