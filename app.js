(function () {
  "use strict";

  const LANG_STORAGE_KEY = "typxel_site_lang";
  let currentLang = "en";
  let currentVersion = "1.0.0";

  const TRANSLATIONS = {
    en: {
      page_title: "Typxel — Text Animation Preset Browser for After Effects",
      toggle_btn: "عربي",
      nav_features: "Features",
      nav_install: "Install",
      nav_download: "Download",
      hero_eyebrow: "Adobe After Effects CEP Extension",
      hero_title: 'Browse &amp; apply text presets in <span class="accent-text">zero lag</span>.',
      hero_sub:
        "Typxel turns your <code>.ffx</code> text animation library into a sleek, searchable visual browser inside After Effects—with instant hover previews, smart auto-tagging, safe text preservation, and automatic OTA updates.",
      hero_download: (v) => `Download Typxel v${v} (.zxp)`,
      hero_guide_btn: "Installation Guide",
      hero_meta: "Windows & macOS • After Effects CC 2019+ • Single-click ZXP install",
      mockup_autocreate: "Auto-create Text",
      pill_all: "All",
      pill_slide: "Slide",
      pill_fx: "FX",
      pill_fade: "Fade",
      pill_blur: "Tracking / Blur",
      mockup_caption: "Interactive preview — click any category pill above",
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
      footer_brand: "Typxel • Text Animation Preset Browser",
      footer_created_by: "Created by"
    },
    ar: {
      page_title: "Typxel — متصفح تأثيرات النصوص لبرنامج After Effects",
      toggle_btn: "EN",
      nav_features: "المميزات",
      nav_install: "التثبيت",
      nav_download: "تحميل",
      hero_eyebrow: "إضافة CEP لبرنامج Adobe After Effects",
      hero_title: 'تصفح وطبّق حركات النصوص <span class="accent-text">بلا أي بطء</span>.',
      hero_sub:
        "يحوّل Typxel مكتبة ملفات <code>.ffx</code> الخاصة بك إلى متصفح بصري سريع وقابل للبحث داخل After Effects — مع معاينة فورية عند التمرير، وتصنيف ذكي تلقائي، وحماية النص الأصلي، وتحديثات تلقائية داخل الإضافة.",
      hero_download: (v) => `تحميل Typxel v${v} (.zxp)`,
      hero_guide_btn: "دليل التثبيت",
      hero_meta: "Windows و macOS • يدعم After Effects CC 2019+ • تثبيت بنقرة واحدة عبر ZXP",
      mockup_autocreate: "إنشاء نص تلقائياً",
      pill_all: "الكل",
      pill_slide: "تحريك",
      pill_fx: "مؤثرات",
      pill_fade: "تلاشي",
      pill_blur: "تباعد / تمويه",
      mockup_caption: "معاينة تفاعلية — اضغط على أي تصنيف بالأعلى",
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
        "يحفظ الإضافة نص <code>Source Text</code> الخاص بطبقتك ويعيده تلقائياً حتى لا يقوم أي ملف <code>.ffx</code> باستبدال كتابتك.",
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
      footer_brand: "Typxel • متصفح تأثيرات النصوص",
      footer_created_by: "تطوير"
    }
  };

  const SHOWCASE_PRESETS = [
    { name: "01 Slide text", tags: ["FX"] },
    { name: "03 Slide down by word", tags: ["FX", "Slide"] },
    { name: "05 Flicker text", tags: ["Fade"] },
    { name: "08 Rotate Blur", tags: ["Tracking / Blur", "Slide"] }
  ];

  const showcaseGrid = document.getElementById("showcaseGrid");
  const showcasePills = document.getElementById("showcasePills");
  const langToggleBtn = document.getElementById("langToggleBtn");

  function renderShowcase(category) {
    if (!showcaseGrid) return;
    const filtered =
      category === "All"
        ? SHOWCASE_PRESETS
        : SHOWCASE_PRESETS.filter((p) => p.tags.includes(category));

    showcaseGrid.innerHTML = filtered
      .map(
        (p) => `
        <div class="mock-card">
          <div class="mock-thumb">TEXT</div>
          <div class="mock-body">
            <div class="mock-title">${p.name}</div>
            <div>${p.tags.map((t) => `<span class="mock-tag">${t}</span>`).join("")}</div>
          </div>
        </div>`
      )
      .join("");
  }

  function applyLanguage(lang) {
    currentLang = lang === "ar" ? "ar" : "en";
    const dict = TRANSLATIONS[currentLang];

    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === "ar" ? "rtl" : "ltr";
    document.title = dict.page_title;

    if (langToggleBtn) {
      langToggleBtn.textContent = dict.toggle_btn;
    }

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key] && typeof dict[key] === "string") {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      const val = dict[key];
      if (typeof val === "function") {
        el.innerHTML = val(currentVersion);
      } else if (typeof val === "string") {
        el.innerHTML = val;
      }
    });

    const heroDownloadLabel = document.getElementById("heroDownloadLabel");
    if (heroDownloadLabel) {
      heroDownloadLabel.textContent = dict.hero_download(currentVersion);
    }

    try {
      localStorage.setItem(LANG_STORAGE_KEY, currentLang);
    } catch (_) {}
  }

  function spawnPixelParticles() {
    const container = document.getElementById("pixelParticles");
    if (!container) return;
    container.innerHTML = "";

    const count = 18;
    for (let i = 0; i < count; i++) {
      const bit = document.createElement("span");
      bit.className = "pixel-bit";
      const size = 3 + Math.floor(Math.random() * 4);
      const startX = 15 + Math.random() * 70;
      const startY = 15 + Math.random() * 70;
      const tx = (Math.random() - 0.5) * 64;
      const ty = -18 - Math.random() * 34;
      const dur = (2.4 + Math.random() * 1.8).toFixed(2) + "s";
      const delay = (-Math.random() * 3.5).toFixed(2) + "s";

      bit.style.width = `${size}px`;
      bit.style.height = `${size}px`;
      bit.style.left = `${startX}%`;
      bit.style.top = `${startY}%`;
      bit.style.setProperty("--tx", `${tx.toFixed(1)}px`);
      bit.style.setProperty("--ty", `${ty.toFixed(1)}px`);
      bit.style.setProperty("--dur", dur);
      bit.style.setProperty("--delay", delay);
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

  if (langToggleBtn) {
    langToggleBtn.addEventListener("click", () => {
      applyLanguage(currentLang === "en" ? "ar" : "en");
    });
  }

  // Initialize language, showcase, and kinetic pixel particles
  let savedLang = "en";
  try {
    savedLang = localStorage.getItem(LANG_STORAGE_KEY) || "en";
  } catch (_) {}

  renderShowcase("All");
  spawnPixelParticles();
  applyLanguage(savedLang);

  // Keep website download links & version badges in sync with ./version.json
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

      if (badge) badge.textContent = `v${currentVersion}`;
      if (mockBadge) mockBadge.textContent = `v${currentVersion}`;
      if (heroBtn) heroBtn.href = relZxp;
      if (headerLink) headerLink.href = relZxp;

      applyLanguage(currentLang);
    })
    .catch(() => {});
})();
