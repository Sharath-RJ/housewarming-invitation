/* Language switch: English (default), Malayalam (ml) and Hindi (hi).
 * English is the source text already in index.html and js/config.js. Elements
 * marked with data-i18n="key" are switched using the DICTIONARY below. The
 * visitor's choice is remembered on this device only. */
(function (ns) {
  'use strict';

  var STORAGE_KEY = 'invitation-language';
  var SUPPORTED = ['en', 'ml', 'hi'];
  var current = 'en';

  var DICTIONARY = {
    ml: {
      'ui.skip': 'ഉള്ളടക്കത്തിലേക്ക് പോകുക',
      'ui.scroll': 'പരിപാടിയുടെ വിവരങ്ങൾ ↓',
      'ui.invited': 'നിങ്ങളെ ക്ഷണിക്കുന്നു',
      'ui.countdownTitle': 'ചടങ്ങിലേക്കുള്ള കൗണ്ട്ഡൗൺ',
      'ui.days': 'ദിവസങ്ങൾ',
      'ui.hours': 'മണിക്കൂർ',
      'ui.minutes': 'മിനിറ്റ്',
      'ui.seconds': 'സെക്കൻഡ്',
      'ui.addCalendar': 'Google Calendar-ൽ ചേർക്കുക',
      'ui.directions': 'വഴി കാണുക',
      'ui.directionsHint': 'Google Maps പുതിയ ടാബിൽ തുറക്കും. വഴി കാണാൻ അവിടെ നിങ്ങളുടെ യാത്ര തുടങ്ങുന്ന സ്ഥലം നൽകുക.',
      'ui.our': 'ഞങ്ങളുടെ',
      'ui.newHome': 'പുതിയ വീട്',
      'ui.findWay': 'വഴി കണ്ടെത്തുക',
      'ui.locationDirections': 'സ്ഥലവും ദിശയും',
      'ui.notice': 'പ്രധാന അറിയിപ്പ്',
      'ui.footer': 'പുഞ്ചക്കരി, തിരുവല്ലം · തിരുവനന്തപുരം, കേരളം',
      'ui.playMusic': 'സംഗീതം പ്ലേ ചെയ്യുക',
      'ui.pauseMusic': 'സംഗീതം നിർത്തുക',
      'ui.downloadInvitation': 'ക്ഷണക്കത്ത് ഡൗൺലോഡ് ചെയ്യുക',
      'messages.welcome': 'ഞങ്ങളുടെ ഒരു വീടെന്ന സ്വപ്നം സഫലമായി!\nഈ സന്തോഷകരമായ അവസരത്തിൽ നിങ്ങൾ ഞങ്ങളോടൊപ്പം ചേരണമെന്ന് ഞങ്ങൾ ആഗ്രഹിക്കുന്നു.',
      'messages.heroHeading': 'ഗൃഹപ്രവേശ ചടങ്ങ്',
      'messages.heroSupport': 'നിങ്ങളുടെ അനുഗ്രഹങ്ങളോടും സാന്നിധ്യത്തോടും കൂടി ഞങ്ങളുടെ ജീവിതത്തിലെ ഒരു പുതിയ അധ്യായത്തിലേക്ക് കടക്കുമ്പോൾ ഞങ്ങളോടൊപ്പം ചേരാൻ നിങ്ങളെ ഹൃദയപൂർവ്വം ക്ഷണിക്കുന്നു.',
      'messages.invitation': 'നിങ്ങളുടെ സാന്നിധ്യം ഞങ്ങളുടെ പുതിയ വീടിനെ കൂടുതൽ മംഗളകരവും സന്തോഷകരവും ആക്കും.',
      'messages.notice': 'രാവിലത്തെ ചടങ്ങിൽ എല്ലാവരും ഞങ്ങളോടൊപ്പം ചേരണമെന്ന് ഞങ്ങൾ വിനയപൂർവ്വം അഭ്യർത്ഥിക്കുന്നു. വൈകുന്നേരം പരിപാടികളൊന്നും ഉണ്ടായിരിക്കില്ല.',
      'messages.closing': 'നിങ്ങളോടും നിങ്ങളുടെ അനുഗ്രഹങ്ങളോടും കൂടി ഈ പ്രത്യേക അവസരം ആഘോഷിക്കാൻ ഞങ്ങൾ കാത്തിരിക്കുന്നു.',
      'messages.homeCaption': 'ഒരു പുതിയ തുടക്കം, സ്വപ്നങ്ങളും ഓർമ്മകളും നിറഞ്ഞ ഇടം.',
      'event.title': 'ഗൃഹപ്രവേശ ചടങ്ങ്',
      'event.displayDate': 'തിങ്കൾ, 2026 ഡിസംബർ 28',
      'event.displayTime': 'ഉച്ചയ്ക്ക് 12:15 – ഉച്ചയ്ക്ക് 1:30',
      'event.liveMessage': 'ചടങ്ങ് നടന്നുകൊണ്ടിരിക്കുന്നു. ഞങ്ങളോടൊപ്പം ഉള്ളതിന് നന്ദി.',
      'event.endedMessage': 'ഞങ്ങളോടൊപ്പം ചേർന്നതിന് നന്ദി. നിങ്ങളുടെ അനുഗ്രഹങ്ങൾ ഞങ്ങളുടെ പുതിയ വീടിനെ പൂർണ്ണമാക്കി.',
      'location.address': 'പുഞ്ചക്കരി, തിരുവല്ലം, തിരുവനന്തപുരം, കേരളം, ഇന്ത്യ',
      'location.description': 'ഞങ്ങളുടെ പുതിയ വീട് തിരുവനന്തപുരത്തെ തിരുവല്ലത്തിനടുത്ത് പുഞ്ചക്കരിയിലാണ്. നിങ്ങൾ എവിടെ നിന്നായാലും വഴി ആസൂത്രണം ചെയ്യാൻ ദിശാ ബട്ടൺ ഉപയോഗിക്കുക.',
      'family.closing': 'സ്നേഹപൂർവ്വം,',
      'family.line0': 'രാജലക്ഷ്മി • ജനാർദ്ദനൻ',
      'family.line1': 'ശരത് • ശാരിക'
    },
    hi: {
      'ui.skip': 'सामग्री पर जाएँ',
      'ui.scroll': 'कार्यक्रम का विवरण ↓',
      'ui.invited': 'आप आमंत्रित हैं',
      'ui.countdownTitle': 'समारोह तक उलटी गिनती',
      'ui.days': 'दिन',
      'ui.hours': 'घंटे',
      'ui.minutes': 'मिनट',
      'ui.seconds': 'सेकंड',
      'ui.addCalendar': 'Google Calendar में जोड़ें',
      'ui.directions': 'रास्ता देखें',
      'ui.directionsHint': 'Google Maps नए टैब में खुलेगा। रास्ता देखने के लिए वहाँ अपना प्रारंभिक स्थान लिखें।',
      'ui.our': 'हमारा',
      'ui.newHome': 'नया घर',
      'ui.findWay': 'रास्ता खोजें',
      'ui.locationDirections': 'स्थान और दिशा-निर्देश',
      'ui.notice': 'महत्वपूर्ण सूचना',
      'ui.footer': 'पुंचक्करी, तिरुवल्लम · तिरुवनंतपुरम, केरल',
      'ui.playMusic': 'संगीत चलाएँ',
      'ui.pauseMusic': 'संगीत रोकें',
      'ui.downloadInvitation': 'आमंत्रण डाउनलोड करें',
      'messages.welcome': 'हमारे घर का सपना सच हो गया है!\nइस खुशी के अवसर पर हम चाहते हैं कि आप हमारे साथ शामिल हों।',
      'messages.heroHeading': 'गृहप्रवेश समारोह',
      'messages.heroSupport': 'अपने आशीर्वाद और उपस्थिति के साथ जीवन के एक नए अध्याय में कदम रखते हुए, हम आपको सादर आमंत्रित करते हैं।',
      'messages.invitation': 'आपकी उपस्थिति हमारे नए घर को और भी शुभ और आनंदमय बनाएगी।',
      'messages.notice': 'हम विनम्रता से सभी से अनुरोध करते हैं कि सुबह के समारोह में हमारे साथ शामिल हों, क्योंकि शाम को कोई कार्यक्रम नहीं होगा।',
      'messages.closing': 'आपके साथ और आपके आशीर्वाद से इस विशेष अवसर का उत्सव मनाने के लिए हम उत्सुक हैं।',
      'messages.homeCaption': 'एक नई शुरुआत, सपनों और यादों से भरा एक स्थान।',
      'event.title': 'गृहप्रवेश समारोह',
      'event.displayDate': 'सोमवार, 28 दिसंबर 2026',
      'event.displayTime': 'दोपहर 12:15 – दोपहर 1:30',
      'event.liveMessage': 'समारोह चल रहा है। हमारे साथ होने के लिए धन्यवाद।',
      'event.endedMessage': 'हमारे साथ जुड़ने के लिए धन्यवाद। आपके आशीर्वाद ने हमारे नए घर को पूर्ण कर दिया है।',
      'location.address': 'पुंचक्करी, तिरुवल्लम, तिरुवनंतपुरम, केरल, भारत',
      'location.description': 'हमारा नया घर तिरुवनंतपुरम में तिरुवल्लम के पास पुंचक्करी में है। आप जहाँ से भी हों, रास्ता देखने के लिए दिशा बटन का उपयोग करें।',
      'family.closing': 'सस्नेह,',
      'family.line0': 'राजलक्ष्मी • जनार्दनन',
      'family.line1': 'शरत • शारिका'
    }
  };

  function defaultLanguage() {
    var cfg = window.INVITE_CONFIG || {};
    var d = cfg.languages && cfg.languages.default;
    return SUPPORTED.indexOf(d) >= 0 ? d : 'en';
  }

  /** Translated text for `key` in the current language, or `fallback` (English). */
  function t(key, fallback) {
    var table = DICTIONARY[current];
    return table && table[key] !== undefined ? table[key] : fallback;
  }

  /** Sets text, re-splitting into word spans where the element asks for it. */
  function setText(el, text) {
    if (!el.hasAttribute('data-split-words')) {
      el.textContent = text;
      return;
    }
    var words = String(text).trim().split(/\s+/);
    el.textContent = '';
    words.forEach(function (word, i) {
      var span = document.createElement('span');
      span.className = 'word';
      span.style.setProperty('--i', String(i));
      span.textContent = word;
      el.appendChild(span);
      if (i < words.length - 1) el.appendChild(document.createTextNode(' '));
    });
  }

  function markButtons() {
    document.querySelectorAll('[data-lang]').forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(btn.getAttribute('data-lang') === current));
    });
  }

  function apply(lang) {
    current = SUPPORTED.indexOf(lang) >= 0 ? lang : 'en';
    document.documentElement.setAttribute('lang', current);

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      // Remember the English text the first time, so switching back restores it.
      if (el.__englishText === undefined) el.__englishText = el.textContent;
      var table = DICTIONARY[current];
      var key = el.getAttribute('data-i18n');
      setText(el, table && table[key] !== undefined ? table[key] : el.__englishText);
    });

    markButtons();
    document.dispatchEvent(new CustomEvent('languagechange', { detail: { lang: current } }));
  }

  function readSaved() {
    try { return window.localStorage.getItem(STORAGE_KEY); } catch (err) { return null; }
  }

  function saveChoice(lang) {
    try { window.localStorage.setItem(STORAGE_KEY, lang); } catch (err) { /* storage blocked: switching still works */ }
  }

  function setLanguage(lang) {
    if (SUPPORTED.indexOf(lang) < 0) return;
    saveChoice(lang);
    apply(lang);
  }

  /** Call once after the config has filled the page, so English is captured correctly. */
  function init() {
    document.querySelectorAll('[data-lang]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        setLanguage(btn.getAttribute('data-lang'));
      });
    });
    var saved = readSaved();
    apply(SUPPORTED.indexOf(saved) >= 0 ? saved : defaultLanguage());
  }

  ns.i18n = {
    init: init,
    t: t,
    setLanguage: setLanguage,
    current: function () { return current; }
  };
})(window.Invitation = window.Invitation || {});
