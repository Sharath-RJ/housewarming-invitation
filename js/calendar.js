/* Calendar helpers: Google Calendar link and downloadable .ics file.
 * Times are emitted in UTC (the "Z" form), which every calendar app understands
 * and which avoids any timezone-definition issues. */
(function (ns) {
  'use strict';

  /** ISO string -> compact UTC form, e.g. 20261228T064500Z */
  function toUtcStamp(isoString) {
    var d = new Date(isoString);
    var pad = function (n) { return n < 10 ? '0' + n : String(n); };
    return d.getUTCFullYear() +
      pad(d.getUTCMonth() + 1) +
      pad(d.getUTCDate()) + 'T' +
      pad(d.getUTCHours()) +
      pad(d.getUTCMinutes()) +
      pad(d.getUTCSeconds()) + 'Z';
  }

  /** Escape text for iCalendar (RFC 5545). */
  function escapeIcs(text) {
    return String(text || '')
      .replace(/\\/g, '\\\\')
      .replace(/;/g, '\\;')
      .replace(/,/g, '\\,')
      .replace(/\r?\n/g, '\\n');
  }

  /** Fold lines longer than 75 octets as required by RFC 5545. */
  function foldLine(line) {
    if (line.length <= 75) return line;
    var parts = [];
    for (var i = 0; i < line.length; i += 75) {
      parts.push(line.slice(i, i + 75));
    }
    return parts.join('\r\n ');
  }

  function buildDetails(cfg) {
    return cfg.event.description + '\n\nVenue: ' + cfg.location.address;
  }

  /** Google Calendar "create event" URL. */
  function getGoogleCalendarUrl(cfg) {
    var params = new URLSearchParams({
      action: 'TEMPLATE',
      text: cfg.event.title,
      dates: toUtcStamp(cfg.event.startIso) + '/' + toUtcStamp(cfg.event.endIso),
      details: buildDetails(cfg),
      location: cfg.location.address,
      ctz: cfg.event.timezone
    });
    return 'https://calendar.google.com/calendar/render?' + params.toString();
  }

  /** Full iCalendar (.ics) document as a string. */
  function buildIcs(cfg, nowIso) {
    var stamp = toUtcStamp(nowIso || new Date().toISOString());
    var uid = 'housewarming-' + toUtcStamp(cfg.event.startIso) + '@invitation.local';
    var lines = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Housewarming Invitation//EN',
      'CALSCALE:GREGORIAN',
      'METHOD:PUBLISH',
      'BEGIN:VEVENT',
      'UID:' + uid,
      'DTSTAMP:' + stamp,
      'DTSTART:' + toUtcStamp(cfg.event.startIso),
      'DTEND:' + toUtcStamp(cfg.event.endIso),
      'SUMMARY:' + escapeIcs(cfg.event.title),
      'DESCRIPTION:' + escapeIcs(buildDetails(cfg)),
      'LOCATION:' + escapeIcs(cfg.location.address),
      'STATUS:CONFIRMED',
      'BEGIN:VALARM',
      'ACTION:DISPLAY',
      'DESCRIPTION:Housewarming Ceremony starts soon',
      'TRIGGER:-PT1H',
      'END:VALARM',
      'END:VEVENT',
      'END:VCALENDAR'
    ];
    return lines.map(foldLine).join('\r\n') + '\r\n';
  }

  /** Triggers a browser download of the .ics file. Returns false if unsupported. */
  function downloadIcs(cfg) {
    try {
      var blob = new Blob([buildIcs(cfg)], { type: 'text/calendar;charset=utf-8' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = 'housewarming-ceremony.ics';
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
      return true;
    } catch (err) {
      return false;
    }
  }

  /** Wires up the calendar buttons inside `root`. */
  function initCalendar(root, cfg) {
    if (!root) return;
    var gcal = root.querySelector('[data-action="google-calendar"]');
    var ics = root.querySelector('[data-action="download-ics"]');
    if (gcal) gcal.href = getGoogleCalendarUrl(cfg);
    if (ics) {
      ics.addEventListener('click', function (event) {
        event.preventDefault();
        if (!downloadIcs(cfg)) {
          window.alert('Your browser could not download the calendar file. Please use the Google Calendar button instead.');
        }
      });
    }
  }

  ns.calendar = {
    toUtcStamp: toUtcStamp,
    getGoogleCalendarUrl: getGoogleCalendarUrl,
    buildIcs: buildIcs,
    downloadIcs: downloadIcs,
    initCalendar: initCalendar
  };
})(window.Invitation = window.Invitation || {});
