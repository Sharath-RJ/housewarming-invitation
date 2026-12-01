/* Entry point: fills content from config, applies feature flags, and starts
 * each module. Runs after the DOM is ready. Classic script (no modules) so the
 * site also works when opened directly from the file system. */
(function (ns) {
  'use strict';

  var cfg = window.INVITE_CONFIG || {};

  /** Read a dotted path such as "messages.welcome" from the config. */
  function getPath(path) {
    return path.split('.').reduce(function (obj, key) {
      return obj && obj[key] !== undefined ? obj[key] : undefined;
    }, cfg);
  }

  function feature(name) {
    return !!(cfg.features && cfg.features[name]);
  }

  /** [data-config="a.b"] → textContent; [data-config-src] → image src. */
  function fillFromConfig(root) {
    root.querySelectorAll('[data-config]').forEach(function (el) {
      var value = getPath(el.getAttribute('data-config'));
      if (typeof value === 'string') el.textContent = value;
    });
    root.querySelectorAll('[data-config-src]').forEach(function (img) {
      var src = getPath(img.getAttribute('data-config-src'));
      if (src) img.setAttribute('src', src);
    });
  }

  /** Hide elements whose feature flag is off: [data-feature="name"]. */
  function applyFeatureFlags(root) {
    root.querySelectorAll('[data-feature]').forEach(function (el) {
      el.hidden = !feature(el.getAttribute('data-feature'));
    });
  }

  function renderFamily() {
    var list = document.querySelector('[data-family-lines]');
    if (!list || !cfg.family) return;
    list.innerHTML = '';
    (cfg.family.lines || []).forEach(function (line, index) {
      var p = document.createElement('p');
      p.className = 'family-line';
      p.textContent = line;
      // Translation key, so the names can be shown in other languages (see js/i18n.js).
      p.setAttribute('data-i18n', 'family.line' + index);
      list.appendChild(p);
    });
  }

  /** If the house image fails to load, keep the layout intact with a soft placeholder. */
  function handleImageFallbacks(root) {
    root.querySelectorAll('img[data-fallback]').forEach(function (img) {
      img.addEventListener('error', function () {
        var figure = img.closest('figure');
        if (figure) figure.classList.add('has-missing-image');
        img.hidden = true;
      });
    });
  }

  /** Gentle fade-up when elements enter the viewport. CSS handles the motion. */
  function initReveal(root) {
    var items = root.querySelectorAll('[data-reveal]');
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!('IntersectionObserver' in window) || reduce) {
      items.forEach(function (el) { el.classList.add('is-revealed'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
    items.forEach(function (el) { io.observe(el); });
  }

  /** Optional background music. Never autoplays; disabled when no file is configured. */
  function initMusic() {
    var button = document.querySelector('[data-music-toggle]');
    var audioCfg = cfg.audio || {};
    if (!button || !feature('backgroundMusic') || !audioCfg.src) {
      if (button) button.hidden = true;
      return;
    }

    var audio = new Audio();
    audio.loop = true;
    audio.preload = 'none';
    audio.src = audioCfg.src;
    var label = button.querySelector('[data-music-label]');

    // If the file is missing, quietly hide the control instead of breaking the page.
    audio.addEventListener('error', function () { button.hidden = true; });

    var playing = false;

    function setPlaying(isPlaying) {
      playing = isPlaying;
      var text = isPlaying
        ? ns.i18n.t('ui.pauseMusic', 'Pause music')
        : ns.i18n.t('ui.playMusic', 'Play music');
      button.setAttribute('aria-pressed', String(isPlaying));
      button.setAttribute('aria-label', text);
      button.classList.toggle('is-playing', isPlaying);
      if (label) label.textContent = text;
    }

    button.hidden = false;
    setPlaying(false);
    document.addEventListener('languagechange', function () { setPlaying(playing); });
    button.addEventListener('click', function () {
      if (audio.paused) {
        audio.play().then(function () { setPlaying(true); }, function () { setPlaying(false); });
      } else {
        audio.pause();
        setPlaying(false);
      }
    });
  }

  function initScrollCue() {
    var cue = document.querySelector('[data-action="scroll-to-details"]');
    if (!cue) return;
    cue.addEventListener('click', function () {
      var target = document.getElementById('event-details');
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    // Once the visitor scrolls, the bobbing cue fades out and stops.
    var hideCue = function () {
      if (window.scrollY > 80) {
        cue.classList.add('is-hidden-on-scroll');
        window.removeEventListener('scroll', hideCue);
      }
    };
    window.addEventListener('scroll', hideCue, { passive: true });
  }

  function init() {
    var root = document;
    document.documentElement.classList.add('js');

    fillFromConfig(root);
    applyFeatureFlags(root);
    renderFamily();
    // Must run after the config has filled the page, so English is captured correctly.
    ns.i18n.init();
    handleImageFallbacks(root);
    initReveal(root);
    initScrollCue();
    initMusic();

    var eventCfg = cfg.event;
    if (feature('countdown')) {
      ns.countdown.initCountdown(document.querySelector('[data-countdown]'), eventCfg);
    }
    if (feature('calendarLinks')) {
      ns.calendar.initCalendar(document.querySelector('[data-calendar]'), cfg);
    }
    if (feature('maps')) {
      ns.maps.initMaps(document.querySelector('[data-maps]'), cfg);
    }
    if (feature('shareButtons') || feature('whatsappShare')) {
      ns.sharing.initSharing(document.querySelector('[data-sharing]'), cfg);
    }
    // Reveal the page once everything is wired (CSS fades it in).
    document.body.classList.add('is-ready');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  ns.main = { getPath: getPath, feature: feature };
})(window.Invitation = window.Invitation || {});
