/*
 * ==========================================================================
 * Housewarming Invitation — central configuration
 * ==========================================================================
 * Every piece of invitation content lives here. Edit this file to change
 * names, dates, messages, images or switch features on/off. The rest of the
 * site reads from `window.INVITE_CONFIG` and does not need to be edited.
 *
 * Times are stored with an explicit +05:30 (IST) offset so the countdown is
 * correct for every visitor, wherever they are in the world.
 * ========================================================================== */
window.INVITE_CONFIG = {

  /* Public URL of the deployed site. Used for share links and Open Graph tags.
     Leave empty to use the current page address when it is served over http(s). */
  siteUrl: "",

  /* Family members shown in the "With warm regards" section. */
  family: {
    closing: "With warm regards,",
    /* One entry per line. Each line is a family unit. */
    lines: ["Rajalakshmi • Janardhanan", "Sharath • Sharika"]
  },

  /* Event information. */
  event: {
    title: "Housewarming Ceremony",
    /* Used by the countdown, calendar and sharing. Always IST. */
    timezone: "Asia/Kolkata",
    startIso: "2026-12-28T12:15:00+05:30",
    endIso: "2026-12-28T13:30:00+05:30",
    displayDate: "Monday, 28 December 2026",
    displayTime: "12:15 PM – 1:30 PM",
    description:
      "Housewarming Ceremony at our new home in Punchakkari, Thiruvallom. " +
      "Your blessings and presence will make our new home auspicious and joyful.",
    /* Shown once the countdown reaches zero, while the event is in progress. */
    liveMessage: "The ceremony is in progress. Thank you for being with us.",
    /* Shown after the event has ended. */
    endedMessage: "Thank you for joining us. Your blessings have made our new home complete."
  },

  /* Location. Google Maps is queried by text, so no coordinates are needed and
     no API key is required. Do not add coordinates unless they are verified. */
  location: {
    name: "Punchakkari, Thiruvallom",
    address: "Punchakkari, Thiruvallom, Thiruvananthapuram, Kerala, India",
    /* Query used for the embedded map and the Get Directions destination. */
    /* The exact place from the family's Google Maps link (plus code CXV8+8XP). */
    mapsQuery: "CXV8+8XP Punchakkari Rural Development Co-operative Society Ltd No 1972, Punchakkari Rd, Thiruvananthapuram, Kerala 695027",
    description:
      "Our new home is located at Punchakkari, near Thiruvallom in Thiruvananthapuram. " +
      "Use the directions button to plan your route from wherever you are."
  },

  /* Invitation copy. */
  messages: {
    welcome:
      "Our dream of having a home has come true!\nWe would love to have you join us for this happy occasion.",
    heroHeading: "Housewarming Ceremony",
    heroSupport:
      "We cordially invite you to join us as we step into a new chapter of our lives with your blessings and presence.",
    invitation: "Your presence will make our new home more auspicious and joyful.",
    notice:
      "We kindly request everyone to join us for the morning ceremony as there will be no programme in the evening.",
    closing: "We look forward to celebrating this special occasion with you and your blessings.",
    homeCaption: "A new beginning, a place filled with dreams and memories."
  },

  /* Sharing. */
  sharing: {
    shareTitle: "Housewarming Ceremony — you are invited",
    shareText: "Join us for our Housewarming Ceremony on Monday, 28 December 2026, 12:15 PM – 1:30 PM.",
    /* Prefilled WhatsApp message. {title} {date} {time} {location} {mapsLink} {siteUrl} are replaced. */
    whatsappTemplate:
      "Namaste 🙏\n\n" +
      "We cordially invite you to our *{title}*.\n\n" +
      "📅 *Date:* {date}\n" +
      "🕛 *Time:* {time}\n" +
      "📍 *Location:* {location}\n" +
      "🗺️ *Directions:* {mapsLink}\n\n" +
      "Your presence will make our new home more auspicious and joyful.\n\n" +
      "{siteUrl}"
  },

  /* Images. Missing files are handled gracefully (the layout still renders). */
  images: {
    houseMain: "assets/images/house-main.svg",
    houseAlt: "Illustration of a traditional Kerala Nalukettu-inspired house with a sloping tiled roof, wooden pillars and a veranda, surrounded by coconut palms",
    background: "assets/images/kerala-background.svg",
    favicon: "assets/icons/favicon.svg",
    ogImage: "assets/images/house-main.svg"
  },

  /* Optional background music. Leave `src` empty to keep the feature disabled.
     Place a royalty-free instrumental file at assets/audio/ and set its path. */
  audio: {
    src: "",
    title: "Traditional instrumental"
  },

  /* Languages. "en" is English (the text in this file and index.html).
     "ml" is Malayalam and "hi" is Hindi; their text is in js/i18n.js. */
  languages: {
    default: "en",
    options: [
      { code: "en", label: "English" },
      { code: "ml", label: "മലയാളം" },
      { code: "hi", label: "हिन्दी" }
    ]
  },

  /* Feature switches. Set to false to hide a feature entirely. */
  features: {
    countdown: true,
    calendarLinks: true,
    maps: true,
    shareButtons: true,
    whatsappShare: true,
    backgroundMusic: true,
    downloadableInvitation: true,

    /* Prepared for future work; not implemented yet. */
    rsvp: false,
    photoGallery: false,
    houseTimeline: false,
    eventSchedule: false,
    languageSwitch: true,
    qrCode: false,
    downloadableInvitation: false,
    guestMessages: false,
    analytics: false
  },

  /* Analytics (future). Set an ID such as "G-XXXXXXX" and enable the
     `analytics` feature to load Google Analytics. Nothing is loaded now. */
  analyticsId: ""
};
