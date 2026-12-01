/* Live countdown to the event start (Asia/Kolkata), with live/ended states.
 * Pure helpers are exposed on window.Invitation.countdown so they can be tested. */
(function (ns) {
  'use strict';

  var UNITS = ['days', 'hours', 'minutes', 'seconds'];
  var RING_RADIUS = 46;
  var RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

  /** Split the time left until `targetMs` (as seen at `nowMs`) into units. */
  function getTimeParts(targetMs, nowMs) {
    var diff = Math.max(0, targetMs - nowMs);
    var totalSeconds = Math.floor(diff / 1000);
    return {
      days: Math.floor(totalSeconds / 86400),
      hours: Math.floor((totalSeconds % 86400) / 3600),
      minutes: Math.floor((totalSeconds % 3600) / 60),
      seconds: totalSeconds % 60,
      done: diff <= 0
    };
  }

  /** Returns 'upcoming' | 'live' | 'ended' for the given moment. */
  function getEventPhase(nowMs, startMs, endMs) {
    if (nowMs < startMs) return 'upcoming';
    if (nowMs < endMs) return 'live';
    return 'ended';
  }

  function pad(value) {
    return value < 10 ? '0' + value : String(value);
  }

  /** Update a value only when it changes, and replay a short fade on that number. */
  function setValue(el, text) {
    if (!el || el.textContent === text) return;
    el.textContent = text;
    el.classList.remove('is-changing');
    // Force reflow so the animation restarts on every change.
    void el.offsetWidth;
    el.classList.add('is-changing');
  }

  /**
   * Starts the countdown inside `root`.
   * Expects child elements: [data-unit="days|hours|minutes|seconds"] containing
   * a [data-value] node, plus [data-countdown-units] and [data-countdown-status].
   */
  function initCountdown(root, eventConfig) {
    if (!root) return null;

    var startMs = Date.parse(eventConfig.startIso);
    var endMs = Date.parse(eventConfig.endIso);
    var unitsWrap = root.querySelector('[data-countdown-units]');
    var status = root.querySelector('[data-countdown-status]');
    var ring = root.querySelector('[data-ring]');
    var valueNodes = {};
    UNITS.forEach(function (unit) {
      var node = root.querySelector('[data-unit="' + unit + '"] [data-value]');
      if (node) valueNodes[unit] = node;
    });

    var lastPhase = null;
    var timerId = null;

    function render() {
      var now = Date.now();
      var phase = getEventPhase(now, startMs, endMs);

      if (phase !== lastPhase) {
        lastPhase = phase;
        root.setAttribute('data-phase', phase);
        if (unitsWrap) unitsWrap.hidden = phase !== 'upcoming';
        if (status) {
          status.textContent =
            phase === 'live' ? ns.i18n.t('event.liveMessage', eventConfig.liveMessage) :
            phase === 'ended' ? ns.i18n.t('event.endedMessage', eventConfig.endedMessage) : '';
        }
      }

      if (phase === 'upcoming') {
        var parts = getTimeParts(startMs, now);
        UNITS.forEach(function (unit) {
          var text = unit === 'days' ? String(parts.days) : pad(parts[unit]);
          setValue(valueNodes[unit], text);
        });
        // Seconds ring: fills up over each minute and empties as the count goes down.
        if (ring) {
          ring.style.strokeDashoffset = String(RING_CIRCUMFERENCE * (1 - parts.seconds / 60));
        }
      }

      // Stop ticking once the event has ended: nothing more will change.
      if (phase === 'ended') stop();
    }

    function start() {
      if (timerId !== null) return;
      timerId = window.setInterval(render, 1000);
      render(); // may stop the timer immediately if the event has already ended
    }

    function stop() {
      if (timerId === null) return;
      window.clearInterval(timerId);
      timerId = null;
    }

    // Pause work while the tab is hidden; resume (and resync) when visible.
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) stop();
      else if (lastPhase !== 'ended') start();
    });

    // Refresh the status line when the language changes.
    document.addEventListener('languagechange', function () {
      lastPhase = null;
      render();
    });

    start();
    return { stop: stop, render: render };
  }

  ns.countdown = {
    getTimeParts: getTimeParts,
    getEventPhase: getEventPhase,
    initCountdown: initCountdown
  };
})(window.Invitation = window.Invitation || {});
