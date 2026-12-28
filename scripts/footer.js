/**
 * Ortak alt bölüm: ana sayfa, araçlar, Ankara Analizi ve üretilen bütün sayfalar aynı bileşeni kullanır.
 * Hizmet ve bölge listeleri ana sayfadaki "Hizmetler" bölümüyle aynı kaynaktan gelir (scripts/services.js).
 *
 * opts: lang, rootHref (dil köküne önek), assetsBase (site köküne önek), isHome, legal (main.js yüklü mü)
 */
const { SERVICES, DISTRICTS, resolve } = require("./services");

const T = {
  tr: {
    tagline: "Ankara Gayrimenkul Danışmanı", name: "Ali Cömert", org: "TrueMax Gayrimenkul bünyesinde",
    services: "Hizmetler", districts: "Bölgeler", tools: "Araçlar ve bilgi", contact: "İletişim",
    all: "Tüm bölge rehberi", hours: "Pazartesi–Cuma 09.00–18.00<br />Cumartesi 09.00–13.30",
    save: "Rehbere Ekle", review: "Google'da değerlendirin", directions: "Yol tarifi",
    address: "Prof. Dr. Ahmet Taner Kışlalı Mah. 2812. Cad. No:43, İLKO Sitesi, Çankaya / Ankara",
    rights: "Tüm hakları saklıdır.", license: "Taşınmaz Ticareti Yetki Belge No: 0607953",
    links: [["ilanlar/index.html", "İlanlarım"], ["sorular/index.html", "Sıkça sorulan sorular"], ["araclar.html", "Hesaplayıcılar"], ["blog/kira-artis-orani-guncel.html", "Güncel kira artış oranı"], ["blog/index.html", "Makaleler"], ["intelligence.html", "Ankara analizi"]],
    legal: ["Gizlilik Sözleşmesi", "KVKK Aydınlatma Metni", "Çerez Politikası"]
  },
  en: {
    tagline: "Ankara Real Estate Advisor", name: "Ali Cömert", org: "Part of TrueMax Real Estate",
    services: "Services", districts: "Districts", tools: "Tools and guides", contact: "Contact",
    all: "Full district guide", hours: "Monday–Friday 09:00–18:00<br />Saturday 09:00–13:30",
    save: "Save to contacts", review: "Review us on Google", directions: "Directions",
    address: "Prof. Dr. Ahmet Taner Kışlalı Mah. 2812. Cad. No:43, İLKO Sitesi, Çankaya / Ankara",
    rights: "All rights reserved.", license: "Real Estate Trade Authorization No: 0607953",
    links: [["index.html#listings", "My listings"], ["questions/index.html", "Frequently asked questions"], ["araclar.html", "Calculators"], ["blog/turkey-rent-increase-rate-current.html", "Current rent increase cap"], ["blog/index.html", "Articles"], ["intelligence.html", "Ankara analysis"]],
    legal: ["Confidentiality Agreement", "Data Protection Notice", "Cookie Policy"]
  }
};
const LEGAL_KEYS = ["Gizlilik Sözleşmesi (NDA)", "KVKK Aydınlatma Metni", "Çerez Politikası"];
const MAPS = "https://www.google.com/maps/search/?api=1&amp;query=Ali+Comert+Danismanlik&amp;query_place_id=ChIJT2XGNcY50xQRwuFy6EhSXk4";
const REVIEW = "https://search.google.com/local/writereview?placeid=ChIJT2XGNcY50xQRwuFy6EhSXk4";
const SOCIAL = [
  ["https://www.instagram.com/alicomert.realestate", "fa-instagram", "Instagram"],
  ["https://www.linkedin.com/in/ali-cömert-27b083380", "fa-linkedin-in", "LinkedIn"],
  ["https://www.youtube.com/@comertali5810", "fa-youtube", "YouTube"],
  ["https://wa.me/905322384039", "fa-whatsapp", "WhatsApp"]
];

function renderSiteFooter({ lang, rootHref = "", assetsBase = "", isHome = false, legal = false }) {
  const t = T[lang];
  const vcf = `${lang === "en" ? "/en" : ""}/ali-comert.vcf`;
  const li = (href, label) => `<li><a href="${href}">${label}</a></li>`;
  const services = SERVICES.map(s => li(resolve(s, lang, rootHref, isHome), s[lang].title)).join("");
  const districts = DISTRICTS.filter(d => d[lang]).map(d => li(`${rootHref}ankara/${d[lang]}.html`, lang === "en" && d.nameEn ? d.nameEn : d.name)).join("");
  const tools = t.links.map(([h, l]) => li(isHome && h.startsWith("index.html#") ? h.slice(10) : rootHref + h, l)).join("");
  const legalHtml = legal
    ? `<div class="ft-legal">${t.legal.map((l, i) => `<button type="button" onclick="window.openLegalModal('${LEGAL_KEYS[i]}', null)">${l}</button>`).join("")}</div>`
    : "";
  return `<footer class="ft">
    <div class="ft-in">
      <div class="ft-top">
        <div><span class="ft-tag">${t.tagline}</span><strong class="ft-name">${t.name}</strong><span class="ft-org">${t.org}</span></div>
        <a href="https://truemaxgayrimenkul.com" target="_blank" rel="noopener" aria-label="TrueMax Gayrimenkul"><img src="${assetsBase}truemax_logo.png" alt="TrueMax Gayrimenkul" loading="lazy" decoding="async" /></a>
      </div>
      <div class="ft-grid">
        <div><h2>${t.services}</h2><ul>${services}</ul></div>
        <div><h2>${t.districts}</h2><ul>${districts}${li(rootHref + "ankara/index.html", t.all)}</ul></div>
        <div><h2>${t.tools}</h2><ul>${tools}</ul></div>
        <div class="ft-contact"><h2>${t.contact}</h2>
          <a href="tel:+905322384039" class="ft-phone">+90 532 238 40 39</a>
          <p>${t.address}</p>
          <p>${t.hours}</p>
          <ul>${li(MAPS, t.directions).replace("<a ", '<a target="_blank" rel="noopener" ')}<li><a href="${vcf}" data-vcard>${t.save}</a></li>${li(REVIEW, t.review).replace("<a ", '<a target="_blank" rel="noopener" ')}</ul>
          <div class="ft-social">${SOCIAL.map(([h, i, l]) => `<a href="${h}" target="_blank" rel="noopener" aria-label="${l}"><i class="fab ${i}"></i></a>`).join("")}</div>
        </div>
      </div>
      <div class="ft-bottom"><p>&copy; 2026 Ali Cömert. ${t.rights}<br />TRUEMAX Gayrimenkul Yatırım A.Ş. · ${t.license}</p>${legalHtml}</div>
    </div>
  </footer>`;
}
module.exports = { renderSiteFooter };
