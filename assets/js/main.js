/**
 * ALİ CÖMERT — GDOS Platform | Main Core JavaScript Engine
 * Handles Language Detection, Scroll Animations, Gatekeeping Form Scoring, Timeline, UI Interactions.
 * GA4 Event Tracking: initGA4Events() — replace G-XXXXXXXXXX in index.html with real Measurement ID.
 */

// Sayfanın <html lang="..."> özniteliğinden okunur; form doğrulama ve toast
// mesajlarının İngilizce (en/*.html) sürümlerde doğru dilde çıkması için.
window.currentLang = document.documentElement.lang || "tr";

document.addEventListener("DOMContentLoaded", () => {
  initLanguageIntelligence();
  initScrollAnimations();
  initFAQAccordion();
  initTimelineInteractivity();
  initGatekeepingForm();
  initValuationForm();
  initMobileNavigation();
  initCheckboxValidation();
  initQrWelcomeScenario();
  initPortfolioCMS();
  initFxTicker();
  initVideoGallery();
  initGA4Events(); // GDOS Analytics — must run last (after all elements are bound)
});

/* ==========================================================================
   1. TECHNICAL INFRASTRUCTURE: Core Console Intelligence
   ========================================================================== */
function initLanguageIntelligence() {
  console.group("%c👑 ALİ CÖMERT | GDOS — Ankara Real Estate Intelligence Platform", "color: #D4AF37; font-size: 14px; font-weight: bold; background: #0A1128; padding: 6px 12px; border: 1px solid #D4AF37; border-radius: 4px;");
  console.log("%c[System Initialized] Core UI & Executive Engine Active.", "color: #D4AF37; font-weight: bold; font-size: 12px;");
  console.log("%c[Schema] RealEstateAgent + Person + FAQPage + HowTo — 4 schemas active.", "color: #94A3B8; font-size: 11px;");
  console.log("%c[GA4] Event tracking active. Replace G-XXXXXXXXXX with your Measurement ID.", "color: #94A3B8; font-size: 11px;");
  console.log("%c[Netlify] Modular GDOS architecture loaded successfully.", "color: #94A3B8; font-size: 11px;");
  console.groupEnd();
}

/* ==========================================================================
   2. SCROLL & FADE-IN ANIMATIONS
   ========================================================================== */
function initScrollAnimations() {
  const observerOptions = {
    root: null,
    rootMargin: "0px 0px -60px 0px",
    threshold: 0.12
  };

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("revealed");
        // Optional: stop observing once revealed
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  const revealElements = document.querySelectorAll(".reveal-on-scroll");
  revealElements.forEach(el => revealObserver.observe(el));

  // Also trigger initial check for hero elements right away
  setTimeout(() => {
    document.querySelectorAll(".hero-reveal").forEach(el => el.classList.add("revealed"));
  }, 100);
}

/* ==========================================================================
   3. FAQ ACCORDION INTERACTION
   ========================================================================== */
function initFAQAccordion() {
  const accordionButtons = document.querySelectorAll(".faq-toggle-btn");
  accordionButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      const content = btn.nextElementSibling;
      const icon = btn.querySelector(".faq-icon");
      const isExpanded = btn.getAttribute("aria-expanded") === "true";

      // Close all other accordions for clean UX
      accordionButtons.forEach(otherBtn => {
        if (otherBtn !== btn) {
          otherBtn.setAttribute("aria-expanded", "false");
          otherBtn.nextElementSibling.style.maxHeight = null;
          otherBtn.nextElementSibling.classList.add("opacity-0");
          const otherIcon = otherBtn.querySelector(".faq-icon");
          if (otherIcon) otherIcon.style.transform = "rotate(0deg)";
        }
      });

      if (isExpanded) {
        btn.setAttribute("aria-expanded", "false");
        content.style.maxHeight = null;
        content.classList.add("opacity-0");
        if (icon) icon.style.transform = "rotate(0deg)";
      } else {
        btn.setAttribute("aria-expanded", "true");
        content.style.maxHeight = content.scrollHeight + 40 + "px";
        content.classList.remove("opacity-0");
        if (icon) icon.style.transform = "rotate(180deg)";
      }
    });
  });
}

/* ==========================================================================
   4. CITIZENSHIP ROADMAP (TIMELINE) INTERACTION
   ========================================================================== */
function initTimelineInteractivity() {
  const timelineItems = document.querySelectorAll(".timeline-item");
  const detailBoxTitle = document.getElementById("timelineDetailTitle");
  const detailBoxDesc = document.getElementById("timelineDetailDesc");
  const detailBoxBadge = document.getElementById("timelineDetailBadge");

  const timelineDetails = {
    step1: {
      title: "Adım 1: Uygunluk Analizi & Hedef Portföy Eşleştirmesi",
      desc: "Yatırımcının bütçe, vatandaşlık takvimi ve risk tercihine göre portföy havuzu önce bölge bazında süzgeçten geçirilir: Çankaya diplomatik kuşağı, Oran–Koru–Çayyolu getiri hattı veya kentsel dönüşüm bölgeleri. Ardından hukuki incelemeden geçmiş mülkler listelenir.",
      badge: "Süre: 1 - 3 Gün | Hukuki Ön Denetim"
    },
    step2: {
      title: "Adım 2: Stratejik Portföy Seçimi & Ekspertiz Onayı",
      desc: "Seçilen gayrimenkuller için Sermaye Piyasası Kurulu (SPK) onaylı bağımsız gayrimenkul değerleme raporu alınır. Gerçek değer ile tapu beyan değerinin $400.000+ kuralıyla tam uyumu belgelenir.",
      badge: "Süre: 3 - 5 Gün | SPK Onaylı Değerleme"
    },
    step3: {
      title: "Adım 3: Yasal Süreç, Döviz Alım Belgesi (DAB) & Tapu Transferi",
      desc: "Yatırım tutarı Merkez Bankası kurundan Türk Lirası'na çevrilerek resmi Döviz Alım Belgesi (DAB) düzenlenir. Tapu devri ve 3 yıl satılamaz şerhi işlemleri uzman avukat ekibimizce vekaleten tamamlanır.",
      badge: "Süre: 2 - 4 Gün | Blokajsız Güvenli İşlem"
    },
    step4: {
      title: "Adım 4: Uygunluk Belgesi & Biyometrik Vatandaşlık Başvurusu",
      desc: "Tapu Kadastro Genel Müdürlüğü'nden Uygunluk Belgesi alınır. Yatırımcı, eşi ve 18 yaş altı çocukları için istisnai vatandaşlık ve kısa dönem oturum izni başvurusu tek oturumda yapılır.",
      badge: "Süre: 2 - 3 Hafta | Aile Kapsamlı Başvuru"
    },
    step5: {
      title: "Adım 5: Türk Pasaportu Teslimi & VIP Varlık Yönetimi",
      desc: "Cumhurbaşkanlığı kararı ve nüfus tescilinin ardından çipli Türk Pasaportları ve Kimlik Kartları yatırımcının adresine teslim edilir. Satın alınan mülkler için VIP kira veya varlık yönetimi hizmetimiz devreye girer.",
      badge: "Süre: 3 - 4 Ay | Pasaport Teslimi & Getiri Yönetimi"
    }
  };

  timelineItems.forEach((item, index) => {
    item.addEventListener("click", () => {
      timelineItems.forEach(el => el.classList.remove("active", "border-champagne", "bg-navy-light/90"));
      timelineItems.forEach(el => el.classList.add("border-slate-700/50", "bg-navy-dark/60"));

      item.classList.add("active", "border-champagne", "bg-navy-light/90");
      item.classList.remove("border-slate-700/50", "bg-navy-dark/60");

      const stepKey = item.getAttribute("data-step") || `step${index + 1}`;
      const data = timelineDetails[stepKey];
      if (data && detailBoxTitle) {
        // Smooth fade out & in
        const container = detailBoxTitle.parentElement;
        container.style.opacity = 0;
        setTimeout(() => {
          detailBoxTitle.textContent = data.title;
          detailBoxDesc.textContent = data.desc;
          if (detailBoxBadge) detailBoxBadge.textContent = data.badge;
          container.style.opacity = 1;
        }, 200);
      }
    });
  });
}

/* ==========================================================================
   5. GATEKEEPING FORM (ELEME FORMU & VIP PROFIL SKORLAMA)
   ========================================================================== */
function initGatekeepingForm() {
  const form = document.getElementById("gatekeepingForm") || document.forms["ozel-portfoy"];
  const scoreBadge = document.getElementById("liveProfileScore");
  const dropdown1 = document.getElementById("yatirimHedefi");
  const dropdown2 = document.getElementById("yatirimZamanlamasi");
  const dropdown3 = document.getElementById("yatirimHacmi");

  // Live Score Calculation
  const updateProfileScore = () => {
    let score = 50; // Base baseline score

    if (dropdown1 && dropdown1.value) {
      if (dropdown1.value.includes("Vatandaşlık")) score += 20;
      else if (dropdown1.value.includes("Ticari") || dropdown1.value.includes("Portföy")) score += 15;
      else score += 10;
    }

    if (dropdown2 && dropdown2.value) {
      if (dropdown2.value.includes("Hemen")) score += 20;
      else if (dropdown2.value.includes("1-3 Ay")) score += 15;
      else score += 5;
    }

    if (dropdown3 && dropdown3.value) {
      if (dropdown3.value.includes("3.000.000+")) score += 30;
      else if (dropdown3.value.includes("1.000.000")) score += 20;
      else if (dropdown3.value.includes("400.000")) score += 15;
    }

    if (scoreBadge) {
      scoreBadge.textContent = `%${Math.min(score, 99)} VIP Eşleşme Skoru`;
      if (score >= 85) {
        scoreBadge.className = "px-3 py-1 rounded-full text-xs font-semibold bg-[#D4AF37]/20 border border-[#D4AF37] text-[#D4AF37] animate-pulse";
      } else {
        scoreBadge.className = "px-3 py-1 rounded-full text-xs font-semibold bg-slate-800 border border-slate-600 text-slate-300";
      }
    }
  };

  [dropdown1, dropdown2, dropdown3].forEach(el => {
    if (el) el.addEventListener("change", updateProfileScore);
  });

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const fullName = document.getElementById("fullName")?.value?.trim();
      const contactInfo = document.getElementById("contactInfo")?.value?.trim();
      const phoneNo = document.getElementById("phoneNo")?.value?.trim();

      if (!fullName || !contactInfo || !phoneNo) {
        const msg = window.currentLang === "en" ? "Please fill in all mandatory contact fields." :
                    window.currentLang === "ru" ? "Пожалуйста, заполните все обязательные контактные поля." :
                    window.currentLang === "zh" ? "请填写所有必填的联系信息栏。" : "Lütfen tüm zorunlu iletişim alanlarını doldurunuz.";
        showLuxuryToast(msg, "red");
        return;
      }

      if (!dropdown1?.value || !dropdown2?.value || !dropdown3?.value) {
        const msg = window.currentLang === "en" ? "Please select investment goal, timing, and volume." :
                    window.currentLang === "ru" ? "Пожалуйста, выберите цель инвестирования, сроки и объем." :
                    window.currentLang === "zh" ? "请选择投资目标、时间安排及投资规模。" : "Lütfen yatırım hedefi, zamanlaması ve hacmi seçimlerini yapınız.";
        showLuxuryToast(msg, "red");
        return;
      }

      const kvkkChecked = document.getElementById("kvkkCheck")?.checked;
      const ndaChecked = document.getElementById("ndaCheck")?.checked;
      const cookieChecked = document.getElementById("cookieCheck")?.checked;

      if (!kvkkChecked || !ndaChecked || !cookieChecked) {
        const msg = window.currentLang === "en" ? "Please check all required legal agreements (KVKK, NDA, Cookies)." :
                    window.currentLang === "ru" ? "Пожалуйста, отметьте все юридические соглашения (KVKK, NDA, Cookies)." :
                    window.currentLang === "zh" ? "请勾选所有相关的法律协议确认框（KVKK, NDA, Cookies）。" : "Lütfen tüm yasal onay kutucuklarını (KVKK, NDA, Çerez) işaretleyiniz.";
        showLuxuryToast(msg, "red");
        return;
      }

      // Show loading spinner on button
      const submitBtn = form.querySelector("button[type='submit']");
      const originalBtnText = submitBtn.innerHTML;
      submitBtn.disabled = true;
      const loadingText = window.currentLang === "en" ? "Analyzing & Processing..." :
                          window.currentLang === "ru" ? "Анализ и предварительная оценка..." :
                          window.currentLang === "zh" ? "系统正在分析及初步评估中..." : "Analiz & Ön Değerlendirme Yapılıyor...";
      submitBtn.innerHTML = `<i class="fas fa-spinner fa-spin mr-2"></i> ${loadingText}`;

      // Netlify Forms. "Alındı" yalnız sunucu kabul ederse gösterilir.
      const formData = new FormData(form);
      clearFormError(form);

      fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(formData).toString()
      }).then(res => {
        if (!res.ok) throw new Error("HTTP " + res.status);
        setTimeout(() => {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalBtnText;
          form.reset();
          updateProfileScore();
          openSuccessModal(fullName, dropdown1.value, dropdown3.value);
        }, 1200);
      }).catch(err => {
        console.warn("[ComertAli Form] gönderilemedi:", err);
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnText;
        showFormError(form);
      });
    });
  }
}

function openSuccessModal(name, goal, volume) {
  const modal = document.getElementById("gatekeepingSuccessModal");
  const nameEl = document.getElementById("successModalName");
  const detailsEl = document.getElementById("successModalDetails");

  if (nameEl) {
    if (window.currentLang === "en") nameEl.textContent = `Dear ${name || "Investor"}, Your Request Has Been Received.`;
    else if (window.currentLang === "ru") nameEl.textContent = `Уважаемый(ая) ${name || "Инвестор"}, ваш запрос принят.`;
    else if (window.currentLang === "zh") nameEl.textContent = `尊敬的 ${name || "投资者"}，您的具体申请已顺利提交。`;
    else nameEl.textContent = `Sayın ${name || "Yatırımcımız"}, Talebiniz Alınmıştır.`;
  }
  if (detailsEl) {
    if (window.currentLang && window.i18nData && window.i18nData[window.currentLang]?.modal_success_desc) {
      detailsEl.textContent = window.i18nData[window.currentLang].modal_success_desc;
    } else {
      detailsEl.textContent = `Talebiniz kurumsal departmanımıza ulaşmıştır. Ali Cömert Özel Danışmanlık servisi en kısa sürede sizinle iletişime geçecektir.`;
    }
  }

  if (modal) {
    modal.classList.remove("hidden");
    modal.classList.add("flex");
    document.body.style.overflow = "hidden";
  }
}

window.closeSuccessModal = function() {
  const modal = document.getElementById("gatekeepingSuccessModal");
  if (modal) {
    modal.classList.add("hidden");
    modal.classList.remove("flex");
    document.body.style.overflow = "";
  }
};

/* ==========================================================================
   5B. MÜLK DEĞERLENDİRME MODALI (NETLIFY FORMS: "mulk-degerleme")
   ========================================================================== */
window.openValuationModal = function() {
  const modal = document.getElementById("valuationModal");
  if (modal) {
    modal.classList.remove("hidden");
    modal.classList.add("flex");
    document.body.style.overflow = "hidden";
  }
};

window.closeValuationModal = function() {
  const modal = document.getElementById("valuationModal");
  if (modal) {
    modal.classList.add("hidden");
    modal.classList.remove("flex");
    document.body.style.overflow = "";
  }
};

window.closeValuationSuccessModal = function() {
  const modal = document.getElementById("valuationSuccessModal");
  if (modal) {
    modal.classList.add("hidden");
    modal.classList.remove("flex");
    document.body.style.overflow = "";
  }
};

document.addEventListener("keydown", e => {
  if (e.key !== "Escape") return;
  window.closeValuationModal();
  window.closeValuationSuccessModal();
});

function initValuationForm() {
  const form = document.getElementById("valuationForm");
  if (!form) return;

  form.addEventListener("submit", e => {
    e.preventDefault();

    const kvkkChecked = document.getElementById("valKvkkCheck")?.checked;
    if (!kvkkChecked) {
      showLuxuryToast("Lütfen KVKK Aydınlatma Metni onay kutucuğunu işaretleyiniz.", "red");
      return;
    }

    const submitBtn = form.querySelector("button[type='submit']");
    const originalBtnText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = `<i class="fas fa-spinner fa-spin mr-2"></i> Gönderiliyor...`;

    const formData = new FormData(form);
    clearFormError(form);

    fetch("/", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams(formData).toString()
    }).then(res => {
      if (!res.ok) throw new Error("HTTP " + res.status);
      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnText;
        form.reset();
        window.closeValuationModal();
        const successModal = document.getElementById("valuationSuccessModal");
        if (successModal) {
          successModal.classList.remove("hidden");
          successModal.classList.add("flex");
          document.body.style.overflow = "hidden";
        }
      }, 900);
    }).catch(err => {
      console.warn("[ComertAli Form] gönderilemedi:", err);
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalBtnText;
      showFormError(form);
    });
  });
}

/* Form iletilemezse talep kaybolmasın: WhatsApp ve telefon seçeneği göster. */
function clearFormError(form) {
  form.querySelector("[data-form-error]")?.remove();
}

function showFormError(form) {
  clearFormError(form);
  const en = window.currentLang === "en" || (document.documentElement.lang || "").startsWith("en");
  const message = en ? "Hello, I tried to reach you through the form on your website."
                     : "Merhaba, sitenizdeki formdan size ulaşmak istedim.";
  const box = document.createElement("div");
  box.setAttribute("data-form-error", "");
  box.setAttribute("role", "alert");
  box.className = "mt-4 p-4 rounded-lg border border-amber-500 text-sm text-center leading-relaxed";
  box.innerHTML = `
    <p class="font-semibold">${en ? "Your request could not be sent." : "Talebiniz iletilemedi."}</p>
    <p class="mt-1">
      <a class="underline font-semibold" href="https://wa.me/905322384039?text=${encodeURIComponent(message)}" target="_blank" rel="noopener">${en ? "Message us on WhatsApp" : "WhatsApp'tan yazın"}</a>
      ${en ? "or call" : "veya arayın:"}
      <a class="underline font-semibold" href="tel:+905322384039">0532 238 40 39</a>
    </p>`;
  form.appendChild(box);
  box.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

/* ==========================================================================
   6. MOBILE NAVIGATION & LUXURY TOAST NOTIFICATIONS
   ========================================================================== */
function initMobileNavigation() {
  const menuBtn = document.getElementById("mobileMenuBtn");
  const closeBtn = document.getElementById("closeMobileMenu");
  const drawer = document.getElementById("mobileMenuDrawer");
  const links = drawer?.querySelectorAll("a");

  if (menuBtn && drawer) {
    menuBtn.addEventListener("click", () => {
      drawer.classList.remove("translate-x-full");
      document.body.style.overflow = "hidden";
    });
  }

  if (closeBtn && drawer) {
    closeBtn.addEventListener("click", () => {
      drawer.classList.add("translate-x-full");
      document.body.style.overflow = "";
    });
  }

  links?.forEach(link => {
    link.addEventListener("click", () => {
      drawer.classList.add("translate-x-full");
      document.body.style.overflow = "";
    });
  });
}

function initCheckboxValidation() {
  const kvkk = document.getElementById("kvkkCheck");
  const nda = document.getElementById("ndaCheck");
  const cookie = document.getElementById("cookieCheck");
  const submitBtn = document.getElementById("gatekeepingSubmitBtn");

  if (!submitBtn) return;

  const validate = () => {
    const allChecked = kvkk?.checked && nda?.checked && cookie?.checked;
    submitBtn.disabled = !allChecked;
    if (allChecked) {
      submitBtn.classList.remove("opacity-50", "cursor-not-allowed", "grayscale-[30%]");
      submitBtn.classList.add("hover:scale-[1.02]", "active:scale-[0.98]", "shadow-2xl");
    } else {
      submitBtn.classList.add("opacity-50", "cursor-not-allowed", "grayscale-[30%]");
      submitBtn.classList.remove("hover:scale-[1.02]", "active:scale-[0.98]", "shadow-2xl");
    }
  };

  [kvkk, nda, cookie].forEach(el => {
    if (el) el.addEventListener("change", validate);
  });
  
  validate();
}

function initQrWelcomeScenario() {
  const urlParams = new URLSearchParams(window.location.search);
  const isQr = urlParams.get("qr") === "true";
  const qrModal = document.getElementById("qrWelcomeModal");

  if (isQr && qrModal) {
    qrModal.classList.remove("hidden");
    qrModal.classList.add("flex");
    document.body.style.overflow = "hidden";
  }
}

window.closeQrModal = function() {
  const qrModal = document.getElementById("qrWelcomeModal");
  if (qrModal) {
    qrModal.classList.add("hidden");
    qrModal.classList.remove("flex");
    document.body.style.overflow = "";
  }
};

window.showLuxuryToast = function(message, color = "gold") {
  const toastContainer = document.getElementById("luxuryToastContainer") || createToastContainer();
  const toast = document.createElement("div");
  
  const borderColor = color === "red" ? "border-red-500 text-red-300" : "border-[#D4AF37] text-[#E2E8F0]";
  const icon = color === "red" ? "fa-exclamation-triangle text-red-400" : "fa-check-circle text-[#D4AF37]";
  
  toast.className = `glass-panel-gold px-5 py-3 rounded-xl shadow-2xl flex items-center space-x-3 transition-all duration-500 transform translate-y-4 opacity-0 border ${borderColor}`;
  toast.innerHTML = `
    <i class="fas ${icon} text-lg"></i>
    <span class="text-sm font-medium tracking-wide">${message}</span>
  `;

  toastContainer.appendChild(toast);

  requestAnimationFrame(() => {
    toast.classList.remove("translate-y-4", "opacity-0");
  });

  setTimeout(() => {
    toast.classList.add("translate-y-2", "opacity-0");
    setTimeout(() => toast.remove(), 500);
  }, 4000);
};

function createToastContainer() {
  const container = document.createElement("div");
  container.id = "luxuryToastContainer";
  container.className = "fixed bottom-24 right-6 z-50 flex flex-col space-y-3 pointer-events-none";
  document.body.appendChild(container);
  return container;
}

/* ==========================================================================
   7. LEGAL & NDA HTML MODAL POPUP HANDLER
   ========================================================================== */
window.openLegalModal = function(title, content) {
  const modal = document.getElementById("legalHtmlModal");
  const titleEl = document.getElementById("legalModalTitle");
  const contentEl = document.getElementById("legalModalContent");
  const isEn = window.currentLang === "en";

  // Çağıran taraf hangi dilde link metni geçerse geçsin (TR ya da EN sayfa
  // aynı anahtar kelimelerle çağırır), tipi tespit edip sayfanın diline göre
  // başlık ve içerik gösteriyoruz.
  let type = null;
  if (title) {
    if (title.includes("KVKK")) type = "kvkk";
    else if (title.includes("NDA") || title.includes("Gizlilik")) type = "nda";
    else if (title.includes("Çerez") || title.includes("Cookie")) type = "cookie";
  }

  const LEGAL_TEXT = {
    kvkk: {
      tr: {
        title: "KVKK Aydınlatma Metni",
        body: `<p class="leading-relaxed">6698 sayılı Kişisel Verilerin Korunması Kanunu ('KVKK') kapsamında; tarafıma iletmiş olduğunuz ad, soyad, iletişim numarası, e-posta adresi ve yatırım hedefi (bütçe, zamanlama, lokasyon) bilgileriniz veri sorumlusu sıfatıyla Ali Cömert tarafından işlenmektedir. Bu veriler; nitelikli gayrimenkul eşleştirmelerinin yapılması, tarafınıza sunulacak özel (off-market) portföylerin güvenliğinin sağlanması, vatandaşlık (Citizenship) süreçlerinin yasal takibi ve iletişim faaliyetlerinin yürütülmesi amaçlarıyla sınırlı olarak kullanılmaktadır. Verileriniz, yasal zorunluluklar veya vatandaşlık işlemleri kapsamında yetkili kamu kurumları ve hukuki iş ortaklarımız haricinde hiçbir üçüncü şahısla paylaşılmayacaktır. Formu onaylayarak, verilerinizin bu kapsamda işlenmesine açık rıza göstermektesiniz.</p>`
      },
      en: {
        title: "Data Protection Notice (KVKK)",
        body: `<p class="leading-relaxed">Under Turkish Law No. 6698 on the Protection of Personal Data ('KVKK'), the personal data you provide — including your name, contact number, email address and investment objectives (budget, timing, location) — is processed by Ali Cömert as the data controller. This data is used solely for qualified real estate matching, securing the off-market portfolios presented to you, the legal follow-up of citizenship processes, and related communication activities. Your data will not be shared with any third party other than authorized public institutions and legal partners required by law or citizenship procedures. By submitting this form, you explicitly consent to the processing of your data for these purposes.</p>`
      }
    },
    nda: {
      tr: {
        title: "Gizlilik Sözleşmesi (NDA)",
        body: `<p class="leading-relaxed">İşbu form aracılığıyla 'Özel Portföy' erişimi talep eden yatırımcı, kendisine Ali Cömert tarafından sunulacak olan tüm gayrimenkul bilgilerinin (mülk konumları, mal sahibi kimlikleri, kat planları, finansal analizler, tapu kayıtları) 'Ticari Sır' niteliğinde olduğunu gayrikabili rücu kabul ve taahhüt eder. Yatırımcı, elde ettiği bu verileri kopyalayamaz, ekran görüntüsü alamaz, üçüncü kişi veya rakip firmalarla paylaşamaz ve mülk sahiplerine veya aracılarına Ali Cömert'in yazılı izni olmadan ulaşamaz. Bu gizlilik ihlalinden doğacak her türlü maddi/manevi zararın tazmini yatırımcının sorumluluğundadır. Formu onaylayarak bu gizlilik şartlarını kabul etmiş sayılırsınız.</p>`
      },
      en: {
        title: "Non-Disclosure Agreement (NDA)",
        body: `<p class="leading-relaxed">By submitting this form to request access to the 'Private Portfolio', the investor irrevocably acknowledges and undertakes that all real estate information provided by Ali Cömert (property locations, owner identities, floor plans, financial analyses, title deed records) constitutes a 'Trade Secret'. The investor may not copy, screenshot, or share this data with third parties or competing firms, and may not contact property owners or their representatives without Ali Cömert's written permission. The investor is liable for any material or moral damages arising from a breach of this confidentiality. By submitting the form, you are deemed to have accepted these confidentiality terms.</p>`
      }
    },
    cookie: {
      tr: {
        title: "Çerez Politikası",
        body: `<p class="leading-relaxed">comertali.com, onay tercihinizi tarayıcınızda saklar; bu kayıt sitenin çalışması için kullanılır. Ziyaret istatistiği için Google Analytics çerezleri (_ga) yalnızca siz “Kabul et” derseniz yazılır; reddederseniz site aynı şekilde çalışır. Bu durumda reklam ve kişiselleştirme amaçlı kullanım kapalıdır. Tercihinizi sayfa altındaki “Çerez ayarları” bağlantısından her zaman değiştirebilirsiniz. Videolar yalnızca siz oynatınca Instagram veya YouTube'dan yüklenir ve bu hizmetler kendi çerezlerini kullanabilir.</p>`
      },
      en: {
        title: "Cookie Policy",
        body: `<p class="leading-relaxed">comertali.com keeps your consent choice in your browser; this record is used to run the site. Google Analytics cookies (_ga) for visit statistics are set only if you choose “Accept”; if you decline, the site works the same. Advertising and personalisation use is switched off. You can change your choice at any time with the “Cookie settings” link at the bottom of the page. Videos load from Instagram or YouTube only when you play them, and those services may set their own cookies.</p>`
      }
    }
  };

  const entry = type ? LEGAL_TEXT[type][isEn ? "en" : "tr"] : null;
  const finalTitle = entry ? entry.title : title;
  const finalContent = content || (entry ? entry.body : null);

  if (titleEl) titleEl.textContent = finalTitle;
  if (contentEl) {
    contentEl.innerHTML = finalContent || (isEn
      ? `<p>All strategic data shared within Ali CÖMERT Private Real Estate & Citizenship Advisory is protected to the highest privacy (NDA) and KVKK standards.</p>`
      : `<p>Ali CÖMERT Özel Gayrimenkul & Vatandaşlık Danışmanlığı bünyesinde paylaşılan tüm stratejik veriler, yüksek mahremiyet (NDA) ve KVKK standartlarında korunur.</p>`);
  }

  if (modal) {
    modal.classList.remove("hidden");
    modal.classList.add("flex");
    document.body.style.overflow = "hidden";
  }
};

window.closeLegalModal = function() {
  const modal = document.getElementById("legalHtmlModal");
  if (modal) {
    modal.classList.add("hidden");
    modal.classList.remove("flex");
    document.body.style.overflow = "";
  }
};

/* ==========================================================================
   GDOS ANALYTICS — GA4 Event Tracking
   Tracks every meaningful user interaction for conversion measurement.
   All events respect user privacy — no PII is sent to GA4.
   Replace G-XXXXXXXXXX in index.html with your real Measurement ID to activate.
   ========================================================================== */
function initGA4Events() {
  // Guard: only run if GA4 is loaded
  if (typeof gtag !== 'function') return;

  // Helper: fire a GA4 event safely
  function track(eventName, params = {}) {
    try {
      gtag('event', eventName, {
        event_category: 'GDOS',
        ...params
      });
    } catch(e) {
      // Silently fail if gtag is not ready
    }
  }

  // ---- 1. PORTFOLIO ACCESS FORM SUBMIT ----
  // Fires when the gatekeeping form is successfully submitted
  const gatekeepingForm = document.querySelector('form[name="portfolio-access"], form[name="vip-access"], #gatekeeping form');
  if (gatekeepingForm) {
    gatekeepingForm.addEventListener('submit', () => {
      track('portfolio_access_request', {
        event_label: 'Gatekeeping Form Submit',
        value: 1
      });
    });
  }

  // ---- 2. WHATSAPP CLICKS ----
  document.querySelectorAll('a[href*="wa.me"]').forEach(el => {
    el.addEventListener('click', () => {
      track('whatsapp_click', {
        event_label: 'WhatsApp Direct Contact',
        value: 1
      });
    });
  });

  // ---- 3. PHONE CLICKS ----
  document.querySelectorAll('a[href^="tel:"]').forEach(el => {
    el.addEventListener('click', () => {
      track('phone_click', {
        event_label: 'Phone Direct Call',
        value: 1
      });
    });
  });

  // ---- 5. TANITIM VİDEOSU AÇILDI ----
  const videoBtn = document.querySelector('[onclick*="videoPlayer"]');
  if (videoBtn) {
    videoBtn.addEventListener('click', () => {
      track('vision_video_play', {
        event_label: 'Tanıtım Videosu Açıldı',
        value: 1
      });
    });
  }

  // ---- 6. FAQ EXPAND ----
  document.querySelectorAll('.faq-toggle-btn').forEach((btn, index) => {
    btn.addEventListener('click', () => {
      const question = btn.querySelector('span')?.textContent?.trim()?.substring(0, 60) || `FAQ ${index + 1}`;
      track('faq_expand', {
        event_label: question,
        event_category: 'Knowledge Engagement'
      });
    });
  });

  // ---- 7. PORTFOLIO CARD CTA CLICKS ----
  document.querySelectorAll('#portfolio-showcase a[href*="gatekeeping"]').forEach((el, index) => {
    el.addEventListener('click', () => {
      track('portfolio_card_click', {
        event_label: `Portfolio Card ${index + 1}`,
        value: 1
      });
    });
  });

  // ---- 8. HERO PRIMARY CTA ----
  const heroCta = document.querySelector('#hero a[href*="gatekeeping"].btn-gold-pulse');
  if (heroCta) {
    heroCta.addEventListener('click', () => {
      track('hero_cta_click', {
        event_label: 'Hero Gold Button — Ozel Portfoye Erisin',
        value: 2
      });
    });
  }

  // ---- 9. LINKEDIN CLICK ----
  document.querySelectorAll('a[href*="linkedin.com"]').forEach(el => {
    el.addEventListener('click', () => {
      track('linkedin_click', {
        event_label: 'LinkedIn Profile Visit'
      });
    });
  });

  // ---- 10. TRUEMAX REFERRAL ----
  document.querySelectorAll('a[href*="truemaxgayrimenkul.com"]').forEach(el => {
    el.addEventListener('click', () => {
      track('truemax_referral_click', {
        event_label: 'TrueMax Portfolio Referral'
      });
    });
  });

  // ---- 11. SCROLL DEPTH (25% / 50% / 75% / 100%) ----
  const scrollMilestones = new Set();
  window.addEventListener('scroll', () => {
    const scrollPct = Math.round(
      (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100
    );
    [25, 50, 75, 100].forEach(milestone => {
      if (scrollPct >= milestone && !scrollMilestones.has(milestone)) {
        scrollMilestones.add(milestone);
        track('scroll_depth', {
          event_label: `Scroll ${milestone}%`,
          event_category: 'Engagement'
        });
      }
    });
  }, { passive: true });
}

/* ==========================================================================
   12. CMS-DRIVEN CONTENT: ÖZEL PORTFÖY KARTLARI (content/portfolio.json)
   Decap CMS panelinden düzenlenir; dosya bulunamazsa mevcut statik metinler
   olduğu gibi kalır (progressive enhancement, sayfa asla boş kalmaz).
   ========================================================================== */
function initPortfolioCMS() {
  const cards = document.querySelectorAll("#portfolioCardsGrid .portfolio-card");
  if (!cards.length) return;

  const isEn = window.currentLang === "en";

  fetch("/content/portfolio.json")
    .then(res => (res.ok ? res.json() : Promise.reject(res.status)))
    .then(data => {
      (data.cards || []).forEach((cardData, i) => {
        const card = cards[i];
        if (!card) return;
        ["badge", "title", "description", "image"].forEach(field => {
          const el = card.querySelector(`[data-field="${field}"]`);
          if (!el) return;
          // EN sayfada _en alanı varsa onu kullan; yoksa statik İngilizce
          // varsayılan metin olduğu gibi kalsın (TR içerikle değişmesin).
          const value = isEn && field !== "image" ? cardData[`${field}_en`] : cardData[field];
          if (!value) return;
          if (el.tagName === "IMG") {
            el.src = value;
          } else {
            el.textContent = value;
          }
        });
      });
    })
    .catch(() => {
      // content/portfolio.json henüz yok veya erişilemedi — statik içerik kalır.
    });
}

/* ==========================================================================
   13. CANLI PİYASA ŞERİDİ: USD / EUR / Gram Altın (Truncgil Finans API)
   API'ye ulaşılamazsa şerit gizli kalır, sayfa bozulmaz.
   ========================================================================== */
function initFxTicker() {
  const ticker = document.getElementById("fxTicker");
  if (!ticker) return;

  const fmt = n => n.toLocaleString("tr-TR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  fetch("https://finans.truncgil.com/v4/today.json")
    .then(res => (res.ok ? res.json() : Promise.reject(res.status)))
    .then(data => {
      const usd = data.USD?.Selling;
      const eur = data.EUR?.Selling;
      const gold = data.GRA?.Selling;
      if (!usd || !eur || !gold) return;

      document.getElementById("fxUsd").textContent = fmt(usd) + " TL";
      document.getElementById("fxEur").textContent = fmt(eur) + " TL";
      document.getElementById("fxGold").textContent = fmt(gold) + " TL";

      // Sağlayıcının kendi zaman damgası güvenilir değil (saat dilimi/önbellek kaymaları görüldü);
      // bu yüzden verinin bu cihazda ne zaman çekildiğini, İstanbul saatiyle gösteriyoruz.
      const isEn = window.currentLang === "en";
      const now = new Date();
      const saat = now.toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit", timeZone: "Europe/Istanbul" });
      const gun = new Intl.DateTimeFormat("en-US", { weekday: "short", timeZone: "Europe/Istanbul" }).format(now);
      const hafta_sonu = gun === "Sat" || gun === "Sun";
      const label = isEn ? "Last checked" : "Son kontrol";
      const kapali = isEn ? " · markets closed, last quotes" : " · piyasa kapalı, son değerler";
      const el = document.getElementById("fxUpdated");
      el.textContent = `${label}: ${saat} (TSİ)${hafta_sonu ? kapali : ""}`;
      const not = isEn ? "Source: Truncgil Finans. Indicative rates, not investment advice." : "Kaynak: Truncgil Finans. Gösterge niteliğindedir, yatırım tavsiyesi değildir.";
      ticker.title = not;
      el.title = not;

      ticker.classList.remove("hidden");
      ticker.classList.add("flex");
    })
    .catch(() => {
      // Kur verisine ulaşılamadı — şerit gizli kalır.
    });
}

/* ==========================================================================
   14. VİDEO GALERİSİ: content/videos.json (Decap CMS'ten yönetilir)
   Liste boşsa veya dosyaya erişilemezse bölüm gizli kalır.
   ========================================================================== */
function extractYouTubeId(url) {
  if (typeof url !== "string") return null;
  const match = url.match(/(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
  return match ? match[1] : null;
}

function extractInstagramId(url) {
  if (typeof url !== "string") return null;
  const match = url.match(/instagram\.com\/(?:reels?|p|tv)\/([A-Za-z0-9_-]+)/);
  return match ? match[1] : null;
}

const GALLERY_MAX_ITEMS = 6;

function initVideoGallery() {
  const section = document.getElementById("video-gallery");
  const grid = document.getElementById("videoGalleryGrid");
  if (!section || !grid) return;

  const isEn = window.currentLang === "en";
  const escapeAttr = s => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

  fetch("/content/videos.json")
    .then(res => (res.ok ? res.json() : Promise.reject(res.status)))
    .then(data => {
      const videos = (data.videos || [])
        .map(v => {
          const url = v.url || v.youtube_url;
          const ytId = extractYouTubeId(url);
          const igId = ytId ? null : extractInstagramId(url);
          return { ...v, ytId, igId };
        })
        .filter(v => v.ytId || v.igId || v.page)
        .sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")))
        .slice(0, GALLERY_MAX_ITEMS);
      if (!videos.length) return;

      grid.innerHTML = videos.map(video => {
        // Sitedeki ev turu videosu: kart, videonun oynatıldığı ilan sayfasına götürür.
        if (video.page) {
          const t = escapeAttr(isEn ? (video.title_en || video.title) : video.title);
          return `<a href="${escapeAttr(video.page)}#video" class="glass-panel rounded-3xl overflow-hidden border border-champagne/50 hover:border-champagne transition-all duration-300 text-left group block">
            <div class="relative aspect-video bg-navy-dark overflow-hidden"><img src="${escapeAttr(video.thumbnail)}" alt="${t}" class="w-full h-full object-cover" loading="lazy" />
            <span class="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-navy-dark/85 border border-champagne/40 text-[10px] font-bold text-champagne"><i class="fas fa-house mr-1.5"></i>${isEn ? "House tour" : "Ev turu"}</span>
            <span class="absolute inset-0 m-auto w-14 h-14 rounded-full bg-champagne/90 text-navy-dark flex items-center justify-center"><i class="fas fa-play ml-0.5"></i></span></div>
            <div class="p-5"><h3 class="text-sm font-bold text-titanium leading-snug">${t}</h3><p class="text-xs text-titanium-muted mt-2">${escapeAttr(isEn ? (video.description_en || "") : (video.description || ""))}</p></div></a>`;
        }
        const isIg = Boolean(video.igId);
        // EN sayfada _en alanı yoksa TR metni göstermek yerine nötr bir başlık kullanıyoruz.
        const rawTitle = isEn ? (video.title_en || (isIg ? "Instagram Reel" : "Video")) : (video.title || "Video");
        const rawDesc = isEn ? (video.description_en || "") : (video.description || "");
        const title = escapeAttr(rawTitle);
        const desc = escapeAttr(rawDesc);
        const thumb = isIg
          ? (video.thumbnail || "")
          : `https://img.youtube.com/vi/${video.ytId}/hqdefault.jpg`;
        const onclick = isIg
          ? `window.openInstagramModal('${video.igId}')`
          : `window.openYoutubeModal('${video.ytId}')`;
        const thumbHtml = thumb
          ? `<img src="${escapeAttr(thumb)}" alt="${title}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />`
          : `<div class="w-full h-full flex items-center justify-center text-champagne/40 text-4xl"><i class="fab fa-instagram"></i></div>`;
        const badge = isIg
          ? `<span class="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-navy-dark/85 border border-champagne/40 text-[10px] font-bold text-champagne flex items-center"><i class="fab fa-instagram mr-1.5"></i>Reel</span>`
          : "";
        // Telifli müzik nedeniyle Instagram'ın sitede oynatmaya izin vermediği Reel'ler
        // (videos.json'da external: true): oynatıcı modalı yerine doğrudan Instagram yeni sekmede açılır.
        const isExternal = isIg && Boolean(video.external);
        const cardClass = "glass-panel rounded-3xl overflow-hidden border border-slate-700/60 hover:border-champagne/60 transition-all duration-300 text-left group block";
        const openTag = isExternal
          ? `<a href="${escapeAttr(video.url || video.youtube_url)}" target="_blank" rel="noopener" class="${cardClass}">`
          : `<button type="button" onclick="${onclick}" class="${cardClass}">`;
        const closeTag = isExternal ? "</a>" : "</button>";
        const icon = isExternal ? "fa-arrow-up-right-from-square text-lg" : "fa-play ml-0.5";
        const externalPill = isExternal
          ? `<span class="absolute bottom-3 left-3 px-2.5 py-1 rounded-full bg-navy-dark/85 border border-champagne/40 text-[10px] font-bold text-titanium">${isEn ? "Watch on Instagram" : "Instagram'da izle"}</span>`
          : "";
        return `
          ${openTag}
            <div class="relative aspect-video bg-navy-dark overflow-hidden">
              ${thumbHtml}
              ${badge}
              ${externalPill}
              <div class="absolute inset-0 bg-navy-dark/30 group-hover:bg-navy-dark/10 transition-colors flex items-center justify-center">
                <span class="w-14 h-14 rounded-full bg-champagne/90 text-navy-dark flex items-center justify-center text-xl shadow-xl group-hover:scale-110 transition-transform duration-300">
                  <i class="fas ${icon}"></i>
                </span>
              </div>
            </div>
            <div class="p-5">
              <h3 class="font-cinzel text-sm sm:text-base font-bold text-titanium">${title}</h3>
              ${desc ? `<p class="text-xs text-titanium-muted mt-1.5 leading-relaxed font-sans">${desc}</p>` : ""}
            </div>
          ${closeTag}
        `;
      }).join("");

      section.classList.remove("hidden");
    })
    .catch(() => {
      // content/videos.json henüz yok veya erişilemedi — bölüm gizli kalır.
    });
}

// Instagram oynatıcısı dikey (9:16) olduğu için kartı daraltıp yüksekliği ekrana göre veriyoruz;
// iframe yalnızca tıklanınca yüklenir, böylece ziyaretçi tıklamadan Meta'ya istek gitmez.
function openVideoModal(src, portrait) {
  const modal = document.getElementById("youtubeModal");
  const frame = document.getElementById("youtubeModalFrame");
  const card = document.getElementById("youtubeModalCard");
  const wrap = document.getElementById("youtubeModalWrap");
  if (!modal || !frame) return;
  if (card && wrap) {
    card.classList.toggle("max-w-3xl", !portrait);
    card.classList.toggle("max-w-md", portrait);
    wrap.classList.toggle("aspect-video", !portrait);
    wrap.style.height = portrait ? "min(75vh, 720px)" : "";
  }
  frame.src = src;
  modal.classList.remove("hidden");
  modal.classList.add("flex");
  document.body.style.overflow = "hidden";
}

window.openYoutubeModal = function(videoId) {
  openVideoModal(`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`, false);
};

window.openInstagramModal = function(reelId) {
  openVideoModal(`https://www.instagram.com/reel/${reelId}/embed/`, true);
};

window.closeYoutubeModal = function() {
  const modal = document.getElementById("youtubeModal");
  const frame = document.getElementById("youtubeModalFrame");
  if (modal) {
    modal.classList.add("hidden");
    modal.classList.remove("flex");
    document.body.style.overflow = "";
  }
  if (frame) frame.src = "";
};

document.addEventListener("keydown", e => {
  if (e.key === "Escape") window.closeYoutubeModal();
});
