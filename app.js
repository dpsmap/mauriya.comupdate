/* ==========================================================================
   MAURIYA — Traditional Myanmar Medicine Production (mauriya.com)
   Vanilla JS Controller: Bilingual (MM/EN), Products, Web3Forms Contact
   ========================================================================== */

(function () {
  "use strict";

  let currentLang = "my";

  const translations = {
    my: {
      topAddress: "မောရိယ ဆေးတိုက် · Reg: NO - 0601 Y 2779",
      uptimeBadge: "Static CDN Ready · 99.99% Uptime",
      brandSub: "မြန်မာ့တိုင်းရင်းဆေး ထုတ်လုပ်ရေး",
      navHome: "Home",
      navHistory: "History",
      navProduct: "Product",
      navProduction: "Production",
      navDirection: "Direction",
      navContact: "Contact",
      heroEyebrow: "မောရိယ မန်းဆေး",
      heroTitle: 'မြန်မာ့ရိုးရာ <span class="highlight">မောရိယ ဆေးတိုက်</span>',
      heroCtaPrimary: "ဆေးဝါးများ ကြည့်ရှုရန်",
      heroCtaSecondary: "ဆေးတိုက် လမ်းညွှန်ကြည့်ရန်",
      badgeReg: "✓ မှတ်ပုံတင်အမှတ် (Reg: NO - 0601 Y 2779)",
      badgeMandalay: "✓ မန္တလေး မူရင်းလက်ရာ",
      badgeFast: "✓ Server မကျဘဲ ၂၄/၇ ဖွင့်ကြည့်နိုင်မှု",
      crestCaption: "Traditional Myanmar Medicine Production",
      histEyebrow: "History · မောရိယ သမိုင်း",
      histTitle: "မန္တလေးမြို့မှ မျိုးဆက်ပေါင်းများစွာ ယုံကြည်ခဲ့သော မြန်မာ့တိုင်းရင်းဆေး",
      histSubtitle: "ရိုးရာဆေးဖော်စပ်နည်း ပညာရပ်များကို ခေတ်မီသန့်ရှင်းသော ထုတ်လုပ်မှုစနစ်ဖြင့် ပေါင်းစပ်ထားပါသည်။",
      histRoyalTag: "Royal Place · မင်းတုန်းမင်းခေတ်",
      histRoyalTitle: "မင်းတုန်းမင်းလက်ထက် တော်ဝင်နန်းတော်မှ စတင်သော ရာဇဝင်",
      histRoyalDesc: "မောရိယက မျှဝေထားသော သမိုင်းအရ၊ ဖော်စပ်နည်းကို မင်းတုန်းမင်းလက်ထက် တော်ဝင်နန်းတော်ကာလမှ စတင်ကာ စကုမင်းသားထံ ထိန်းသိမ်းလက်ဆင့်ကမ်းခဲ့ပြီး၊ နောက်ပိုင်းတွင် တော်ဝင်သမားတော် စာယာခိုင်ကြီးမှတစ်ဆင့် ဦးဘထေးထံ ရောက်ရှိကာ “မောရိယ” အမည်ဖြင့် ဆက်လက်ဖြန့်ဝေခဲ့ပါသည်။",
      histTag1: "မန္တလေး မူလအစ",
      hist1Title: "၇၅ လမ်း၊ ၃၂ လမ်းနှင့် ၃၃ လမ်းကြား၊ Mawragyi Quarter၊ မန္တလေးမြို့",
      hist1Desc: "မောရိယ ဆေးတိုက်သည် မန္တလေးမြို့တွင် စတင်အခြေစိုက်ပြီး စစ်မှန်သော မြန်မာ့ဆေးဖက်ဝင် ပရဆေးများဖြင့် မောရိယ မန်းဆေးကို ဖော်စပ်ဖြန့်ချိခဲ့ပါသည်။",
      histTag2: "တရားဝင် မှတ်ပုံတင်",
      hist2Title: "တိုင်းရင်းဆေးဝါး မှတ်ပုံတင်အမှတ် (Reg: NO - 0601 Y 2779)",
      hist2Desc: "စံချိန်စံညွှန်းမီ ဆေးဖော်စပ်မှုနှင့် အများပြည်သူ ဘေးအန္တရာယ်ကင်းစွာ သုံးစွဲနိုင်မှုအတွက် တရားဝင် မှတ်ပုံတင်ထားသော ရိုးရာဆေးတိုက် ဖြစ်ပါသည်။",
      sealTitle: "မောရိယ ဆေးတိုက် (မန္တလေး)",
      sealDesc: "၇၅ လမ်း၊ ၃၂ လမ်းနှင့် ၃၃ လမ်းကြား၊ Mawragyi Quarter၊ မန္တလေးမြို့ · စစ်မှန်သော ဒေါင်းတံဆိပ်ကို စစ်ဆေးပါ။",
      sealBox1T: "မူရင်းဒေသ",
      sealBox2T: "အမှတ်တံဆိပ်",
      prodEyebrow: "Product · ထုတ်ကုန်များ",
      prodTitle: "မောရိယ မန်းဆေးနှင့် ထုတ်ကုန်အမျိုးအစားများ",
      prodSubtitle: "မူလ mauriya.com တွင် ဖော်ပြထားသော ထုပ်ပိုးမှုပုံစံ (၄) မျိုးကို အမျိုးအစားအလိုက် စစ်ထုတ်ကြည့်ရှုနိုင်ပါသည်။",
      filterAll: "အားလုံး (All)",
      filterSachet: "အထုပ် (Sachet & Pouch)",
      filterBottle: "ဆေးဘူး (Capsule Bottle)",
      filterBox: "ဘူးကြီး (Retail Box)",
      p1Cat: "ထုတ်ကုန်အမျိုးအစားစုံ",
      p1Title: "မောရိယ မန်းဆေး ထုတ်ကုန်အမျိုးအစားစုံ",
      p1Desc: "မောရိယ မန်းဆေး၏ အထုပ်၊ အထုပ်တွဲနှင့် ဆေးဘူးပုံစံများကို စုစည်းပြသထားပါသည်။",
      p2Cat: "အထုပ်ငယ် ၁၀ ထုပ်",
      p2Title: "မောရိယ မန်းဆေး (အထုပ်ငယ် ၁၀ ထုပ်ပါ)",
      p2Desc: "ဆေးအထုပ်ငယ် ၁၀ ထုပ်ပါဝင်သော အထုပ်တွဲ။",
      p3Cat: "ဆေးတောင့်ဘူး",
      p3Title: "မောရိယ ဆေးတောင့် ၁၀၀ ပါ (အပြာဘူး)",
      p3Desc: "ဆေးတောင့် ၁၀၀ ပါဝင်သော အပြာရောင်ဘူး။",
      p4Cat: "အထုပ် ၅၀ ပါ ဘူးကြီး",
      p4Title: "မောရိယ မန်းဆေး (အထုပ် ၅၀ ပါ ဘူးကြီး)",
      p4Desc: "လက္ကားဖြန့်ဖြူးရန် သင့်တော်သော ဆေးအထုပ်ငယ် ၅၀ ပါ ဘူးကြီး။",
      upcomingPackaging: "ထုပ်ပိုးမှုပုံစံအသစ်များ မကြာမီလာမည်",
      proEyebrow: "Production · ထုတ်လုပ်မှု စံချိန်စံညွှန်း",
      proTitle: "သန့်ရှင်းသပ်ရပ်၍ စနစ်ကျသော ထုတ်လုပ်မှု အဆင့် (၄) ဆင့်",
      proSubtitle: "ကုန်ကြမ်းရွေးချယ်မှုမှ စတင်၍ ထုပ်ပိုးမှုအဆုံး အရည်အသွေး စစ်ဆေးမှုများဖြင့် ထုတ်လုပ်ပါသည်။",
      step1T: "သဘာဝ ပရဆေး ရွေးချယ်ခြင်း",
      step1D: "သန့်စင်လတ်ဆတ်သော မြန်မာ့ပရဆေး ကုန်ကြမ်းများကိုသာ စိစစ်ရွေးချယ် အသုံးပြုပါသည်။",
      step2T: "ရိုးရာနည်းစနစ်ဖြင့် ဖော်စပ်ခြင်း",
      step2D: "မူလမောရိယ ဆေးဖော်စပ်နည်း အချိုးအစားအတိုင်း တိကျစွာ ရောစပ်ပြုလုပ်ပါသည်။",
      step3T: "အရည်အသွေး စစ်ဆေးခြင်း",
      step3D: "အစိုဓာတ်ထိန်းသိမ်းမှုနှင့် သန့်ရှင်းမှုစံနှုန်းများကို အသုတ်တိုင်းတွင် စစ်ဆေးပါသည်။",
      step4T: "လုံခြုံစွာ ထုပ်ပိုးဖြန့်ချိခြင်း",
      step4D: "မှတ်ပုံတင်အမှတ် 0601 Y 2779 နှင့် ဒေါင်းတံဆိပ် အမှတ်အသားဖြင့် ထုပ်ပိုးဖြန့်ချိပါသည်။",
      dirEyebrow: "Direction · လမ်းညွှန်",
      dirTitle: "မောရိယ ဆေးတိုက် တည်နေရာနှင့် လမ်းညွှန်",
      dirSubtitle: "မန္တလေးမြို့ရှိ မူရင်းဆေးတိုက်သို့ လာရောက်ဝယ်ယူရန်နှင့် ကိုယ်စားလှယ် ဆွေးနွေးရန် လမ်းညွှန်။",
      dirAddrT: "မူရင်းလိပ်စာ (Headquarters)",
      dirAddrD: "၇၅ လမ်း၊ ၃၂ လမ်းနှင့် ၃၃ လမ်းကြား၊ Mawragyi Quarter၊ မန္တလေးမြို့",
      dirHoursT: "ဖွင့်လှစ်ချိန်",
      dirHoursD: "တနင်္လာ – စနေ (နံနက် ၈:၃၀ မှ ညနေ ၅:၃၀ ထိ)",
      dirRegT: "တရားဝင် မှတ်ပုံတင်",
      dirRegD: "Reg: NO - 0601 Y 2779 · မောရိယ ဆေးတိုက် (MAURIYA Traditional Myanmar Medicine Production)",
      mapTitle: "75th Street · Mawragyi Quarter",
      mapHint: "၇၅ လမ်း၊ ၃၂ လမ်းနှင့် ၃၃ လမ်းကြား၊ Mawragyi Quarter၊ မန္တလေးမြို့။",
      openMapBtn: "Google Maps တွင် ဖွင့်ကြည့်ရန်",
      mapNote: "* External Map ကို Tab အသစ်ဖြင့် ဖွင့်ပေးမည်ဖြစ်သောကြောင့် mauriya.com စာမျက်နှာ နှေးကွေးခြင်း မရှိပါ။",
      conEyebrow: "Contact · ဆက်သွယ်ရန်",
      conTitle: "ဆေးဝါးမှာယူရန်နှင့် ကိုယ်စားလှယ် ဆက်သွယ်ရန်",
      conSubtitle: "လက်လီ/လက္ကား ဝယ်ယူလိုသူများနှင့် ဆေးဆိုင်များအနေဖြင့် အောက်ပါ Form မှတစ်ဆင့် ဆက်သွယ်စုံစမ်းနိုင်ပါသည်။",
      contactTrustAddr: "မောရိယ ဆေးတိုက် · ၇၅ လမ်း၊ ၃၂ လမ်းနှင့် ၃၃ လမ်းကြား၊ Mawragyi Quarter၊ မန္တလေးမြို့",
      hostingTipTitle: "mauriya.com ခဏခဏ မကျစေရန် အကြံပြုချက်",
      hostingTipBody:
        "ဤ Static ဖိုင်များ (index.html, styles.css, app.js) ကို Cloudflare Pages, Netlify, သို့မဟုတ် GitHub Pages ပေါ်တွင် တင်၍ mauriya.com Domain ချိတ်ဆက်ပါက Shared Hosting Server ကျခြင်းနှင့် StatCounter broken link ပြဿနာများ လုံးဝကင်းဝေးသွားပါမည်။",
      formName: "အမည် / ဆိုင်အမည် (Name)",
      formNamePh: "ဥပမာ - ဦးအောင် / ရွှေမြန်မာ ဆေးဆိုင်",
      formPhone: "ဖုန်းနံပါတ် သို့မဟုတ် Email",
      formPhonePh: "09-xxxxxxxxx or name@example.com",
      formType: "ဆက်သွယ်လိုသည့် အကြောင်းအရာ",
      optWholesale: "လက္ကား ကိုယ်စားလှယ် မှာယူရန် (Wholesale)",
      optRetail: "လက်လီ စုံစမ်းဝယ်ယူရန် (Retail Customer)",
      optOverseas: "ပြည်ပသို့ မှာယူတင်ပို့ရန် (Overseas Inquiry)",
      formMsg: "မေးမြန်းလိုသည့် အသေးစိတ်",
      formMsgPh: "လိုအပ်သော ထုတ်ကုန်အမျိုးအစားနှင့် အရေအတွက်ကို ရေးသားပါ...",
      formSubmit: "မက်ဆေ့ချ် ပေးပို့မည်",
      footerAddr: "မောရိယ ဆေးတိုက် · ၇၅ လမ်း၊ ၃၂ လမ်းနှင့် ၃၃ လမ်းကြား၊ Mawragyi Quarter၊ မန္တလေးမြို့ · Reg: NO - 0601 Y 2779",
      footerNavH: "မီနူး (Menu)",
      footerInfoH: "လမ်းညွှန်နှင့် ဆက်သွယ်ရန်",
    },
    en: {
      topAddress: "Mauriya Medicine House · Reg: NO - 0601 Y 2779",
      uptimeBadge: "Static CDN Ready · 99.99% Uptime",
      brandSub: "Traditional Myanmar Medicine Production",
      navHome: "Home",
      navHistory: "History",
      navProduct: "Product",
      navProduction: "Production",
      navDirection: "Direction",
      navContact: "Contact",
      heroEyebrow: "MAURIYA HERBAL MEDICINE",
      heroTitle: 'Traditional <span class="highlight">MAURIYA</span> Medicine',
      heroCtaPrimary: "Browse Products",
      heroCtaSecondary: "View Location & Directions",
      badgeReg: "✓ Reg: NO - 0601 Y 2779",
      badgeMandalay: "✓ Mandalay Original Craft",
      badgeFast: "✓ Zero-Downtime Static Architecture",
      crestCaption: "Traditional Myanmar Medicine Production",
      histEyebrow: "History · Mauriya Heritage",
      histTitle: "Trusted Myanmar Traditional Medicine from Mandalay",
      histSubtitle: "Combining time-tested herbal formulations with clean, reliable modern packaging.",
      histRoyalTag: "Royal Place · King Mindon Era",
      histRoyalTitle: "Mauriya's history and the Royal Place",
      histRoyalDesc: "Mauriya's shared history traces the formula to the Royal Place during King Mindon's reign. It says Prince Sagu safeguarded it, before it passed through royal physician Saya Khaing Gyi to his grandson U Ba Htay, who distributed it as “Mauriya.”",
      histTag1: "Mandalay Origin",
      hist1Title: "75th Street, between 32nd and 33rd Streets, Mawragyi Quarter, Mandalay",
      hist1Desc: "Founded in Mandalay, Mauriya has built generations of trust crafting authentic Myanmar herbal medicine.",
      histTag2: "Official Registration",
      hist2Title: "Traditional Medicine Reg: NO - 0601 Y 2779",
      hist2Desc: "Formulated to meet traditional medicine standards with clearly marked authenticity seals on every pack.",
      sealTitle: "MAURIYA Medicine House (Mandalay)",
      sealDesc: "75th Street, between 32nd and 33rd Streets, Mawragyi Quarter, Mandalay · Verify the authentic peacock crest.",
      sealBox1T: "Origin",
      sealBox2T: "Emblem",
      prodEyebrow: "Product · Catalog",
      prodTitle: "Mauriya Medicine Formats & Packaging",
      prodSubtitle: "Filter the 4 authentic packaging formats carried over from the original mauriya.com catalog.",
      filterAll: "All Products",
      filterSachet: "Sachet & Pouch",
      filterBottle: "Capsule Bottle",
      filterBox: "Retail Box",
      p1Cat: "Product Assortment",
      p1Title: "Mauriya Man Say Product Range",
      p1Desc: "An overview of Mauriya Man Say packaging, multi-sachet pouches, and bottle formats.",
      p2Cat: "10-Sachet Pouch",
      p2Title: "Mauriya Man Say (10-Sachet Pouch)",
      p2Desc: "A pouch containing 10 individual herbal medicine sachets.",
      p3Cat: "Capsule Bottle",
      p3Title: "Mauriya Capsules (100-Count Blue Bottle)",
      p3Desc: "A blue bottle containing 100 traditional medicine capsules.",
      p4Cat: "50-Sachet Carton",
      p4Title: "Mauriya Man Say (50-Sachet Carton)",
      p4Desc: "A large carton containing 50 sachets, suitable for wholesale distribution.",
      upcomingPackaging: "New packaging formats coming soon",
      proEyebrow: "Production · Quality Standards",
      proTitle: "4-Stage Hygienic Production Process",
      proSubtitle: "Every batch follows disciplined botanical sourcing, formulation, inspection, and sealed packaging.",
      step1T: "Botanical Sourcing",
      step1D: "Carefully selected, clean natural Myanmar medicinal herbs and raw ingredients.",
      step2T: "Traditional Formulation",
      step2D: "Prepared strictly according to Mauriya's authentic heritage proportions.",
      step3T: "Batch Quality Inspection",
      step3D: "Consistent checks for cleanliness, moisture control, and product uniformity.",
      step4T: "Tamper-Evident Packaging",
      step4D: "Tamper-evident packs marked Reg: NO - 0601 Y 2779 and the Peacock emblem.",
      dirEyebrow: "Direction · Mandalay Location",
      dirTitle: "Headquarters Address & Directions",
      dirSubtitle: "Visit our Mandalay medicine house or coordinate regional distribution pickups.",
      dirAddrT: "Headquarters Address",
      dirAddrD: "75th Street, between 32nd and 33rd Streets, Mawragyi Quarter, Mandalay, Myanmar",
      dirHoursT: "Operating Hours",
      dirHoursD: "Monday – Saturday (8:30 AM to 5:30 PM)",
      dirRegT: "Official Registration",
      dirRegD: "Reg: NO - 0601 Y 2779 · MAURIYA Traditional Myanmar Medicine Production",
      mapTitle: "75th Street · Mawragyi Quarter",
      mapHint: "75th Street, between 32nd and 33rd Streets, Mawragyi Quarter, Mandalay, Myanmar.",
      openMapBtn: "Open in Google Maps",
      mapNote: "* Opens in a new tab so mauriya.com stays lightweight and fast.",
      conEyebrow: "Contact · Inquiries",
      conTitle: "Order Inquiries & Wholesale Distribution",
      conSubtitle: "Retail customers, pharmacies, and distributors can submit requests directly below.",
      contactTrustAddr: "Mauriya Medicine House · 75th Street, between 32nd and 33rd Streets, Mawragyi Quarter, Mandalay",
      hostingTipTitle: "How to Keep mauriya.com Online 24/7",
      hostingTipBody:
        "Deploy these pure static files (index.html, styles.css, app.js) to Cloudflare Pages, Netlify, or GitHub Pages and point mauriya.com DNS there—eliminating shared-host crashes and broken StatCounter links permanently.",
      formName: "Your Name / Pharmacy Name",
      formNamePh: "e.g., U Aung / Shwe Myanmar Pharmacy",
      formPhone: "Phone Number or Email",
      formPhonePh: "09-xxxxxxxxx or name@example.com",
      formType: "Inquiry Type",
      optWholesale: "Wholesale Distributor Order (Wholesale)",
      optRetail: "Retail Purchase Inquiry (Retail Customer)",
      optOverseas: "International / Overseas Order (Overseas Inquiry)",
      formMsg: "Order or Inquiry Details",
      formMsgPh: "Please enter the product types and quantities you need...",
      formSubmit: "Send Message",
      footerAddr: "Mauriya Medicine House · 75th Street, between 32nd and 33rd Streets, Mawragyi Quarter, Mandalay · Reg: NO - 0601 Y 2779",
      footerNavH: "Menu",
      footerInfoH: "Location & Contact",
    }
  };

  function applyLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang === "my" ? "my" : "en";
    const dict = translations[lang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) {
        if (key === "heroTitle") {
          el.innerHTML = dict[key];
        } else {
          el.textContent = dict[key];
        }
      }
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (dict[key] !== undefined) {
        el.setAttribute("placeholder", dict[key]);
      }
    });
    const langLabel = document.getElementById("lang-label");
    if (langLabel) {
      langLabel.textContent = lang === "my" ? "EN / မြန်မာ" : "မြန်မာ / EN";
    }
  }

  function initProductFilter() {
    const btns = document.querySelectorAll("[data-prod-filter]");
    const cards = document.querySelectorAll("#products-grid .product-card");
    btns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const cat = btn.getAttribute("data-prod-filter");
        btns.forEach((b) => b.classList.toggle("is-active", b === btn));
        cards.forEach((card) => {
          card.hidden = cat !== "all" && card.getAttribute("data-category") !== cat;
        });
      });
    });
  }

  function initMobileNav() {
    const toggle = document.getElementById("nav-toggle");
    const drawer = document.getElementById("mobile-drawer");
    if (!toggle || !drawer) return;

    function setOpen(open) {
      drawer.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      drawer.setAttribute("aria-hidden", String(!open));
    }

    toggle.addEventListener("click", () => {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });

    drawer.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => setOpen(false));
    });
  }

  function initContactForm() {
    const form = document.getElementById("contact-form");
    const feedback = document.getElementById("contact-feedback");
    if (!form || !feedback) return;

    form.addEventListener("submit", async (e) => {
      e.preventDefault();

      const name = (document.getElementById("c-name")?.value || "").trim();
      const contact = (document.getElementById("c-contact")?.value || "").trim();
      const type = (document.getElementById("c-type")?.value || "").trim();
      const msg = (document.getElementById("c-msg")?.value || "").trim();

      if (!name || !contact) {
        feedback.className = "form-feedback is-error";
        feedback.textContent =
          currentLang === "my"
            ? "ကျေးဇူးပြု၍ အမည်နှင့် ဖုန်းနံပါတ် (သို့) Email ကို ဖြည့်စွက်ပါ။"
            : "Please enter your name and a valid phone number or email.";
        return;
      }

      feedback.className = "form-feedback";
      feedback.textContent =
        currentLang === "my"
          ? "မက်ဆေ့ချ် ပေးပို့နေပါသည်..."
          : "Sending message...";

      try {
        const response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            access_key: "205cc94c-2513-47c6-842f-c0471d158e06",
            subject: `MAURIYA Inquiry (${type || "General"}) - ${name}`,
            from_name: "MAURIYA Website",
            name: name,
            contact_info: contact,
            inquiry_type: type || "General",
            message: msg,
          }),
        });

        const result = await response.json();

        if (response.ok && result.success) {
          feedback.className = "form-feedback is-success";
          feedback.textContent =
            currentLang === "my"
              ? `ကျေးဇူးတင်ပါသည် ${name}။ သင့်မက်ဆေ့ချ်ကို ပေးပို့ပြီးပါပြီ။`
              : `Thank you, ${name}. Your message has been sent.`;
          form.reset();
        } else {
          throw new Error(result.message || "Submission failed");
        }
      } catch (error) {
        console.error("Web3Forms Error:", error);
        feedback.className = "form-feedback is-error";
        feedback.textContent =
          currentLang === "my"
            ? "ပေးပို့ရာတွင် အခက်အခဲရှိနေပါသည်။ ခဏကြာမှ ထပ်မံကြိုးစားကြည့်ပါ။"
            : "Unable to send message right now. Please try again later.";
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    const langBtn = document.getElementById("lang-toggle");
    if (langBtn) {
      langBtn.addEventListener("click", () => {
        applyLanguage(currentLang === "my" ? "en" : "my");
      });
    }

    initMobileNav();
    initProductFilter();
    initContactForm();
    applyLanguage("my");
  });
})();
