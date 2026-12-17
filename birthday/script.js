/* ==========================================================================
   Nandu's Royal Birthday Edition — Interactive Script
   ========================================================================== */

(() => {
  'use strict';

  const GIFTS_LIST = [
    {
      id: 'gift-1',
      emoji: '🌹',
      label: 'Infinite Rose Bouquet',
      hint: 'Tap to unwrap',
      title: 'A Hundred Velvet Roses',
      desc: 'Even a thousand roses could never match the warmth and grace you bring into my life, Nandu.',
      quote: '“ફૂલોથી પણ વધુ કોમળ છે તારી મુસ્કાન…”'
    },
    {
      id: 'gift-2',
      emoji: '👑',
      label: 'The Royal Crown',
      hint: 'Tap to unwrap',
      title: 'Forever My Queen',
      desc: 'Today and every day after, you deserve to be treated like absolute royalty.',
      quote: '“You don’t just wear the crown, Nandu—you are the light.”'
    },
    {
      id: 'gift-3',
      emoji: '💃',
      label: 'Garba Night Pass',
      hint: 'Tap to unwrap',
      title: 'Endless Dances Together',
      desc: 'Redeemable for infinite Navratri nights, matching outfits, and twirling under the fairy lights.',
      quote: '“સાથ તારો હોય તો દરેક સાંજ ઉત્સવ છે ✨”'
    },
    {
      id: 'gift-4',
      emoji: '🌠',
      label: 'Secret Wish Pass',
      hint: 'Tap to unwrap',
      title: 'One Special Wish',
      desc: 'Tell me any one wish today — big or small — and consider it already yours.',
      quote: '“तेरी हर ख्वाहिश बिना कहे ही पूरी हो जाए 💖”'
    },
    {
      id: 'gift-5',
      emoji: '🍫',
      label: 'Midnight Treat',
      hint: 'Tap to unwrap',
      title: 'Sweetest Cravings Box',
      desc: 'All your favorite chocolates, desserts, and late-night ice cream dates — on me!',
      quote: '“Life is sweeter with you in every frame.”'
    },
    {
      id: 'gift-6',
      emoji: '💎',
      label: 'A Lifetime Promise',
      hint: 'Tap to unwrap',
      title: 'Always By Your Side',
      desc: 'In every laugh, every quiet moment, and every dream ahead — I am always cheering for you.',
      quote: '“नंदू, तेरा होना ही किसी तोहफ़े से कम नहीं ✨”'
    }
  ];

  const GALLERY_ITEMS = [
    { src: 'photos/couple-1.jpg', tag: 'Together Always', caption: 'સાથ તારો હોય તો દરેક સાંજ ઉત્સવ છે ✨' },
    { src: 'photos/nandu-portrait.jpg', tag: 'Pure Grace', caption: 'चाँद भी शरमाए ऐसी तेरी अदा 🌸' },
    { src: 'photos/nandu-twirl.jpg', tag: 'Garba Glow', caption: 'Twirling like pure poetry in motion 💃' },
    { src: 'photos/nandu-lights.jpg', tag: 'Under Fairy Lights', caption: 'Brighter than every star above 🌟' },
    { src: 'photos/couple-2.jpg', tag: 'My Favorite View', caption: 'नज़रें मिलीं और वक़्त वहीं थम गया 💖' },
    { src: 'photos/nandu-heart.jpg', tag: 'Heart Stealer', caption: 'That wink & finger heart — priceless ♥' }
  ];

  const SHAYARI_BY_LANG = {
    gujarati: [
      {
        label: 'ગુજરાતી • Gujarati',
        text: `ચાંદની પણ શરમાઈ જાય એવું તારું નૂર છે,\nનંદુ તારા સ્મિતથી જ તો આ દુનિયામાં સુકૂન છે.\nજન્મદિવસની લાખ લાખ શુભેચ્છાઓ તને,\nતારી દરેક દુઆ કબૂલ થાય એ જ અમારો સુર છે.`,
        translit: `Chandni pan sharmaai jaay evu taaru noor chhe,\nNandu taara smit thi j to aa duniya ma sukoon chhe.`
      },
      {
        label: 'ગુજરાતી • Gujarati',
        text: `ફૂલોની જેમ હંમેશા મહેકતી રહે તારી જિંદગી,\nસિતારાઓની જેમ ચમકતી રહે તારી બંદગી.\nનંદુ, તું ખાસ છે અને હંમેશા ખાસ રહીશ,\nખુશીઓથી ભરેલી રહે તારી આ સફરની દરેક ઘડી.`,
        translit: `Phoolo ni jem hamesha mahekti rahe taari jindagi,\nNandu, tu khaas chhe ane hamesha khaas rahish.`
      },
      {
        label: 'ગુજરાતી • Gujarati',
        text: `શબ્દો ઓછા પડે તારી તારીફ લખવામાં,\nતું જ તો છે રોશની મારા દરેક સપનામાં.\nજન્મદિવસ મુબારક નંદુ,\nતારા ચહેરા પરનું આ હાસ્ય ક્યારેય ન ઓછું થાય જીવનમાં.`,
        translit: `Shabdo ochha pade taari taarif lakhva ma,\nJanmadivas mubarak Nandu.`
      }
    ],
    hindi: [
      {
        label: 'हिन्दी • Hindi',
        text: `चाँद ने भी आज आसमान से झाँक कर देखा होगा,\nजब नंदू ने मुस्कुरा कर अपना जन्मदिन मनाया होगा।\nदुआ है रब से कि हर खुशी तेरे कदम चूमे,\nतेरा हर आने वाला कल आज से भी ज़्यादा खूबसूरत होगा।`,
        translit: `Chaand ne bhi aaj aasmaan se jhaank kar dekha hoga,\nJab Nandu ne muskura kar apna janamdin manaya hoga.`
      },
      {
        label: 'हिन्दी • Hindi',
        text: `फूलों की खुशबू और तारों की चमक मिल जाए,\nनंदू तेरे चेहरे पर बस एक प्यारी सी मुस्कान खिल जाए।\nउम्र के हर मोड़ पर मिले तुझे बेपनाह खुशियाँ,\nतेरी हर ख्वाहिश बिना कहे ही पूरी हो जाए।`,
        translit: `Phoolon ki khushboo aur taaron ki chamak mil jaaye,\nNandu tere chehre par bas ek pyaari si muskaan khil jaaye.`
      },
      {
        label: 'हिन्दी • Hindi',
        text: `कुछ लोग ज़िंदगी में रोशनी बनकर आते हैं,\nबिना कुछ कहे ही हर ग़म भुला जाते हैं।\nनंदू, तेरा होना ही किसी तोहफ़े से कम नहीं,\nतेरे जन्मदिन पर आज दिल से यही दुआएं बरसाते हैं।`,
        translit: `Nandu, tera hona hi kisi tohfe se kam nahi,\nTere janamdin par aaj dil se yahi duaayein barsaate hain.`
      }
    ],
    english: [
      {
        label: 'English • Verse',
        text: `In a world full of fleeting moments,\nNandu, you are the timeless verse—\nthe quiet warmth in winter light,\nthe brightest star across the universe.`,
        translit: ''
      },
      {
        label: 'English • Verse',
        text: `May your year ahead bloom softer than rose petals at dawn,\nmay every wish you whisper find its way home,\nand may you always know how deeply you are cherished, Nandu.`,
        translit: ''
      },
      {
        label: 'English • Verse',
        text: `They say time simply passes by,\nyet here you are—turning every passing year\ninto a masterpiece of grace, laughter, and light.\nHappy Birthday, Nandu.`,
        translit: ''
      }
    ]
  };

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  let toastTimer = null;
  function showToast(msg) {
    const toast = $('#toast');
    toast.textContent = msg;
    toast.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.add('hidden'), 2600);
  }

  // Cursor glow & 3D tilt
  const cursorGlow = $('#cursorGlow');
  window.addEventListener('mousemove', (e) => {
    if (cursorGlow) {
      cursorGlow.style.left = `${e.clientX}px`;
      cursorGlow.style.top = `${e.clientY}px`;
    }
  });

  $$('.tilt-card').forEach((el) => {
    el.addEventListener('mousemove', (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = `perspective(800px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateY(-3px)`;
    });
    el.addEventListener('mouseleave', () => { el.style.transform = ''; });
  });

  // ------------------------------------------------------------------------
  // DREAMY CONCERT-HALL PIANO & HARP BIRTHDAY SONG (WITH WARM REVERB BUS)
  // ------------------------------------------------------------------------
  let audioCtx = null;
  let masterBus = null;
  let soundPlaying = false;
  let songTimer = null;

  function initAudioBus() {
    if (audioCtx) return true;
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return false;
    audioCtx = new AudioContext();

    // Warm lowpass + stereo-like echo feedback for dreamy music-box/piano feel
    const master = audioCtx.createGain();
    master.gain.value = 0.85;

    const filter = audioCtx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 2600;

    const delay = audioCtx.createDelay();
    delay.delayTime.value = 0.28;
    const feedback = audioCtx.createGain();
    feedback.gain.value = 0.26;
    const wet = audioCtx.createGain();
    wet.gain.value = 0.32;

    master.connect(filter);
    filter.connect(audioCtx.destination);
    filter.connect(delay);
    delay.connect(feedback);
    feedback.connect(delay);
    delay.connect(wet);
    wet.connect(audioCtx.destination);

    masterBus = master;
    return true;
  }

  const SONG_STEPS = [
    { m: 261.63, c: [174.61, 220.00, 349.23], d: 0.40 },
    { m: 261.63, c: null, d: 0.28 },
    { m: 293.66, c: [174.61, 220.00, 261.63], d: 0.56 },
    { m: 261.63, c: null, d: 0.56 },
    { m: 349.23, c: [174.61, 220.00, 261.63], d: 0.56 },
    { m: 329.63, c: [130.81, 196.00, 261.63], d: 1.08 },

    { m: 261.63, c: [130.81, 196.00], d: 0.40 },
    { m: 261.63, c: null, d: 0.28 },
    { m: 293.66, c: [130.81, 196.00, 233.08], d: 0.56 },
    { m: 261.63, c: null, d: 0.56 },
    { m: 392.00, c: [130.81, 196.00, 261.63], d: 0.56 },
    { m: 349.23, c: [174.61, 220.00, 261.63], d: 1.08 },

    { m: 261.63, c: [174.61, 220.00], d: 0.40 },
    { m: 261.63, c: null, d: 0.28 },
    { m: 523.25, c: [174.61, 261.63, 349.23], d: 0.56 },
    { m: 440.00, c: null, d: 0.56 },
    { m: 349.23, c: [116.54, 174.61, 233.08], d: 0.56 },
    { m: 329.63, c: null, d: 0.56 },
    { m: 293.66, c: [116.54, 174.61, 233.08], d: 0.98 },

    { m: 466.16, c: [116.54, 174.61, 233.08], d: 0.40 },
    { m: 466.16, c: null, d: 0.28 },
    { m: 440.00, c: [174.61, 220.00, 261.63], d: 0.56 },
    { m: 349.23, c: null, d: 0.56 },
    { m: 392.00, c: [130.81, 196.00, 261.63], d: 0.56 },
    { m: 349.23, c: [174.61, 220.00, 261.63, 349.23], d: 1.30 }
  ];

  function playPianoVoice(freq, dur, vol = 0.08, type = 'triangle') {
    if (!audioCtx || !masterBus) return;
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const osc2 = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    const g2 = audioCtx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(freq * 2, now);
    g2.gain.setValueAtTime(0.15, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(vol, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + dur + 0.45);

    osc.connect(gain);
    osc2.connect(g2);
    g2.connect(gain);
    gain.connect(masterBus);

    osc.start(now);
    osc2.start(now);
    osc.stop(now + dur + 0.5);
    osc2.stop(now + dur + 0.5);
  }

  function playSparkleChime() {
    if (!initAudioBus()) return;
    if (audioCtx.state === 'suspended') audioCtx.resume();
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
      setTimeout(() => playPianoVoice(f, 0.4, 0.045, 'sine'), i * 65);
    });
  }

  function updateSoundUI() {
    $('#soundIconOn').classList.toggle('hidden', !soundPlaying);
    $('#soundIconOff').classList.toggle('hidden', soundPlaying);
    $('#musicFloatingPill').classList.toggle('playing', soundPlaying);
    $('#musicPillText').textContent = soundPlaying ? 'Birthday Song Playing ♪' : 'Play Birthday Song ♪';
  }

  function startSong() {
    if (soundPlaying || !initAudioBus()) return;
    if (audioCtx.state === 'suspended') audioCtx.resume();

    soundPlaying = true;
    updateSoundUI();
    let idx = 0;

    function tick() {
      if (!soundPlaying) return;
      const step = SONG_STEPS[idx];
      playPianoVoice(step.m, step.d, 0.08, 'triangle');
      if (step.c) {
        step.c.forEach((cf, ci) => {
          setTimeout(() => playPianoVoice(cf, step.d + 0.35, 0.024, 'sine'), ci * 35);
        });
      }
      idx = (idx + 1) % SONG_STEPS.length;
      songTimer = setTimeout(tick, idx === 0 ? 1350 : step.d * 780);
    }
    tick();
  }

  function stopSong() {
    soundPlaying = false;
    clearTimeout(songTimer);
    updateSoundUI();
  }

  function toggleSong() {
    if (soundPlaying) stopSong();
    else startSong();
  }

  $('#soundToggleBtn').addEventListener('click', toggleSong);
  $('#musicFloatingPill').addEventListener('click', toggleSong);

  $('#openSurpriseBtn').addEventListener('click', () => {
    $('#openingCurtain').classList.add('curtain-open');
    launchFireworksShow(5);
    startSong();
    setTimeout(() => $('#openingCurtain').classList.add('hidden'), 1100);
  });

  // Theme Switcher
  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('nandu_theme_v4', theme);
  }
  applyTheme(localStorage.getItem('nandu_theme_v4') || 'midnight');
  $('#themeToggleBtn').addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'midnight' ? 'blush' : 'midnight';
    applyTheme(next);
    showToast(next === 'blush' ? 'Ivory Silk Theme ✨' : 'Midnight Velvet Theme 🌙');
  });

  // ------------------------------------------------------------------------
  // 3D RIBBON GIFT BOXES + 7TH SECRET GRAND FINALE
  // ------------------------------------------------------------------------
  const openedGifts = new Set();

  function renderGifts() {
    const grid = $('#giftsGrid');
    grid.innerHTML = GIFTS_LIST.map((g) => {
      const isOpened = openedGifts.has(g.id);
      return `
        <button class="gift-box-card ${isOpened ? 'opened' : ''}" data-gift-id="${g.id}">
          <span class="gift-ribbon-v"></span>
          <span class="gift-ribbon-h"></span>
          <span class="gift-icon">${isOpened ? g.emoji : '🎁'}</span>
          <h3 class="gift-label">${isOpened ? g.title : g.label}</h3>
          <p class="gift-hint">${isOpened ? 'Unwrapped ✨ (Tap again)' : g.hint}</p>
        </button>
      `;
    }).join('');

    $('#giftCounter').textContent = `${openedGifts.size} / ${GIFTS_LIST.length}`;

    if (openedGifts.size === GIFTS_LIST.length) {
      $('#secretFinaleCard').classList.remove('hidden');
    }

    $$('.gift-box-card').forEach((card) => {
      card.addEventListener('click', () => {
        const gift = GIFTS_LIST.find((x) => x.id === card.dataset.giftId);
        if (!gift) return;
        openedGifts.add(gift.id);
        renderGifts();
        openGiftModal(gift);
        launchFireworksShow(2);
        playSparkleChime();
      });
    });
  }

  function openGiftModal(gift) {
    $('#giftModalEmoji').textContent = gift.emoji;
    $('#giftModalTitle').textContent = gift.title;
    $('#giftModalDesc').textContent = gift.desc;
    $('#giftModalQuote').textContent = gift.quote;
    $('#giftModal').classList.remove('hidden');
  }

  function closeGiftModal() {
    $('#giftModal').classList.add('hidden');
    if (openedGifts.size === GIFTS_LIST.length) {
      launchFireworksShow(5);
      showToast('Grand Finale Unlocked! 👑🎆');
    }
  }

  $('#closeGiftModalBtn').addEventListener('click', closeGiftModal);
  $('#giftBackdrop').addEventListener('click', closeGiftModal);
  $('#giftModalOkBtn').addEventListener('click', closeGiftModal);
  $('#finaleFireworksBtn').addEventListener('click', () => launchFireworksShow(6));

  // ------------------------------------------------------------------------
  // SLEEK PHOTO DECK + AUTO-SLIDESHOW
  // ------------------------------------------------------------------------
  let deckIdx = 0;
  let slideshowTimer = null;

  function renderPhotoDeck() {
    const item = GALLERY_ITEMS[deckIdx];
    $('#deckMainImg').src = item.src;
    $('#deckTag').textContent = item.tag;
    $('#deckCaption').textContent = item.caption;

    const strip = $('#thumbStrip');
    strip.innerHTML = GALLERY_ITEMS.map((g, i) => `
      <div class="thumb-item ${i === deckIdx ? 'active' : ''}" data-idx="${i}">
        <img src="${g.src}" alt="${g.tag}" />
      </div>
    `).join('');

    $$('.thumb-item').forEach((t) => {
      t.addEventListener('click', () => {
        deckIdx = Number(t.dataset.idx);
        renderPhotoDeck();
      });
    });
  }

  $('#deckPrevBtn').addEventListener('click', () => {
    deckIdx = (deckIdx - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
    renderPhotoDeck();
  });
  $('#deckNextBtn').addEventListener('click', () => {
    deckIdx = (deckIdx + 1) % GALLERY_ITEMS.length;
    renderPhotoDeck();
  });

  $('#slideshowToggleBtn').addEventListener('click', () => {
    if (slideshowTimer) {
      clearInterval(slideshowTimer);
      slideshowTimer = null;
      $('#slideshowIcon').textContent = '▶';
      $('#slideshowText').textContent = 'Auto-Slideshow';
    } else {
      $('#slideshowIcon').textContent = '⏸';
      $('#slideshowText').textContent = 'Playing Slideshow';
      slideshowTimer = setInterval(() => {
        deckIdx = (deckIdx + 1) % GALLERY_ITEMS.length;
        renderPhotoDeck();
      }, 2800);
    }
  });

  $('#deckMainFrame').addEventListener('click', () => {
    const item = GALLERY_ITEMS[deckIdx];
    $('#lightboxImg').src = item.src;
    $('#lightboxCaptionText').textContent = item.caption;
    $('#lightboxModal').classList.remove('hidden');
  });

  $$('.satellite-card').forEach((sat) => {
    sat.addEventListener('click', () => {
      deckIdx = Number(sat.dataset.galleryIdx || 0);
      renderPhotoDeck();
      $('#gallery').scrollIntoView({ behavior: 'smooth' });
    });
  });

  $('#closeLightboxBtn').addEventListener('click', () => $('#lightboxModal').classList.add('hidden'));
  $('#lightboxBackdrop').addEventListener('click', () => $('#lightboxModal').classList.add('hidden'));

  // ------------------------------------------------------------------------
  // SHAYARI DECK
  // ------------------------------------------------------------------------
  let activeLang = 'gujarati';
  let shayariIdx = 0;

  function renderShayariDeck() {
    const list = SHAYARI_BY_LANG[activeLang];
    const item = list[shayariIdx % list.length];
    $('#shayariLangBadge').textContent = item.label;
    $('#shayariIndexBadge').textContent = `${(shayariIdx % list.length) + 1} / ${list.length}`;
    $('#spotlightText').textContent = item.text;
    $('#spotlightText').className = `spotlight-text lang-${activeLang}`;
    $('#spotlightTranslit').textContent = item.translit || '';
  }

  $$('.filter-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      $$('.filter-pill').forEach((p) => { p.classList.remove('active'); p.setAttribute('aria-selected', 'false'); });
      pill.classList.add('active');
      pill.setAttribute('aria-selected', 'true');
      activeLang = pill.dataset.lang;
      shayariIdx = 0;
      renderShayariDeck();
    });
  });

  $('#prevShayariBtn').addEventListener('click', () => {
    const len = SHAYARI_BY_LANG[activeLang].length;
    shayariIdx = (shayariIdx - 1 + len) % len;
    renderShayariDeck();
  });
  $('#nextShayariBtn').addEventListener('click', () => {
    const len = SHAYARI_BY_LANG[activeLang].length;
    shayariIdx = (shayariIdx + 1) % len;
    renderShayariDeck();
  });
  $('#copyShayariBtn').addEventListener('click', () => {
    const text = $('#spotlightText').textContent;
    navigator.clipboard?.writeText(text).then(() => showToast('Shayari copied 💖')).catch(() => {});
  });

  // ------------------------------------------------------------------------
  // CAKE & PERSONALIZE DRAWER
  // ------------------------------------------------------------------------
  const candles = $$('.candle');
  function checkCandles() {
    if (candles.every((c) => c.classList.contains('blown'))) {
      $('#wishRevealCard').classList.remove('hidden');
      $('#blowCandlesBtn').classList.add('hidden');
      $('#relightCandlesBtn').classList.remove('hidden');
      launchFireworksShow(6);
      playSparkleChime();
    }
  }
  candles.forEach((c) => c.addEventListener('click', () => { c.classList.add('blown'); checkCandles(); }));
  $('#blowCandlesBtn').addEventListener('click', () => {
    candles.forEach((c, i) => setTimeout(() => { c.classList.add('blown'); if (i === candles.length - 1) checkCandles(); }, i * 100));
  });
  $('#relightCandlesBtn').addEventListener('click', () => {
    candles.forEach((c) => c.classList.remove('blown'));
    $('#wishRevealCard').classList.add('hidden');
    $('#blowCandlesBtn').classList.remove('hidden');
    $('#relightCandlesBtn').classList.add('hidden');
  });

  const DEFAULT_CUSTOM = {
    senderName: 'Yours Always ✨',
    portraitCaption: 'The Queen of Hearts — Nandu',
    letterParagraphs: [
      'On the day the world became brighter because you were born, I wanted to surprise you with something you would never forget.',
      'From your radiant smile to every moment we share, you make life feel like a celebration. Happy Birthday, Nandu — may every wish in your heart come true today and always.'
    ].join('\n\n')
  };

  function applyCustom(data) {
    $('#senderNameDisplay').textContent = data.senderName;
    $('#portraitCaptionText').textContent = data.portraitCaption;
    $('#letterBody').innerHTML = data.letterParagraphs.split(/\n\s*\n/).filter(Boolean).map((p) => `<p>${p.replace(/</g, '&lt;')}</p>`).join('');
  }
  function loadCustom() {
    try { const raw = localStorage.getItem('nandu_custom_v4'); if (raw) return JSON.parse(raw); } catch (_) {}
    return { ...DEFAULT_CUSTOM };
  }
  applyCustom(loadCustom());

  $('#customizeToggleBtn').addEventListener('click', () => {
    const cur = loadCustom();
    $('#senderNameInput').value = cur.senderName;
    $('#portraitCaptionInput').value = cur.portraitCaption;
    $('#letterTextInput').value = cur.letterParagraphs;
    $('#customizeDrawer').classList.remove('hidden');
  });
  $('#closeDrawerBtn').addEventListener('click', () => $('#customizeDrawer').classList.add('hidden'));
  $('#saveCustomBtn').addEventListener('click', () => {
    const updated = {
      senderName: $('#senderNameInput').value.trim() || DEFAULT_CUSTOM.senderName,
      portraitCaption: $('#portraitCaptionInput').value.trim() || DEFAULT_CUSTOM.portraitCaption,
      letterParagraphs: $('#letterTextInput').value.trim() || DEFAULT_CUSTOM.letterParagraphs
    };
    localStorage.setItem('nandu_custom_v4', JSON.stringify(updated));
    applyCustom(updated);
    $('#customizeDrawer').classList.add('hidden');
    showToast('Saved 💖');
  });
  $('#resetCustomBtn').addEventListener('click', () => {
    localStorage.removeItem('nandu_custom_v4');
    applyCustom(DEFAULT_CUSTOM);
    $('#customizeDrawer').classList.add('hidden');
    showToast('Reset to defaults');
  });

  // ------------------------------------------------------------------------
  // AMBIENT STARS & FIREWORKS
  // ------------------------------------------------------------------------
  const ambientCanvas = $('#ambientCanvas');
  const aCtx = ambientCanvas.getContext('2d');
  const celebCanvas = $('#celebrationCanvas');
  const cCtx = celebCanvas.getContext('2d');
  let stars = [];
  let sparks = [];

  function resizeCanvases() {
    ambientCanvas.width = celebCanvas.width = window.innerWidth;
    ambientCanvas.height = celebCanvas.height = window.innerHeight;
    stars = Array.from({ length: 80 }, () => ({
      x: Math.random() * ambientCanvas.width,
      y: Math.random() * ambientCanvas.height,
      r: Math.random() * 1.7 + 0.4,
      vy: -(Math.random() * 0.25 + 0.08),
      alpha: Math.random() * 0.65 + 0.2,
      color: Math.random() > 0.38 ? '246, 217, 142' : '242, 155, 178'
    }));
  }

  function spawnFireworkBurst(cx, cy) {
    const palette = ['#f6d98e', '#f29bb2', '#fff7d6', '#ff8fb1', '#ffd166'];
    for (let i = 0; i < 78; i++) {
      const angle = (Math.PI * 2 * i) / 78 + (Math.random() - 0.5) * 0.2;
      const speed = Math.random() * 6 + 1.8;
      sparks.push({
        x: cx, y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: Math.random() * 3 + 1.5,
        color: palette[Math.floor(Math.random() * palette.length)],
        life: 1
      });
    }
  }

  function launchFireworksShow(waves = 3) {
    for (let w = 0; w < waves; w++) {
      setTimeout(() => {
        spawnFireworkBurst(celebCanvas.width * (0.24 + Math.random() * 0.52), celebCanvas.height * (0.18 + Math.random() * 0.42));
      }, w * 270);
    }
  }

  $('#heroCelebrationBtn').addEventListener('click', () => launchFireworksShow(5));

  function animateCanvases() {
    aCtx.clearRect(0, 0, ambientCanvas.width, ambientCanvas.height);
    for (const s of stars) {
      s.y += s.vy;
      if (s.y < -5) { s.y = ambientCanvas.height + 5; s.x = Math.random() * ambientCanvas.width; }
      aCtx.beginPath();
      aCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      aCtx.fillStyle = `rgba(${s.color}, ${s.alpha})`;
      aCtx.fill();
    }

    cCtx.clearRect(0, 0, celebCanvas.width, celebCanvas.height);
    if (sparks.length) {
      sparks = sparks.filter((p) => p.life > 0.02);
      for (const p of sparks) {
        p.x += p.vx; p.y += p.vy; p.vy += 0.08; p.vx *= 0.985; p.life -= 0.014;
        cCtx.save();
        cCtx.globalAlpha = Math.max(0, p.life);
        cCtx.beginPath();
        cCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        cCtx.fillStyle = p.color;
        cCtx.shadowBlur = 9;
        cCtx.shadowColor = p.color;
        cCtx.fill();
        cCtx.restore();
      }
    }
    requestAnimationFrame(animateCanvases);
  }

  window.addEventListener('resize', resizeCanvases);
  resizeCanvases();
  animateCanvases();

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
    });
  }, { threshold: 0.1 });
  $$('.reveal').forEach((el) => observer.observe(el));

  renderGifts();
  renderPhotoDeck();
  renderShayariDeck();
})();
