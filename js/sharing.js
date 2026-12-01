/* Sharing: Web Share API (where supported), copy-link fallback, and a
 * prefilled WhatsApp message built from the central config. */
(function (ns) {
  'use strict';

  /** Best public address for the invitation. */
  function getShareUrl(cfg) {
    if (cfg.siteUrl) return cfg.siteUrl;
    return /^https?:/.test(window.location.protocol) ? window.location.href : '';
  }

  /** Fills the WhatsApp template with event details and the directions link. */
  function buildWhatsAppMessage(cfg, mapsLink) {
    var values = {
      title: cfg.event.title,
      date: cfg.event.displayDate,
      time: cfg.event.displayTime,
      location: cfg.location.address,
      mapsLink: mapsLink || '',
      siteUrl: getShareUrl(cfg)
    };
    return cfg.sharing.whatsappTemplate
      .replace(/\{(\w+)\}/g, function (match, key) {
        return Object.prototype.hasOwnProperty.call(values, key) ? values[key] : match;
      })
      .replace(/\n{3,}/g, '\n\n')
      .trim();
  }

  function getWhatsAppUrl(cfg, mapsLink) {
    return 'https://wa.me/?text=' + encodeURIComponent(buildWhatsAppMessage(cfg, mapsLink));
  }

  /** Copies text using the Clipboard API, falling back to a hidden textarea. */
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(function () { return true; }, function () {
        return legacyCopy(text);
      });
    }
    return Promise.resolve(legacyCopy(text));
  }

  function legacyCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (err) { ok = false; }
    ta.remove();
    return ok;
  }

  /** Small status message for screen readers and sighted users. */
  function announce(message) {
    var region = document.querySelector('[data-toast]');
    if (!region) return;
    region.textContent = message;
    region.classList.add('is-visible');
    window.clearTimeout(announce._timer);
    announce._timer = window.setTimeout(function () {
      region.classList.remove('is-visible');
    }, 2600);
  }

  function initSharing(root, cfg) {
    if (!root) return;
    var shareBtn = root.querySelector('[data-action="share"]');
    var copyBtn = root.querySelector('[data-action="copy-link"]');
    var waBtn = root.querySelector('[data-action="whatsapp"]');
    var mapsLink = ns.maps ? ns.maps.getPlaceUrl(cfg) : '';
    var url = getShareUrl(cfg) || window.location.href;

    if (shareBtn) {
      // Hide the native share button where it cannot be used; copy-link still works.
      if (!navigator.share) shareBtn.hidden = true;
      shareBtn.addEventListener('click', function () {
        var data = { title: cfg.sharing.shareTitle, text: cfg.sharing.shareText, url: url };
        navigator.share(data).catch(function (err) {
          // User dismissing the sheet is not an error worth reporting.
          if (err && err.name !== 'AbortError') announce('Sharing is not available here. Use Copy link instead.');
        });
      });
    }

    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        copyText(url).then(function (ok) {
          announce(ok ? 'Invitation link copied to clipboard.' : 'Could not copy automatically. Please copy the address bar link.');
        });
      });
    }

    if (waBtn) {
      waBtn.href = getWhatsAppUrl(cfg, mapsLink);
      waBtn.target = '_blank';
      waBtn.rel = 'noopener noreferrer';
    }
  }

  ns.sharing = {
    buildWhatsAppMessage: buildWhatsAppMessage,
    getWhatsAppUrl: getWhatsAppUrl,
    copyText: copyText,
    announce: announce,
    initSharing: initSharing
  };
})(window.Invitation = window.Invitation || {});
