/**
 * "Rehbere Ekle": a[data-vcard] bağlantıları hazır .vcf dosyasını açar
 * (iPhone'da doğrudan kişi kartı görünür, Android'de inen dosya Kişiler ile açılır).
 * Bu betik yalnızca tıklamayı ölçer ve uygulama içi tarayıcılarda yol gösterir.
 */
(function () {
  function hint(text) {
    var old = document.getElementById("vcardHint");
    if (old) old.parentNode.removeChild(old);
    var n = document.createElement("div");
    n.id = "vcardHint";
    n.setAttribute("role", "status");
    n.style.cssText = "position:fixed;left:8px;right:8px;top:90px;z-index:95;max-width:480px;margin:0 auto;background:#0b1024;color:#E2E8F0;border:1px solid #D4AF37;border-radius:14px;padding:12px 14px;font:13px/1.45 Inter,system-ui,sans-serif;box-shadow:0 12px 40px rgba(0,0,0,.6)";
    n.textContent = text;
    document.body.appendChild(n);
    setTimeout(function () { if (n.parentNode) n.parentNode.removeChild(n); }, 9000);
  }

  document.addEventListener("click", function (e) {
    var a = e.target.closest ? e.target.closest("a[data-vcard]") : null;
    if (!a) return;
    if (typeof window.gtag === "function") {
      window.gtag("event", "vcard_download", { page_path: location.pathname });
    }
    // Instagram / Facebook içi tarayıcılar kişi kartını her zaman açamıyor.
    if (/Instagram|FBAN|FBAV/i.test(navigator.userAgent)) {
      var en = (document.documentElement.lang || "").indexOf("en") === 0;
      hint(en
        ? "If the contact card does not open: tap the ⋯ menu and choose “Open in browser”, or save +90 532 238 40 39."
        : "Kişi kartı açılmazsa: ⋯ menüsünden “Tarayıcıda aç” deyin ya da 0532 238 40 39 numarasını kaydedin.");
    }
  }, true);
})();
