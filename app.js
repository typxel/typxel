(function () {
  "use strict";

  const FALLBACK_PRESETS = [{"id":"01-slide-text","originalName":"01  Slide text.ffx","displayName":"01 Slide text","categories":["FX"],"thumbPath":"previews/thumbs/01  Slide text.png","videoPath":"previews/videos/01  Slide text.webm"},{"id":"02-text-by-text","originalName":"02 Text by Text.ffx","displayName":"02 Text by Text","categories":["General"],"thumbPath":"previews/thumbs/02 Text by Text.png","videoPath":"previews/videos/02 Text by Text.webm"},{"id":"03-slide-down-by-word","originalName":"03 Slide down by word.ffx","displayName":"03 Slide down by word","categories":["FX","Slide"],"thumbPath":"previews/thumbs/03 Slide down by word.png","videoPath":"previews/videos/03 Slide down by word.webm"},{"id":"04-bounce-text","originalName":"04 Bounce text.ffx","displayName":"04 Bounce text","categories":["Slide"],"thumbPath":"previews/thumbs/04 Bounce text.png","videoPath":"previews/videos/04 Bounce text.webm"},{"id":"05-flicker-text","originalName":"05 Flicker text.ffx","displayName":"05 Flicker text","categories":["Fade"],"thumbPath":"previews/thumbs/05 Flicker text.png","videoPath":"previews/videos/05 Flicker text.webm"},{"id":"06-down-fathy","originalName":"06  Down_fathy.ffx","displayName":"06 Down_fathy","categories":["FX","Tracking / Blur"],"thumbPath":"previews/thumbs/06  Down_fathy.png","videoPath":"previews/videos/06  Down_fathy.webm"},{"id":"07-left-fathy","originalName":"07 Left_fathy.ffx","displayName":"07 Left_fathy","categories":["FX","Tracking / Blur"],"thumbPath":"previews/thumbs/07 Left_fathy.png","videoPath":"previews/videos/07 Left_fathy.webm"},{"id":"08-rotate-blur","originalName":"08 Rotate Blur.ffx","displayName":"08 Rotate Blur","categories":["FX","Tracking / Blur","Slide","3D / Rotate","Fade"],"thumbPath":"previews/thumbs/08 Rotate Blur.png","videoPath":"previews/videos/08 Rotate Blur.webm"},{"id":"09-blur-and-fade-in","originalName":"09 Blur and Fade In.ffx","displayName":"09 Blur and Fade In","categories":["FX","Tracking / Blur","Slide","3D / Rotate","Fade"],"thumbPath":"previews/thumbs/09 Blur and Fade In.png","videoPath":"previews/videos/09 Blur and Fade In.webm"},{"id":"10-blur-in-by-word","originalName":"10 Blur In By Word.ffx","displayName":"10 Blur In By Word","categories":["Slide"],"thumbPath":"previews/thumbs/10 Blur In By Word.png","videoPath":"previews/videos/10 Blur In By Word.webm"}];

  const FALLBACK_CHANGELOG = [
    {
      version: "1.0.0",
      date: "2026-12-16",
      title_en: "Official Public Launch",
      title_ar: "الإصدار الرسمي الأول",
      items_en: [
        "Curated library of 145+ categorized text animation presets (Slide, Bounce, Blur, 3D, Tracking, Fade).",
        "Instant zero-lag hover video previews with minimal memory footprint.",
        "One-click preset application with automatic Source Text preservation.",
        "Built-in In-App OTA update system for future preset drops."
      ],
      items_ar: [
        "مكتبة تضم أكثر من 145 حركة نصوص احترافية مصنفة بدقة (Slide, Bounce, Blur, 3D, Tracking, Fade).",
        "معاينة فورية بالفيديو عند تمرير الماوس بدون أي بطء أو استهلاك للرامات.",
        "تطبيق الحركات بنقرة واحدة مع حماية النص الأصلي تلقائياً.",
        "نظام تحديثات تلقائية داخل الإضافة (OTA) لإضافة حركات جديدة باستمرار."
      ]
    }
  ];

  const LANG_STORAGE_KEY = "typxel_site_lang";
  const GALLERY_INITIAL_LIMIT = 8;
  let currentLang = "en";
  let currentVersion = "1.0.0";
  let allPresets = FALLBACK_PRESETS.slice();
  let changelogData = FALLBACK_CHANGELOG.slice();
  let galleryCategory = "All";
  let gallerySearch = "";
  let galleryExpanded = false;

  const TRANSLATIONS = {
    en: {
      page_title: "Typxel — Text Animation Preset Browser for After Effects",
      toggle_btn: "عربي",
      nav_gallery: "Presets",
      nav_features: "Features",
      nav_install: "Install",
      nav_updates: "Updates",
      nav_faq: "FAQ",
      nav_download: "Download",
      hero_eyebrow: "Adobe After Effects CEP Extension",
      latest_update_label: "Latest Update",
      hero_title: 'Browse &amp; apply text presets in <span class="accent-text">zero lag</span>.',
      hero_sub:
        "A curated library of 145+ ready-to-use text animation presets right inside After Effects — preview animations instantly and apply them in one click to speed up your workflow with zero lag.",
      stat1_label: "Ready Text Presets",
      stat2_label: "Smart Motion Categories",
      stat3_label: "Zero-Lag Instant Apply",
      stat4_label: "Free + Auto OTA Updates",
      updates_title: "Latest Updates",
      updates_sub: "Release history and new preset drops for Typxel.",
      badge_latest: "LATEST",
      hero_download: (v) => `Download Typxel v${v} (.zxp)`,
      hero_guide_btn: "Installation Guide",
      hero_meta: "Windows & macOS • After Effects CC 2019+ • Single-click ZXP install",
      mockup_autocreate: "Auto-create Text",
      playground_placeholder: "Type your text...",
      pill_all: "All",
      pill_slide: "Slide",
      pill_fx: "FX",
      pill_fade: "Fade",
      pill_blur: "Tracking / Blur",
      mockup_caption: "Hover any card to play its real .webm animation preview",
      gallery_title: "Live Presets Library",
      gallery_sub: "Browse every preset included in Typxel—hover any card to preview the animation.",
      gallery_search_placeholder: "Search presets...",
      show_all: (n) => `Show All (${n})`,
      show_less: "Show Less",
      features_title: "Built for motion designers",
      features_sub: "Designed to stay out of your way and keep After Effects fast.",
      feat1_title: "Instant Hover Previews",
      feat1_desc:
        "Lazy-loaded thumbnails keep memory near zero. Lightweight <code>.webm</code> previews mount and play only when you hover a card.",
      feat2_title: "Smart Auto-Tagging",
      feat2_desc:
        "Presets are automatically categorized by inspecting Text Animators, Transform keyframes, 3D flags, and Effects—plus custom user tags.",
      feat3_title: "Safe Text Preservation",
      feat3_desc:
        "Snapshots and restores your layer's <code>Source Text</code> automatically so no <code>.ffx</code> preset ever overwrites your copy.",
      feat4_title: "One-Click In-App OTA Updates",
      feat4_desc:
        "New preset drops and improvements download and install directly inside the panel—no uninstalling or re-running ZXPInstaller.",
      install_title: "Install in 30 seconds",
      install_sub: "No registry edits, no terminal commands, no manual setup.",
      step1_title: "Download .zxp",
      step1_desc: (v) => `Click the download button above to grab <code>Typxel-v${v}.zxp</code>.`,
      step2_title: "Drag into ZXPInstaller",
      step2_desc:
        "Open <strong>ZXPInstaller</strong> (or Anastasiy's Extension Manager) and drop the <code>.zxp</code> file onto the window.",
      step3_title: "Open in After Effects",
      step3_desc:
        "Restart After Effects and launch <strong>Window &gt; Extensions &gt; Typxel</strong>.",
      faq_title: "Frequently Asked Questions",
      faq_sub: "Everything you need to know about Typxel.",
      faq1_q: "Which After Effects versions & operating systems are supported?",
      faq1_a: "Typxel supports Adobe After Effects CC 2019 through 2026+ on both Windows and macOS.",
      faq2_q: "How does one-click installation with ZXPInstaller work?",
      faq2_a: "Just download the signed .zxp file and drag it onto ZXPInstaller. No registry edits, terminal commands, or manual folder copying are needed.",
      faq3_q: "How do automatic In-App OTA updates work?",
      faq3_a: 'Whenever new presets or improvements are released, Typxel shows an emerald banner inside the panel. Click "Install Update" and it downloads and extracts the new presets automatically without reinstalling the extension.',
      faq4_q: "Will applying a preset overwrite my existing text?",
      faq4_a: "Never. Typxel snapshots your layer's Source Text before applying any .ffx file and restores your exact words immediately afterward while keeping all animators and effects intact.",
      creator_badge: "Creator Spotlight",
      creator_desc: "Built by Hady.Project to give After Effects motion designers an ultra-fast, distraction-free preset workflow.",
      creator_follow: "Follow on Instagram",
      copy_link_btn: "Copy Website Link",
      copied_toast: "Website link copied!",
      footer_brand: "Typxel • Text Animation Preset Browser",
      footer_created_by: "Created by"
    },
    ar: {
      page_title: "Typxel — متصفح تأثيرات النصوص لبرنامج After Effects",
      toggle_btn: "EN",
      nav_gallery: "التأثيرات",
      nav_features: "المميزات",
      nav_install: "التثبيت",
      nav_updates: "التحديثات",
      nav_faq: "الأسئلة",
      nav_download: "تحميل",
      hero_eyebrow: "إضافة CEP لبرنامج Adobe After Effects",
      latest_update_label: "آخر تحديث",
      hero_title: 'تصفح وطبّق حركات النصوص <span class="accent-text">بلا أي بطء</span>.',
      hero_sub:
        "مكتبة متكاملة تضم أكثر من 145 حركة نصوص جاهزة داخل After Effects — عاين أي حركة فوراً، وطبّقها بنقرة واحدة لتسريع شغلك وإخراج أنيميشن احترافي في ثوانٍ بدون أي بطء.",
      stat1_label: "حركة نصوص جاهزة",
      stat2_label: "تصنيفات ذكية للحركات",
      stat3_label: "تطبيق فوري بدون بطء",
      stat4_label: "مجاني مع تحديثات تلقائية",
      updates_title: "آخر التحديثات",
      updates_sub: "سجل الإصدارات وإضافات الحركات الجديدة في Typxel.",
      badge_latest: "الأحدث",
      hero_download: (v) => `تحميل Typxel v${v} (.zxp)`,
      hero_guide_btn: "دليل التثبيت",
      hero_meta: "Windows و macOS • يدعم After Effects CC 2019+ • تثبيت بنقرة واحدة عبر ZXP",
      mockup_autocreate: "إنشاء نص تلقائياً",
      playground_placeholder: "اكتب نصك للتجربة...",
      pill_all: "الكل",
      pill_slide: "تحريك",
      pill_fx: "مؤثرات",
      pill_fade: "تلاشي",
      pill_blur: "تباعد / تمويه",
      mockup_caption: "مرّر الماوس فوق أي بطاقة لتشغيل المعاينة الحقيقية بصيغة .webm",
      gallery_title: "مكتبة التأثيرات المباشرة",
      gallery_sub: "استعرض جميع التأثيرات المتوفرة في Typxel — مرّر فوق أي بطاقة لمشاهدة الحركة.",
      gallery_search_placeholder: "ابحث عن تأثير...",
      show_all: (n) => `عرض الكل (${n})`,
      show_less: "عرض أقل",
      features_title: "صُمّم لمصممي الموشن جرافيك",
      features_sub: "واجهة خفيفة تحافظ على سرعة After Effects وتختصر وقتك.",
      feat1_title: "معاينة فورية عند التمرير",
      feat1_desc:
        "تحميل كسول للصور المصغرة لتقليل استهلاك الذاكرة. مقاطع <code>.webm</code> الخفيفة تعمل فقط عند تمرير الماوس فوق البطاقة.",
      feat2_title: "تصنيف ذكي تلقائي",
      feat2_desc:
        "يتم فرز التأثيرات تلقائياً عبر فحص محركات النصوص، مفاتيح الحركة، خصائص 3D، والمؤثرات — مع إمكانية إضافة وسومك الخاصة.",
      feat3_title: "حماية كاملة للنص الأصلي",
      feat3_desc:
        "تحفظ الإضافة نص <code>Source Text</code> الخاص بطبقتك ويعيده تلقائياً حتى لا يقوم أي ملف <code>.ffx</code> باستبدال كتابتك.",
      feat4_title: "تحديثات OTA بنقرة واحدة",
      feat4_desc:
        "تصل التأثيرات والتحسينات الجديدة وتُثبّت مباشرة من داخل الإضافة — دون الحاجة لحذفها أو إعادة استخدام ZXPInstaller.",
      install_title: "تثبيت خلال 30 ثانية",
      install_sub: "بدون تعديل الريجستري، بدون أوامر، وبدون أي إعدادات معقدة.",
      step1_title: "حمّل ملف .zxp",
      step1_desc: (v) => `اضغط على زر التحميل بالأعلى للحصول على ملف <code>Typxel-v${v}.zxp</code>.`,
      step2_title: "اسحبه إلى ZXPInstaller",
      step2_desc:
        "افتح برنامج <strong>ZXPInstaller</strong> (أو Anastasiy's Extension Manager) وأسقط ملف <code>.zxp</code> بداخله.",
      step3_title: "افتحه في After Effects",
      step3_desc:
        "أعد تشغيل After Effects وافتح الإضافة من <strong>Window &gt; Extensions &gt; Typxel</strong>.",
      faq_title: "الأسئلة الشائعة",
      faq_sub: "كل ما تحتاج معرفته حول إضافة Typxel.",
      faq1_q: "ما هي إصدارات After Effects وأنظمة التشغيل المدعومة؟",
      faq1_a: "يدعم Typxel برنامج Adobe After Effects من إصدار CC 2019 حتى 2026+ على نظامي Windows و macOS.",
      faq2_q: "كيف يعمل التثبيت بنقرة واحدة عبر ZXPInstaller؟",
      faq2_a: "فقط حمّل ملف .zxp الموقّع واسحبه داخل برنامج ZXPInstaller. لا حاجة لتعديل الريجستري أو نسخ الملفات يدوياً.",
      faq3_q: "كيف تعمل التحديثات التلقائية داخل الإضافة (OTA)؟",
      faq3_a: 'عند توفر تأثيرات أو تحسينات جديدة، يظهر شريط تنبيه داخل الإضافة. اضغط على "Install Update" ليتم التحميل والتحديث فوراً دون إعادة التثبيت.',
      faq4_q: "هل سيؤدي تطبيق التأثير إلى استبدال النص الموجود؟",
      faq4_a: "أبداً. يحفظ Typxel نص Source Text الخاص بطبقتك قبل تطبيق أي ملف .ffx ويعيد نصك الأصلي فوراً مع الحفاظ على كامل الحركة والمؤثرات.",
      creator_badge: "المطوّر",
      creator_desc: "تم تطويره بواسطة Hady.Project لتقديم أسرع وأبسط تجربة لإدارة حركات النصوص في After Effects.",
      creator_follow: "تابع على Instagram",
      copy_link_btn: "نسخ رابط الموقع",
      copied_toast: "تم نسخ رابط الموقع!",
      footer_brand: "Typxel • متصفح تأثيرات النصوص",
      footer_created_by: "تطوير"
    }
  };

  const showcaseGrid = document.getElementById("showcaseGrid");
  const showcasePills = document.getElementById("showcasePills");
  const langToggleBtn = document.getElementById("langToggleBtn");
  const playgroundInput = document.getElementById("playgroundInput");
  const playgroundStage = document.getElementById("playgroundStage");
  const galleryGrid = document.getElementById("galleryGrid");
  const galleryPills = document.getElementById("galleryPills");
  const gallerySearchInput = document.getElementById("presetSearchInput");
  const galleryMoreWrap = document.getElementById("galleryMoreWrap");
  const galleryMoreBtn = document.getElementById("galleryMoreBtn");
  const changelogList = document.getElementById("changelogList");
  const copySiteLinkBtn = document.getElementById("copySiteLinkBtn");
  const siteToast = document.getElementById("siteToast");

  function naturalCompare(a, b) {
    return String(a).localeCompare(String(b), undefined, { numeric: true, sensitivity: "base" });
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function showToast(msg) {
    if (!siteToast) return;
    siteToast.textContent = msg;
    siteToast.classList.remove("hidden");
    setTimeout(() => siteToast.classList.add("hidden"), 2200);
  }

  function attachHoverVideo(card, mediaEl, videoRelPath) {
    if (!videoRelPath) return;
    const webVideoPath = videoRelPath.replace(/^previews\//, "./previews/");

    card.addEventListener("mouseenter", () => {
      if (mediaEl.querySelector(".hover-video")) return;
      const video = document.createElement("video");
      video.className = "hover-video";
      video.muted = true;
      video.loop = true;
      video.playsInline = true;
      video.autoplay = true;
      video.preload = "auto";
      video.src = webVideoPath;
      video.addEventListener("error", () => video.remove());
      mediaEl.appendChild(video);
      const p = video.play();
      if (p && typeof p.catch === "function") p.catch(() => {});
    });

    card.addEventListener("mouseleave", () => {
      const video = mediaEl.querySelector(".hover-video");
      if (!video) return;
      try {
        video.pause();
        video.removeAttribute("src");
        video.load();
      } catch (_) {}
      video.remove();
    });
  }

  function setPlaygroundAnimForCategory(cat) {
    if (!playgroundStage) return;
    playgroundStage.className = "playground-stage";
    if (cat === "FX") playgroundStage.classList.add("anim-fx");
    else if (cat === "Fade") playgroundStage.classList.add("anim-fade");
    else if (cat === "Tracking / Blur") playgroundStage.classList.add("anim-blur");
    else playgroundStage.classList.add("anim-slide");
  }

  function renderShowcase(category) {
    if (!showcaseGrid) return;
    setPlaygroundAnimForCategory(category);

    const source = allPresets.length > 0 ? allPresets : [];
    const filtered = (
      category === "All"
        ? source
        : source.filter((p) => (p.categories || []).includes(category))
    ).slice(0, 4);

    showcaseGrid.innerHTML = "";
    for (const p of filtered) {
      const card = document.createElement("div");
      card.className = "mock-card";

      const media = document.createElement("div");
      media.className = "mock-media";
      const thumbUrl = p.thumbPath ? p.thumbPath.replace(/^previews\//, "./previews/") : "";
      if (thumbUrl) {
        const img = document.createElement("img");
        img.src = thumbUrl;
        img.alt = p.displayName || p.originalName;
        img.loading = "lazy";
        media.appendChild(img);
      }
      attachHoverVideo(card, media, p.videoPath);

      const body = document.createElement("div");
      body.className = "mock-body";
      body.innerHTML = `
        <div class="mock-title">${escapeHtml(p.displayName || p.originalName)}</div>
        <div>${(p.categories || ["General"]).slice(0, 2).map((t) => `<span class="mock-tag">${escapeHtml(t)}</span>`).join("")}</div>
      `;

      card.appendChild(media);
      card.appendChild(body);
      showcaseGrid.appendChild(card);
    }
  }

  function renderGalleryPills() {
    if (!galleryPills) return;
    const catSet = new Set(["All"]);
    for (const p of allPresets) {
      for (const c of p.categories || ["General"]) {
        catSet.add(c);
      }
    }
    const cats = ["All", ...Array.from(catSet).filter((c) => c !== "All").sort(naturalCompare)];
    galleryPills.innerHTML = "";
    for (const c of cats) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "pill" + (galleryCategory === c ? " active" : "");
      btn.textContent = c === "All" ? TRANSLATIONS[currentLang].pill_all : c;
      btn.addEventListener("click", () => {
        galleryCategory = c;
        galleryExpanded = false;
        renderGalleryPills();
        renderGalleryGrid();
      });
      galleryPills.appendChild(btn);
    }
  }

  function renderGalleryGrid() {
    if (!galleryGrid) return;
    const q = gallerySearch.trim().toLowerCase();
    const filtered = allPresets
      .filter((p) => {
        if (galleryCategory !== "All" && !(p.categories || []).includes(galleryCategory)) return false;
        if (!q) return true;
        return (
          (p.displayName || "").toLowerCase().includes(q) ||
          (p.originalName || "").toLowerCase().includes(q) ||
          (p.categories || []).join(" ").toLowerCase().includes(q)
        );
      })
      .sort((a, b) => naturalCompare(a.originalName || a.displayName, b.originalName || b.displayName));

    const visible =
      !galleryExpanded && filtered.length > GALLERY_INITIAL_LIMIT
        ? filtered.slice(0, GALLERY_INITIAL_LIMIT)
        : filtered;

    galleryGrid.innerHTML = "";
    const frag = document.createDocumentFragment();
    for (const p of visible) {
      const card = document.createElement("article");
      card.className = "gallery-card";

      const media = document.createElement("div");
      media.className = "gallery-media";
      if (p.thumbPath) {
        const img = document.createElement("img");
        img.src = p.thumbPath.replace(/^previews\//, "./previews/");
        img.alt = p.displayName || p.originalName;
        img.loading = "lazy";
        media.appendChild(img);
      }
      attachHoverVideo(card, media, p.videoPath);

      const body = document.createElement("div");
      body.className = "gallery-body";
      body.innerHTML = `
        <div class="gallery-title">${escapeHtml(p.displayName || p.originalName)}</div>
        <div>${(p.categories || ["General"]).slice(0, 3).map((t) => `<span class="mock-tag">${escapeHtml(t)}</span>`).join("")}</div>
      `;

      card.appendChild(media);
      card.appendChild(body);
      frag.appendChild(card);
    }
    galleryGrid.appendChild(frag);

    if (galleryMoreWrap && galleryMoreBtn) {
      if (filtered.length > GALLERY_INITIAL_LIMIT) {
        galleryMoreWrap.classList.remove("hidden");
        galleryMoreBtn.textContent = galleryExpanded
          ? TRANSLATIONS[currentLang].show_less
          : TRANSLATIONS[currentLang].show_all(filtered.length);
      } else {
        galleryMoreWrap.classList.add("hidden");
      }
    }
  }

  function applyLanguage(lang) {
    currentLang = lang === "ar" ? "ar" : "en";
    const dict = TRANSLATIONS[currentLang];

    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === "ar" ? "rtl" : "ltr";
    document.title = dict.page_title;

    if (langToggleBtn) langToggleBtn.textContent = dict.toggle_btn;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key] && typeof dict[key] === "string") {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      const val = dict[key];
      if (typeof val === "function") el.innerHTML = val(currentVersion);
      else if (typeof val === "string") el.innerHTML = val;
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (dict[key]) el.setAttribute("placeholder", dict[key]);
    });

    const heroDownloadLabel = document.getElementById("heroDownloadLabel");
    if (heroDownloadLabel) heroDownloadLabel.textContent = dict.hero_download(currentVersion);

    renderGalleryPills();
    renderGalleryGrid();
    renderChangelog();

    try {
      localStorage.setItem(LANG_STORAGE_KEY, currentLang);
    } catch (_) {}
  }

  function renderChangelog() {
    if (!changelogList) return;
    const entries = Array.isArray(changelogData) && changelogData.length > 0 ? changelogData : FALLBACK_CHANGELOG;
    const isAr = currentLang === "ar";
    const latestLabel = TRANSLATIONS[currentLang].badge_latest;

    changelogList.innerHTML = entries
      .map((entry, idx) => {
        const title = isAr
          ? entry.title_ar || entry.title_en || entry.title || ""
          : entry.title_en || entry.title_ar || entry.title || "";
        const items = isAr
          ? entry.items_ar || entry.items_en || entry.items || []
          : entry.items_en || entry.items_ar || entry.items || [];
        const badgeHtml = idx === 0 ? `<span class="changelog-badge">${escapeHtml(latestLabel)}</span>` : "";
        const dateHtml = entry.date ? `<span class="changelog-date">${escapeHtml(entry.date)}</span>` : "";
        const itemsHtml = items.map((li) => `<li>${escapeHtml(li)}</li>`).join("");

        return `
          <article class="changelog-card${idx === 0 ? " is-latest" : ""}">
            <div class="changelog-header">
              <div class="changelog-title-group">
                <span class="changelog-ver">v${escapeHtml(entry.version)}</span>
                <span class="changelog-title">— ${escapeHtml(title)}</span>
                ${badgeHtml}
              </div>
              ${dateHtml}
            </div>
            <ul class="changelog-items">${itemsHtml}</ul>
          </article>
        `;
      })
      .join("");
  }

  function spawnPixelParticles() {
    const container = document.getElementById("pixelParticles");
    if (!container) return;
    container.innerHTML = "";

    for (let i = 0; i < 18; i++) {
      const bit = document.createElement("span");
      bit.className = "pixel-bit";
      const size = 3 + Math.floor(Math.random() * 4);
      bit.style.width = `${size}px`;
      bit.style.height = `${size}px`;
      bit.style.left = `${15 + Math.random() * 70}%`;
      bit.style.top = `${15 + Math.random() * 70}%`;
      bit.style.setProperty("--tx", `${((Math.random() - 0.5) * 64).toFixed(1)}px`);
      bit.style.setProperty("--ty", `${(-18 - Math.random() * 34).toFixed(1)}px`);
      bit.style.setProperty("--dur", `${(2.4 + Math.random() * 1.8).toFixed(2)}s`);
      bit.style.setProperty("--delay", `${(-Math.random() * 3.5).toFixed(2)}s`);
      container.appendChild(bit);
    }
  }

  if (showcasePills) {
    showcasePills.addEventListener("click", (e) => {
      const btn = e.target.closest(".pill");
      if (!btn) return;
      showcasePills.querySelectorAll(".pill").forEach((el) => el.classList.remove("active"));
      btn.classList.add("active");
      renderShowcase(btn.dataset.cat || "All");
    });
  }

  if (playgroundInput && playgroundStage) {
    playgroundInput.addEventListener("input", () => {
      const val = playgroundInput.value.trim();
      playgroundStage.textContent = val || "TYPXEL";
    });
  }

  if (gallerySearchInput) {
    gallerySearchInput.addEventListener("input", () => {
      gallerySearch = gallerySearchInput.value;
      galleryExpanded = false;
      renderGalleryGrid();
    });
  }

  if (galleryMoreBtn) {
    galleryMoreBtn.addEventListener("click", () => {
      galleryExpanded = !galleryExpanded;
      renderGalleryGrid();
    });
  }

  if (langToggleBtn) {
    langToggleBtn.addEventListener("click", () => {
      applyLanguage(currentLang === "en" ? "ar" : "en");
    });
  }

  if (copySiteLinkBtn) {
    copySiteLinkBtn.addEventListener("click", async () => {
      const url = window.location.href.split("#")[0];
      try {
        await navigator.clipboard.writeText(url);
      } catch (_) {
        const tmp = document.createElement("input");
        tmp.value = url;
        document.body.appendChild(tmp);
        tmp.select();
        document.execCommand("copy");
        tmp.remove();
      }
      showToast(TRANSLATIONS[currentLang].copied_toast);
    });
  }

  // Init
  let savedLang = "en";
  try {
    savedLang = localStorage.getItem(LANG_STORAGE_KEY) || "en";
  } catch (_) {}

  spawnPixelParticles();
  applyLanguage(savedLang);
  renderShowcase("All");
  renderGalleryPills();
  renderGalleryGrid();

  // Load real presets manifest for Hero Mockup & Live Gallery
  fetch("./previews/presets.json", { cache: "no-store" })
    .then((r) => (r.ok ? r.json() : []))
    .then((data) => {
      if (Array.isArray(data)) {
        allPresets = data;
        renderShowcase("All");
        renderGalleryPills();
        renderGalleryGrid();
      }
    })
    .catch(() => {});

  // Sync version badge, download link, and Latest Update pill from ./version.json
  fetch("./version.json", { cache: "no-store" })
    .then((r) => (r.ok ? r.json() : null))
    .then((data) => {
      if (!data || !data.version) return;
      currentVersion = String(data.version).replace(/^v/i, "");
      const relZxp = `./downloads/Typxel-v${currentVersion}.zxp`;

      const badge = document.getElementById("siteVersionBadge");
      const mockBadge = document.getElementById("mockupVersionBadge");
      const heroBtn = document.getElementById("heroDownloadBtn");
      const headerLink = document.getElementById("headerDownloadLink");
      const latestMsg = document.getElementById("latestUpdateMsg");

      if (badge) badge.textContent = `v${currentVersion}`;
      if (mockBadge) mockBadge.textContent = `v${currentVersion}`;
      if (heroBtn) heroBtn.href = relZxp;
      if (headerLink) headerLink.href = relZxp;
      if (latestMsg && data.message) {
        latestMsg.textContent = `v${currentVersion} — ${data.message}`;
      }
      if (Array.isArray(data.changelog) && data.changelog.length > 0) {
        changelogData = data.changelog;
      }

      applyLanguage(currentLang);
    })
    .catch(() => {});
})();
