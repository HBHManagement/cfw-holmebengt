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
    heroSub: 'Ein einziger 4-Byte-Patch entfernt die europäische 29:59-Videogrenze dauerhaft auf Hardware-Ebene. Scrolle nach unten, um die Kamera zu drehen und in das Firmware-Display zu zoomen.',
    metaBadge1: '4 Bytes · 0x800BF4A0',
    metaBadge2: 'Akku-raus-persistent',
    metaBadge3: 'Zero Binaries · Open Research',
    loadingModel: '3D-Modell wird geladen...',
    phaseFront: '01 · Vorderansicht',
    phaseSide: '02 · 90°-Schwenk',
    phaseRotate: '03 · Rückseite',
    phaseLcd: '04 · Display-Zoom',
    phaseHud: '05 · 4K Live-Ansicht',
    hudRemaining: '3h 22m verbleibend',
    ctrlFront: 'Front',
    ctrlSide: '90°',
    ctrlBack: 'Rückseite',
    ctrlFirmware: 'Display-Zoom',
    ctrlHud: '4K HUD',
    factsEyebrow: 'Technische Fakten',
    factsTitle: 'Minimaler Eingriff. Volle Kontrolle.',
    factsLead: 'Statt ganzer Firmware-Pakete ändert dieser Patch genau eine einzige 4-Byte-Instruktion im Recording-Timer — alles andere bleibt 100 % Panasonic-Original.',
    fk1: '01 · PATCH',
    fk2: '02 · PERSISTENZ',
    fk3: '03 · VERIFIKATION',
    fk4: '04 · ARCHITEKTUR',
    f1Title: '4 Bytes',
    f1Desc: 'Ein einziger Hook bei 0x800BF4A0 (10 B5 FF F7 zu 00 20 70 47). Menüs, AF, IBIS und Bildqualität bleiben unangetastet.',
    f2Title: 'Dauerhaft',
    f2Desc: 'Einmal sauber geflasht, überlebt die Freischaltung jeden Neustart und kompletten Akku-Wechsel ohne USB-Verbindung.',
    f3Title: 'Verifiziert',
    f3Desc: 'Echtzeit-validiert auf echter EU DMC-G81 V1.60 sowie vollständig über alle 24 Sektionen in nativer ARM-Unicorn-Emulation geprüft.',
    f4Title: 'Open Research',
    f4Desc: 'Keine geleakten AES-Keys, keine urheberrechtlich geschützten .bin-Dateien — nur nachvollziehbare Analyse und Python-Werkzeuge.',
    stepsEyebrow: 'Ablauf',
    stepsTitle: 'Wie es funktioniert',
    stepsLead: 'Jeder Nutzer lädt das Original-Update direkt bei Panasonic und wendet die Dokumentation lokal auf dem eigenen Rechner an.',
    s1Title: 'Original-Update laden',
    s1Desc: 'Offizielle G81__V16.bin direkt vom Panasonic Support herunterladen und SHA-256-Prüfsumme verifizieren.',
    s2Title: 'Lokal patchen & prüfen',
    s2Desc: 'Den 4-Byte-Patch bei 0x800BF4A0 anwenden und alle 24 Sektionen inklusive Prüfsumme offline validieren.',
    s3Title: 'RAM-Bypass & SD-Flash',
    s3Desc: 'Flüchtigen Signatur-Bypass im Service-RAM setzen (0x01D9A6CC: 1 zu 0) und regulär über den SD-Updater als G80__V17.bin flashen.',
    ctaEyebrow: 'Rechtlicher Hinweis & Quellcode',
    ctaTitle: 'Keine Firmware-Binaries. Keine Keys.',
    ctaDesc: 'Aus urheberrechtlichen Gründen hostet cfw.holmebengt.com ausdrücklich keine fertigen Panasonic .bin-Dateien und keine Entschlüsselungsschlüssel. Dokumentiert werden ausschließlich Analyse, RAM-Protokoll und reproduzierbare Verifikation.',
    ctaBtnRepo: 'GitHub Repository',
    ctaBtnBlog: 'Blog',
    ctaBtnHub: 'holmebengt.com',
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
    heroSub: 'A single 4-byte patch permanently removes the European 29:59 video recording limit at the firmware level. Scroll down to rotate the camera and zoom straight into the custom firmware display.',
    metaBadge1: '4 Bytes · 0x800BF4A0',
    metaBadge2: 'Battery-pull persistent',
    metaBadge3: 'Zero Binaries · Open Research',
    loadingModel: 'Loading 3D model...',
    phaseFront: '01 · Front View',
    phaseSide: '02 · 90° Turn',
    phaseRotate: '03 · Rear View',
    phaseLcd: '04 · Display Zoom',
    phaseHud: '05 · 4K Live HUD',
    hudRemaining: '3h 22m remaining',
    ctrlFront: 'Front',
    ctrlSide: '90°',
    ctrlBack: 'Rear',
    ctrlFirmware: 'Display Zoom',
    ctrlHud: '4K HUD',
    factsEyebrow: 'Key Facts',
    factsTitle: 'Minimal patch. Full control.',
    factsLead: 'Instead of shipping bloated firmware packages, this patch modifies one single 4-byte instruction in the recording timer — everything else remains 100% stock Panasonic.',
    fk1: '01 · PATCH',
    fk2: '02 · PERSISTENCE',
    fk3: '03 · VERIFICATION',
    fk4: '04 · ARCHITECTURE',
    f1Title: '4 Bytes',
    f1Desc: 'One clean hook at 0x800BF4A0 (10 B5 FF F7 to 00 20 70 47). Menus, AF, IBIS, and image quality stay completely untouched.',
    f2Title: 'Persistent',
    f2Desc: 'Once flashed properly, the unlock survives every reboot and full battery removal without needing USB.',
    f3Title: 'Verified',
    f3Desc: 'Live-verified on real EU DMC-G81 V1.60 hardware and checked across all 24 sections in native ARM Unicorn emulation.',
    f4Title: 'Open Research',
    f4Desc: 'Zero leaked AES keys, zero copyrighted .bin files — just reproducible analysis and transparent Python tools.',
    stepsEyebrow: 'Workflow',
    stepsTitle: 'How it works',
    stepsLead: 'Users download the official update directly from Panasonic and apply the documented patch locally on their own machine.',
    s1Title: 'Download stock update',
    s1Desc: 'Get the official G81__V16.bin directly from Panasonic support and verify its SHA-256 checksum.',
    s2Title: 'Patch & verify locally',
    s2Desc: 'Apply the 4-byte patch at 0x800BF4A0 and validate all 24 sections and CRC32 offline.',
    s3Title: 'RAM bypass & SD flash',
    s3Desc: 'Set the volatile signature bypass in service RAM (0x01D9A6CC: 1 to 0) and flash via the stock SD updater as G80__V17.bin.',
    ctaEyebrow: 'Legal Notice & Source',
    ctaTitle: 'No firmware binaries. No keys.',
    ctaDesc: 'For copyright reasons, cfw.holmebengt.com does not host patched Panasonic .bin files or decryption keys. Only technical analysis, RAM protocol notes, and verification tooling are published.',
    ctaBtnRepo: 'GitHub Repository',
    ctaBtnBlog: 'Blog',
    ctaBtnHub: 'holmebengt.com',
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
let currentPhaseKey = 'phaseFront';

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
  document.documentElement.lang = l;
  var flagEl = document.getElementById('lang-flag');
  if (flagEl) flagEl.innerHTML = l === 'de' ? HB_FLAGS.gb : HB_FLAGS.de;
  var labelEl = document.getElementById('lang-label');
  if (labelEl) labelEl.textContent = l === 'de' ? 'EN' : 'DE';
  var phaseEl = document.getElementById('stage-phase');
  if (phaseEl && t[currentPhaseKey]) phaseEl.textContent = t[currentPhaseKey];
  localStorage.setItem('hb-lang', l);
}

function toggleLang() {
  applyLang(lang === 'de' ? 'en' : 'de');
}

// ── APPLE-STYLE CANVAS SCROLL CHOREOGRAPHY (72 Alpha WebP Frames + Optical LCD Zoom) ──
function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

function easeInOutCubic(x) {
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

function easeInOutSine(x) {
  return -(Math.cos(Math.PI * x) - 1) / 2;
}

function pad4(n) {
  return String(n).padStart(4, '0');
}

function initCameraStage() {
  var stage = document.getElementById('camera-stage');
  var canvas = document.getElementById('g81-canvas');
  var hud = document.getElementById('hud-overlay');
  var phaseEl = document.getElementById('stage-phase');
  var fillEl = document.getElementById('stage-progress-fill');
  var pctEl = document.getElementById('stage-percent');
  var pills = [].slice.call(document.querySelectorAll('.stage-pill'));
  if (!stage || !canvas) return;

  var ctx = canvas.getContext('2d');
  var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var ticking = false;
  var hudMode = false;

  var totalFrames = 72;
  var frames = new Array(totalFrames);
  var rearHdBmp = null;
  var lastDrawnIdx = -1;
  var lastHdAlpha = -1;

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
    var bmp = findNearestLoaded(idx);
    if (!bmp && !rearHdBmp) return;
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
      // Exact rear camera cutout bounds inside 1280x720 studio frame
      var rx = cw * (292.317 / 1280);
      var ry = ch * (122.4 / 720);
      var rw = cw * (695.366 / 1280);
      var rh = ch * (475.2 / 720);
      ctx.drawImage(rearHdBmp, rx, ry, rw, rh);
      ctx.restore();
    }
    lastDrawnIdx = idx;
    lastHdAlpha = hdAlpha;
  }

  function setActivePill(preset) {
    pills.forEach(function (btn) {
      btn.classList.toggle('is-active', btn.getAttribute('data-preset') === preset);
    });
  }

  function setHud(on) {
    hudMode = Boolean(on);
    if (hud) {
      hud.classList.toggle('is-visible', hudMode);
      hud.setAttribute('aria-hidden', hudMode ? 'false' : 'true');
    }
  }

  function update() {
    ticking = false;
    var rect = stage.getBoundingClientRect();
    var scrollable = Math.max(1, stage.offsetHeight - window.innerHeight);
    var p = reducedMotion ? 0.66 : clamp(-rect.top / scrollable, 0, 1);

    if (fillEl) fillEl.style.width = (p * 100).toFixed(1) + '%';
    if (pctEl) pctEl.textContent = Math.round(p * 100) + '%';

    if (reducedMotion) {
      drawFrame(totalFrames - 1, 1);
      return;
    }

    var idx = 0;
    var zoom = 1;
    var tx = 0;
    var ty = 0;
    var hdAlpha = 0;

    if (p <= 0.66) {
      // Smooth continuous 180-deg turntable rotation across all 72 video frames
      var tRot = easeInOutSine(p / 0.66);
      idx = Math.round(tRot * (totalFrames - 1));
    } else {
      idx = totalFrames - 1;
      var maxZoom = window.innerWidth <= 520 ? 2.15 : 2.65;
      var tZoom = easeInOutCubic(clamp((p - 0.66) / 0.22, 0, 1));
      zoom = 1 + (maxZoom - 1) * tZoom;
      // Blend smoothly into full-res g81-rear.png so HolmeBengtCFW Ver.1.6 stays razor-sharp
      hdAlpha = clamp((p - 0.66) / 0.10, 0, 1);
      // Center LCD (45.1%, 62.6%) to viewport center (50%, 50%)
      tx = 4.9 * tZoom;
      ty = -12.6 * tZoom;
    }

    if (idx !== lastDrawnIdx || Math.abs(hdAlpha - lastHdAlpha) > 0.01) {
      drawFrame(idx, hdAlpha);
    }

    canvas.style.transform =
      'translate3d(' + tx.toFixed(2) + '%, ' + ty.toFixed(2) + '%, 0) scale(' + zoom.toFixed(4) + ')';

    if (p < 0.70 && hudMode) {
      setHud(false);
    }

    var nextPhase = 'phaseFront';
    var nextPreset = 'front';
    if (p >= 0.72) {
      nextPhase = hudMode ? 'phaseHud' : 'phaseLcd';
      nextPreset = hudMode ? 'hud' : 'lcd';
    } else if (p >= 0.56) {
      nextPhase = 'phaseRotate';
      nextPreset = 'back';
    } else if (p >= 0.22) {
      nextPhase = 'phaseSide';
      nextPreset = 'side';
    }

    if (nextPhase !== currentPhaseKey) {
      currentPhaseKey = nextPhase;
      if (phaseEl && T[lang][nextPhase]) {
        phaseEl.textContent = T[lang][nextPhase];
      }
    }
    setActivePill(nextPreset);
  }

  function requestUpdate() {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  }

  function scrollToProgress(targetP) {
    var topAbs = stage.getBoundingClientRect().top + window.scrollY;
    var scrollable = Math.max(1, stage.offsetHeight - window.innerHeight);
    window.scrollTo({
      top: topAbs + scrollable * targetP,
      behavior: reducedMotion ? 'auto' : 'smooth'
    });
  }

  pills.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var preset = btn.getAttribute('data-preset');
      if (preset === 'front') {
        setHud(false);
        scrollToProgress(0.0);
      } else if (preset === 'side') {
        setHud(false);
        scrollToProgress(0.33);
      } else if (preset === 'back') {
        setHud(false);
        scrollToProgress(0.66);
      } else if (preset === 'lcd') {
        setHud(false);
        scrollToProgress(0.88);
        setActivePill('lcd');
      } else if (preset === 'hud') {
        setHud(true);
        scrollToProgress(0.88);
        setActivePill('hud');
        currentPhaseKey = 'phaseHud';
        if (phaseEl && T[lang].phaseHud) phaseEl.textContent = T[lang].phaseHud;
      }
    });
  });

  // Start preloading: Frame 1 + crisp rear HD first, then all remaining frames in batches
  function startLoading() {
    fetch('assets/frames/manifest.json')
      .then(function (r) { return r.ok ? r.json() : { count: 72 }; })
      .catch(function () { return { count: 72 }; })
      .then(function (meta) {
        totalFrames = meta.count || 72;
        frames = new Array(totalFrames);

        loadBitmap('assets/g81-rear.png').then(function (bmp) {
          rearHdBmp = bmp;
          lastDrawnIdx = -1;
          requestUpdate();
        }).catch(function () {});

        loadBitmap('assets/frames/frame_0001.webp').then(function (bmp) {
          frames[0] = bmp;
          lastDrawnIdx = -1;
          requestUpdate();
        }).catch(function () {});

        // Load remaining frames smoothly in 6 parallel lanes
        var nextIdx = 1;
        function pump() {
          if (nextIdx >= totalFrames) return;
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

  window.addEventListener('scroll', requestUpdate, { passive: true });
  window.addEventListener('resize', function () {
    lastDrawnIdx = -1;
    requestUpdate();
  }, { passive: true });
  startLoading();
  update();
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
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    items.forEach(function (el) { io.observe(el); });
  }
  window.addEventListener('scroll', check, { passive: true });
  window.addEventListener('resize', check, { passive: true });
  check();

  window.addEventListener('scroll', function () {
    if (window.scrollY > 8) document.documentElement.classList.add('hide-cue');
  }, { passive: true });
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
}
cfwInit();
document.addEventListener('DOMContentLoaded', cfwInit, { once: true });
