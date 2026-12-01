/* Google Maps integration (no API key required).
 * - Embedded map uses a text search query (no coordinates are invented).
 * - "Get Directions" opens Google Maps directions to the venue in a new tab; the
 *   visitor picks their own starting point inside Google Maps. */
(function (ns) {
  'use strict';

  /** Embedded map (search query, no API key). */
  function getEmbedUrl(cfg) {
    return 'https://www.google.com/maps?q=' +
      encodeURIComponent(cfg.location.mapsQuery) + '&output=embed';
  }

  /** Directions to the venue. Without an `origin`, Google Maps asks the visitor for a start point. */
  function getDirectionsUrl(cfg) {
    var params = new URLSearchParams({
      api: '1',
      destination: cfg.location.mapsQuery,
      travelmode: 'driving'
    });
    return 'https://www.google.com/maps/dir/?' + params.toString();
  }

  /** Public place link, used when sharing the location. */
  function getPlaceUrl(cfg) {
    return 'https://www.google.com/maps/search/?api=1&query=' +
      encodeURIComponent(cfg.location.mapsQuery);
  }

  /**
   * Wires the map section. The iframe is only given its src when it is about to
   * scroll into view, so Google's resources are not fetched on first paint.
   */
  function initMaps(root, cfg) {
    if (!root) return;
    var frame = root.querySelector('[data-map-frame]');
    var directions = root.querySelector('[data-action="directions"]');
    var embedUrl = getEmbedUrl(cfg);

    if (directions) {
      directions.href = getDirectionsUrl(cfg);
      directions.target = '_blank';
      directions.rel = 'noopener noreferrer';
    }

    if (!frame) return;
    frame.setAttribute('title', 'Map showing ' + cfg.location.address);

    var load = function () {
      frame.src = embedUrl;
    };

    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        if (entries.some(function (e) { return e.isIntersecting; })) {
          load();
          io.disconnect();
        }
      }, { rootMargin: '200px' });
      io.observe(frame);
    } else {
      load();
    }
  }

  ns.maps = {
    getEmbedUrl: getEmbedUrl,
    getDirectionsUrl: getDirectionsUrl,
    getPlaceUrl: getPlaceUrl,
    initMaps: initMaps
  };
})(window.Invitation = window.Invitation || {});
