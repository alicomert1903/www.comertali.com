/**
 * Çerez onayı + Google Analytics yükleyici (tüm sayfalarda <head> içinde).
 * Onay verilmeden Google Analytics HİÇ yüklenmez; reddetmek de kabul etmek kadar kolaydır.
 * Seçim tarayıcıda (localStorage) saklanır, sayfa altındaki "Çerez ayarları" ile değiştirilir.
 */
(function () {
  var GA_ID = "G-9N16G04E0K";
  var KEY = "cc_consent";
  var granted = false;
  var loaded = false;

  window.dataLayer = window.dataLayer || [];
  // Onay yokken çağrılan olaylar kuyruğa bile alınmaz.
  window.gtag = function () { if (granted) window.dataLayer.push(arguments); };

  function read() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }
  function save(v) {
    try { localStorage.setItem(KEY, v); } catch (e) { /* gizli mod: seçim bu ziyaretle sınırlı */ }
  }

  function loadAnalytics() {
    granted = true;
    window["ga-disable-" + GA_ID] = false;
    if (loaded) return;
    loaded = true;
    window.gtag("consent", "default", { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied", analytics_storage: "granted" });
    window.gtag("js", new Date());
    window.gtag("config", GA_ID, { allow_google_signals: false, allow_ad_personalization_signals: false });
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
    document.head.appendChild(s);
  }

  function removeAnalytics() {
    granted = false;
    window["ga-disable-" + GA_ID] = true;
    var host = location.hostname.replace(/^www\./, "");
    document.cookie.split(";").forEach(function (c) {
      var name = c.split("=")[0].trim();
      if (name.indexOf("_ga") !== 0) return;
      ["", "; domain=" + location.hostname, "; domain=." + host].forEach(function (d) {
        document.cookie = name + "=; Max-Age=0; path=/" + d;
      });
    });
  }

  var TEXT = {
    tr: {
      label: "Çerez tercihi",
      msg: "Ziyaretleri saymak için Google Analytics çerezi kullanmak istiyoruz. Reddederseniz site aynı şekilde çalışır.",
      more: "Ayrıntı",
      detail: "Kabul ederseniz Google Analytics tarayıcınıza _ga adlı çerezleri yazar (en fazla 2 yıl) ve hangi sayfaların gezildiği, telefon/WhatsApp düğmelerine basılıp basılmadığı gibi kullanım bilgileri Google'a iletilir. Reklam ve kişiselleştirme amaçlı kullanım kapalıdır. Seçiminiz bu tarayıcıda saklanır; sayfa altındaki “Çerez ayarları” bağlantısından her zaman değiştirebilirsiniz. Videolar yalnızca siz oynatınca Instagram veya YouTube'dan yüklenir ve bu hizmetler kendi çerezlerini kullanabilir.",
      yes: "Kabul et",
      no: "Reddet",
      settings: "Çerez ayarları"
    },
    en: {
      label: "Cookie preference",
      msg: "We would like to use Google Analytics cookies to count visits. If you decline, the site works the same.",
      more: "Details",
      detail: "If you accept, Google Analytics stores cookies named _ga in your browser (up to 2 years) and usage information, such as pages viewed and whether the phone or WhatsApp buttons were tapped, is sent to Google. Advertising and personalisation use is switched off. Your choice is kept in this browser and can be changed at any time with the “Cookie settings” link at the bottom of the page. Videos load from Instagram or YouTube only when you play them, and those services may set their own cookies.",
      yes: "Accept",
      no: "Decline",
      settings: "Cookie settings"
    }
  };

  function lang() {
    return (document.documentElement.lang || "tr").toLowerCase().indexOf("en") === 0 ? "en" : "tr";
  }

  function el(tag, css, text) {
    var n = document.createElement(tag);
    if (css) n.style.cssText = css;
    if (text) n.textContent = text;
    return n;
  }

  function closeBanner() {
    var b = document.getElementById("cookieBanner");
    if (b) b.parentNode.removeChild(b);
  }

  function choose(v) {
    save(v);
    if (v === "granted") loadAnalytics(); else removeAnalytics();
    closeBanner();
  }

  function showBanner() {
    closeBanner();
    var t = TEXT[lang()];
    var box = el("div", "position:fixed;left:8px;right:8px;bottom:8px;z-index:90;max-width:560px;margin:0 auto;max-height:70vh;overflow:auto;background:#0b1024;color:#E2E8F0;border:1px solid rgba(212,175,55,.55);border-radius:16px;box-shadow:0 12px 40px rgba(0,0,0,.6);padding:12px 14px;font:13px/1.45 Inter,system-ui,sans-serif");
    box.id = "cookieBanner";
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-label", t.label);

    var p = el("p", "margin:0 0 10px", t.msg + " ");
    var more = el("button", "background:none;border:0;padding:0;color:#D4AF37;text-decoration:underline;cursor:pointer;font:inherit", t.more);
    more.type = "button";
    var detail = el("p", "display:none;margin:0 0 10px;color:#94A3B8;font-size:12px", t.detail);
    more.addEventListener("click", function () {
      detail.style.display = detail.style.display === "none" ? "block" : "none";
    });
    p.appendChild(more);

    var row = el("div", "display:flex;gap:8px");
    var css = "flex:1;padding:10px 12px;border-radius:10px;border:1px solid #D4AF37;cursor:pointer;font:600 13px Inter,system-ui,sans-serif;";
    var no = el("button", css + "background:transparent;color:#F3E5AB", t.no);
    var yes = el("button", css + "background:#D4AF37;color:#050814", t.yes);
    no.type = yes.type = "button";
    no.setAttribute("data-consent", "denied");
    yes.setAttribute("data-consent", "granted");
    no.addEventListener("click", function () { choose("denied"); });
    yes.addEventListener("click", function () { choose("granted"); });
    row.appendChild(no);
    row.appendChild(yes);

    box.appendChild(p);
    box.appendChild(detail);
    box.appendChild(row);
    document.body.appendChild(box);
  }

  function addSettingsLink() {
    var foot = document.querySelector("footer");
    if (!foot) return;
    var wrap = el("div", "text-align:center;margin-top:16px");
    var b = el("button", "background:none;border:0;color:#94A3B8;text-decoration:underline;cursor:pointer;font:12px Inter,system-ui,sans-serif", TEXT[lang()].settings);
    b.type = "button";
    b.id = "cookieSettings";
    b.addEventListener("click", showBanner);
    wrap.appendChild(b);
    foot.appendChild(wrap);
  }

  var choice = read();
  if (choice === "granted") loadAnalytics();

  function ready() {
    addSettingsLink();
    if (choice !== "granted" && choice !== "denied") showBanner();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", ready);
  else ready();
})();
