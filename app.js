/* ==========================================================================
   ZOVA OPTIMUS™ Operation Manual — Shared Multi-Page Interactive Logic
   ========================================================================== */

(() => {
  'use strict';

  // ── 1. Real Robot Photo Angle Switcher ────────────────────────────────────
  const robotPhoto = document.getElementById('robotShowcaseImg');

  document.querySelectorAll('.angle-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.angle-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      if (robotPhoto && btn.dataset.img) {
        robotPhoto.style.opacity = '0.3';
        setTimeout(() => {
          robotPhoto.src = btn.dataset.img;
          robotPhoto.style.opacity = '1';
        }, 140);
      }
    });
  });

  // ── 2. 22-Language Explorer (Used on settings.html / index.html) ───────────
  const LANGUAGES = [
    { code: 'en', name: 'English', native: 'English', locale: 'en-IN', greeting: 'Hello! I am Zova. How can I assist you today?' },
    { code: 'ml', name: 'Malayalam', native: 'മലയാളം', locale: 'ml-IN', greeting: 'നമസ്കാരം! ഞാൻ സോവ. നിങ്ങളെ എങ്ങനെ സഹായിക്കണം?' },
    { code: 'hi', name: 'Hindi', native: 'हिन्दी', locale: 'hi-IN', greeting: 'नमस्ते! मैं ज़ोवा हूँ। मैं आपकी क्या मदद कर सकता हूँ?' },
    { code: 'ar', name: 'Arabic', native: 'العربية', locale: 'ar-SA', greeting: 'مرحباً بك! أنا زوفا، كيف يمكنني مساعدتك اليوم؟' },
    { code: 'kn', name: 'Kannada', native: 'ಕನ್ನಡ', locale: 'kn-IN', greeting: 'ನಮಸ್ಕಾರ! ನಾನು ಜೋವಾ. ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಲಿ?' },
    { code: 'ta', name: 'Tamil', native: 'தமிழ்', locale: 'ta-IN', greeting: 'வணக்கம்! நான் சோவா. உங்களுக்கு எப்படி உதவலாம்?' },
    { code: 'te', name: 'Telugu', native: 'తెలుగు', locale: 'te-IN', greeting: 'నమస్కారం! నేను జోవా. మీకు ఎలా సహాయపడగలను?' },
    { code: 'mr', name: 'Marathi', native: 'मराठी', locale: 'mr-IN', greeting: 'नमस्कार! मी झोवा आहे. मी तुम्हाला कशी मदत करू शकेन?' },
    { code: 'bn', name: 'Bengali', native: 'বাংলা', locale: 'bn-IN', greeting: 'নমস্কার! আমি জোভা। আমি আপনাকে কীভাবে সাহায্য করতে পারি?' },
    { code: 'gu', name: 'Gujarati', native: 'ગુજરાતી', locale: 'gu-IN', greeting: 'નમસ્તે! હું ઝોવા છું. હું તમને કેવી રીતે મદદ કરી શકું?' },
    { code: 'pa', name: 'Punjabi', native: 'ਪੰਜਾਬੀ', locale: 'pa-IN', greeting: 'ਸਤ ਸ੍ਰੀ ਅਕਾਲ! ਮੈਂ ਜ਼ੋਵਾ ਹਾਂ। ਮੈਂ ਤੁਹਾਡੀ ਕਿਵੇਂ ਮਦਦ ਕਰ ਸਕਦਾ ਹਾਂ?' },
    { code: 'od', name: 'Odia', native: 'ଓଡ଼ିଆ', locale: 'or-IN', greeting: 'ନମସ୍କାର! ମୁଁ ଜୋଭା। ମୁଁ ଆପଣଙ୍କୁ କିପରି ସାହାଯ୍ୟ କରିପାରିବି?' },
    { code: 'ur', name: 'Urdu', native: 'اردو', locale: 'ur-PK', greeting: 'السلام علیکم! میں زووا ہوں۔ میں آپ کی کیا مدد کر سکتا ہوں؟' },
    { code: 'es', name: 'Spanish', native: 'Español', locale: 'es-ES', greeting: '¡Hola! Soy Zova. ¿En qué puedo ayudarte hoy?' },
    { code: 'fr', name: 'French', native: 'Français', locale: 'fr-FR', greeting: 'Bonjour ! Je suis Zova. Comment puis-je vous aider ?' },
    { code: 'de', name: 'German', native: 'Deutsch', locale: 'de-DE', greeting: 'Hallo! Ich bin Zova. Wie kann ich dir heute helfen?' },
    { code: 'ja', name: 'Japanese', native: '日本語', locale: 'ja-JP', greeting: 'こんにちは。私はゾヴァです。今日はどのようなご用件でしょうか？' },
    { code: 'ko', name: 'Korean', native: '한국어', locale: 'ko-KR', greeting: '안녕하세요. 저는 조바입니다. 오늘 무엇을 도와드릴까요?' },
    { code: 'zh', name: 'Chinese', native: '中文', locale: 'zh-CN', greeting: '你好！我是Zova。今天我能帮你什么？' },
    { code: 'ru', name: 'Russian', native: 'Русский', locale: 'ru-RU', greeting: 'Привет! Я Зова. Чем я могу вам помочь сегодня?' },
    { code: 'pt', name: 'Portuguese', native: 'Português', locale: 'pt-BR', greeting: 'Olá! Eu sou Zova. Como posso ajudar você hoje?' },
    { code: 'it', name: 'Italian', native: 'Italiano', locale: 'it-IT', greeting: 'Ciao! Sono Zova. Come posso aiutarti oggi?' }
  ];

  const langGrid = document.getElementById('langGrid');
  const langSample = document.getElementById('langGreetingSample');
  const langMeta = document.getElementById('langTechMeta');

  if (langGrid) {
    langGrid.innerHTML = LANGUAGES.map((l, idx) => `
      <button type="button" class="lang-chip ${idx === 0 ? 'active' : ''}" data-lang="${l.code}">
        <div class="native">${l.native}</div>
        <div class="meta"><span>${l.name}</span><span>${l.locale}</span></div>
      </button>
    `).join('');

    langGrid.addEventListener('click', (e) => {
      const chip = e.target.closest('.lang-chip');
      if (!chip) return;
      const item = LANGUAGES.find((x) => x.code === chip.dataset.lang);
      if (!item) return;
      langGrid.querySelectorAll('.lang-chip').forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
      if (langSample) langSample.textContent = item.greeting;
      if (langMeta) langMeta.textContent = `Code: ${item.code}  |  Locale: ${item.locale}  |  Wake: "Hey Zova"`;
    });
  }

  // ── 3. Troubleshooting Filters & FAQ Accordion ──────────────────────────────
  document.querySelectorAll('#troubleFilters .filter-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.cat;
      document.querySelectorAll('#troubleFilters .filter-pill').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      document.querySelectorAll('#troubleGrid .trouble-card').forEach((card) => {
        card.classList.toggle('hidden', cat !== 'all' && card.dataset.cat !== cat);
      });
    });
  });

  document.querySelectorAll('#faqFilters .filter-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.faqcat;
      document.querySelectorAll('#faqFilters .filter-pill').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      document.querySelectorAll('#faqList .faq-item').forEach((item) => {
        item.classList.toggle('hidden', cat !== 'all' && item.dataset.faqcat !== cat);
      });
    });
  });

  document.querySelectorAll('.faq-btn').forEach((qBtn) => {
    qBtn.addEventListener('click', () => {
      const item = qBtn.closest('.faq-item');
      const body = item.querySelector('.faq-body');
      const isOpen = item.classList.contains('open');
      item.classList.toggle('open', !isOpen);
      body.style.maxHeight = !isOpen ? `${body.scrollHeight + 24}px` : '0px';
    });
  });

  // ── 4. Screenshot Lightbox Modal ────────────────────────────────────────────
  const galleryImgs = Array.from(document.querySelectorAll('.shot-card img'));
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightboxImg');
  const lbCap = document.getElementById('lightboxCaption');
  let lbIndex = 0;

  function openLightbox(idx) {
    if (!galleryImgs.length || !lightbox) return;
    lbIndex = (idx + galleryImgs.length) % galleryImgs.length;
    const target = galleryImgs[lbIndex];
    lbImg.src = target.src;
    lbCap.textContent = target.dataset.caption || target.alt || 'Tablet Capture';
    lightbox.classList.add('open');
  }

  function closeLightbox() {
    lightbox?.classList.remove('open');
  }

  galleryImgs.forEach((img, i) => img.addEventListener('click', () => openLightbox(i)));
  document.getElementById('lightboxClose')?.addEventListener('click', closeLightbox);
  document.getElementById('lbPrev')?.addEventListener('click', () => openLightbox(lbIndex - 1));
  document.getElementById('lbNext')?.addEventListener('click', () => openLightbox(lbIndex + 1));
  lightbox?.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  // ── 5. Cross-Page Instant Search Index (Ctrl+K) ─────────────────────────────
  const SITE_INDEX = [
    { title: '3-Minute Power-Up & Quick Start', desc: 'Power on chest tablet manually first, switch rear chassis power ON, verify green Board 1 & 2 dots.', url: 'index.html#quickstart', page: 'Overview' },
    { title: 'ZOVA 9 DOF Hardware Architecture', desc: '3 DOF left arm + 3 DOF right arm + 1 DOF head yaw + 2 locomotion drive motors = 9 DOF total.', url: 'hardware.html#anatomy', page: 'Hardware' },
    { title: 'Master Dashboard Layout', desc: 'Header telemetry bar, dynamic language tabs, 6 workspace tiles, and bottom safety bar.', url: 'index.html#dashboard', page: 'Overview' },
    { title: 'Smart Receptionist (Concierge Mode)', desc: 'Auto face greeting, 5s anti-repeat cooldown, Visitor Logbook, Talking Arm toggle.', url: 'workspaces.html#receptionist', page: 'Workspaces' },
    { title: 'AI Teacher & LMS Classroom', desc: 'Import PDF textbooks, prepare lessons in any enabled language, Roll Call, student Q&A.', url: 'workspaces.html#teacher', page: 'Workspaces' },
    { title: 'AI Companion (Voice & Text Chat)', desc: 'Wake word Hey Zova, mic sensitivity slider for quiet room vs expo hall, vertical volume slider.', url: 'workspaces.html#companion', page: 'Workspaces' },
    { title: 'Event Helper & Stage Host', desc: 'VIP Dignitaries welcome, Event Timeline, Stage Dance, 5-second vision compliments.', url: 'workspaces.html#event', page: 'Workspaces' },
    { title: 'Multimodal Vision AI', desc: 'In-Hand Object ID, How Do I Look, Describe Scene, Read Text & Signs OCR, face tracking.', url: 'workspaces.html#vision', page: 'Workspaces' },
    { title: 'Remote Controller & Motion Studio', desc: 'Free Teach, record custom choreography frames, loop dances, attach MP3 songs.', url: 'workspaces.html#controller', page: 'Workspaces' },
    { title: 'Gemini API Key Setup & Verification Guide', desc: 'Create key in Google AI Studio, paste in Settings, tap TEST & SAVE KEY, verify green status badge.', url: 'settings.html#api-setup', page: 'Settings' },
    { title: 'Quick Safety Bar & Standby Screensaver', desc: 'Tools, Free Teach, Center All (2048), Emergency Stop, and custom screensaver loop.', url: 'settings.html#safety-bar', page: 'Settings' },
    { title: 'Hardware Service Mode & Diagnostics (Tools)', desc: 'Live ST3215 S1-S7 tick readout, 8 Eye Matrix testers, wheel motor pulse tests.', url: 'settings.html#tools-hud', page: 'Settings' },
    { title: '22 Active Languages Selector', desc: 'Enable/disable English, Malayalam, Hindi, Arabic, Kannada, Tamil, Telugu, and 15 more.', url: 'settings.html#languages', page: 'Settings' },
    { title: 'Engineer Mode Unlock & Kiosk PIN (1234)', desc: 'Tap Settings header 5x or Unlock with PIN 1234. Offline Qwen/Sarvam GGUF, API manager, Exit to Android.', url: 'settings.html#engineer-mode', page: 'Settings' },
    { title: 'Browser Remote Control Console (Port 8080 / 8443)', desc: 'Control ZOVA wirelessly from phone or laptop browser over Wi-Fi.', url: 'settings.html#remote-console', page: 'Settings' },
    { title: '7-Axis ST3215 Servo Limits & Angles', desc: 'Joint IDs 1-7 neutral center ticks (2048), mechanical min/max ranges, 1 Mbaud bus.', url: 'hardware.html#servo-table', page: 'Hardware' },
    { title: 'LiFePO4 Battery Charging & Lifting Safety', desc: '12.8V 30Ah battery, 3-4h charge for 6-8h runtime, never lift by arms or head.', url: 'hardware.html#battery-safety', page: 'Hardware' },
    { title: 'Fix Red Dot on Board 1 or Board 2', desc: 'Reseat USB-C OTG cable, verify main power switch, tap Retry USB in Command Hub.', url: 'support.html#troubleshooting', page: 'Troubleshoot' },
    { title: 'Fix No Speaker Sound or Expo Mic Pickup', desc: 'Check Bluetooth speaker pairing, volume slider, Expo mic slider, or Gemini Cloud STT.', url: 'support.html#troubleshooting', page: 'Troubleshoot' },
    { title: 'Fix Kannada / Indic Language Refusal or Silent TTS', desc: 'Enable language in Settings, select Cloud Gemini/Sarvam AI, check TTS voice pack.', url: 'support.html#troubleshooting', page: 'Troubleshoot' },
    { title: 'Frequently Asked Questions (FAQ)', desc: 'Battery life, custom PDFs, PIN 1234, offline GGUF AI, handshake hold timer, OTA updates.', url: 'support.html#faq', page: 'FAQ' }
  ];

  const searchModal = document.getElementById('searchModal');
  const searchInput = document.getElementById('searchInput');
  const searchResults = document.getElementById('searchResults');

  function renderSearch(query) {
    if (!searchResults) return;
    const q = query.trim().toLowerCase();
    const hits = q
      ? SITE_INDEX.filter((item) => item.title.toLowerCase().includes(q) || item.desc.toLowerCase().includes(q) || item.page.toLowerCase().includes(q))
      : SITE_INDEX.slice(0, 8);

    if (!hits.length) {
      searchResults.innerHTML = `<div style="padding:20px;text-align:center;color:var(--text-muted);font-size:0.9rem;">No results found for "${query}"</div>`;
      return;
    }

    searchResults.innerHTML = hits.map((h) => `
      <a href="${h.url}" class="search-result-item">
        <div>
          <strong>${h.title}</strong>
          <small>${h.desc}</small>
        </div>
        <span class="search-page-pill">${h.page}</span>
      </a>
    `).join('');

    searchResults.querySelectorAll('.search-result-item').forEach((el) => {
      el.addEventListener('click', closeSearch);
    });
  }

  function openSearch() {
    searchModal?.classList.add('open');
    renderSearch('');
    setTimeout(() => searchInput?.focus(), 40);
  }

  function closeSearch() {
    searchModal?.classList.remove('open');
  }

  document.getElementById('openSearchBtn')?.addEventListener('click', openSearch);
  document.getElementById('closeSearchBtn')?.addEventListener('click', closeSearch);
  searchModal?.addEventListener('click', (e) => {
    if (e.target === searchModal) closeSearch();
  });
  searchInput?.addEventListener('input', (e) => renderSearch(e.target.value));

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      openSearch();
    } else if (e.key === 'Escape') {
      closeSearch();
      closeLightbox();
    } else if (lightbox?.classList.contains('open')) {
      if (e.key === 'ArrowLeft') openLightbox(lbIndex - 1);
      if (e.key === 'ArrowRight') openLightbox(lbIndex + 1);
    }
  });

  // ── 6. Mobile Nav Drawer, Scroll Progress & TOC Highlighting ────────────────
  const mobileBtn = document.getElementById('mobileMenuBtn');
  const mainNav = document.getElementById('mainNav');
  mobileBtn?.addEventListener('click', () => mainNav?.classList.toggle('open'));

  const progressBar = document.getElementById('scroll-progress');
  const tocLinks = Array.from(document.querySelectorAll('.side-toc .toc-link[href^="#"]'));
  const observedSections = tocLinks
    .map((l) => document.querySelector(l.getAttribute('href')))
    .filter(Boolean);

  window.addEventListener('scroll', () => {
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docH > 0 ? (window.scrollY / docH) * 100 : 0;
    if (progressBar) progressBar.style.width = `${Math.min(100, pct)}%`;

    if (observedSections.length) {
      let currentId = observedSections[0].id;
      for (const sec of observedSections) {
        if (sec.getBoundingClientRect().top <= 140) currentId = sec.id;
      }
      tocLinks.forEach((l) => l.classList.toggle('active', l.getAttribute('href') === `#${currentId}`));
    }
  }, { passive: true });
})();
