# Housewarming Invitation

A static, mobile-first digital invitation for the Housewarming Ceremony.
Built with plain HTML, CSS and vanilla JavaScript. No framework, no build step, no backend.

## Run it locally

Either open `index.html` directly in a browser, or serve the folder (recommended, so every feature behaves the same as it will online):

```bash
cd /Users/sharath/Desktop/Invitation
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Change the content

All invitation details live in **`js/config.js`**: family names, event date and time, location, messages, Google Maps query, WhatsApp template, image paths, optional music and feature switches. Times use an explicit `+05:30` (IST) offset, so the countdown is correct for every visitor.

## Folder structure

```
index.html                 Page structure and copy (copy is also filled from config)
assets/
  images/
    house-main.svg         House illustration (hero and "Our New Home")
    kerala-background.svg  Palm-frond greenery used as a soft background
  icons/
    favicon.svg            Browser tab icon
  audio/                   Put an optional instrumental track here
css/
  style.css                Design tokens (colours, type, spacing), base and components
  animations.css           Entrance, reveal, hover and countdown animations; reduced-motion rules
  responsive.css           Breakpoints for tablet and desktop, print styles
js/
  config.js                Single source of truth for all invitation content and feature flags
  main.js                  Entry point: fills content, applies flags, starts modules, music
  countdown.js             Live countdown to 12:15 PM IST, with live and ended states
  calendar.js              Google Calendar link and .ics download
  maps.js                  Embedded map (lazy-loaded) and Get Directions link
  sharing.js               Web Share, copy-link fallback, prefilled WhatsApp message
```

## Features

- Hero with Om symbol, welcome message and house illustration, with a gentle entrance animation.
- Event details with calendar, clock and location icons.
- Live countdown in Asia/Kolkata time. It switches to a "in progress" message during the ceremony and an "ended" message afterwards.
- Add to Google Calendar, and download a `.ics` file (UTC times, one-hour reminder).
- Google Maps: embedded search map (no API key, lazy-loaded), and a **Get Directions** button that opens Google Maps in a new tab, where the visitor enters their own starting point.
- Share Invitation (Web Share API, shown only where supported), Copy link (with fallback for older browsers), and WhatsApp with a prefilled message containing date, time, location and directions.
- Optional background music. It never autoplays, has a visible play/pause control, and stays hidden unless `audio.src` is set.
- Scroll-reveal animations via Intersection Observer. `prefers-reduced-motion` disables all motion.
- Semantic HTML, meta and Open Graph tags, JSON-LD Event data, skip link, visible focus states, and touch-friendly 48px targets.

## Before you publish

1. **Absolute URLs.** Set `siteUrl` in `js/config.js`, and set `og:url` and `og:image` in `index.html` to the live address. Most social platforms ignore relative image URLs.
2. **House photo (optional).** The house is drawn as an SVG illustration so the site works without extra files. To use a photograph, replace `assets/images/house-main.svg` and update `images.houseMain` in `js/config.js`. Keep the file name or update the config.
3. **Reference invitation card.** The config and folder plan mention `assets/images/invitation-reference.webp`. It was not supplied with the project, so it is not included. Add it if you want it as a reference or download.
4. **Background music (optional).** Add a royalty-free instrumental file to `assets/audio/` and set `audio.src`, for example `"assets/audio/instrumental.mp3"`.
5. **Namaste icon.** The notice section uses a simple hand-drawn SVG. Swap it for a preferred icon if you have one.

## Features prepared for later

These are listed in `features` in `js/config.js` and are set to `false`. They are not implemented yet.

RSVP (attending / not attending), guest name and attendee count, WhatsApp RSVP, photo gallery, construction journey timeline, detailed event schedule, Malayalam and English switching, QR code for sharing, downloadable invitation image or PDF, guest messages and blessings, and Google Analytics (set `analyticsId`).

To add one: build a module in `js/`, read any new settings from `config.js`, and call it from `main.js` behind its feature flag. No existing code needs to be rewritten.

## Browser support

Modern Chrome, Edge, Firefox, Safari and their mobile versions. Web Share is used only where the browser supports it. Everything else falls back to copy link and WhatsApp.
