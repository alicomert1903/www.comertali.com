/**
 * Hizmetler ve bölgeler: ana sayfadaki bölüm ile alt bölüm aynı listeyi kullanır, böylece birbirini tutar.
 * href: dil köküne göre sayfa; hash: ana sayfadaki bölüm; need: başvuru formunda önceden seçilecek ihtiyaç.
 */
const SERVICES = [
  { icon: "fa-landmark", hash: "portfolio-showcase", tr: { title: "Lüks konut ve malikâne", text: "Herkese açık ilana çıkmayan mülkler dâhil, bütçenize ve gizlilik isteğinize göre." }, en: { title: "Luxury homes and mansions", text: "Matched to your budget and privacy needs, including homes that are not publicly listed." } },
  { icon: "fa-house-chimney", href: { tr: "ankara/incek.html", en: "ankara/incek.html" }, tr: { title: "Villa", text: "İncek, Beytepe, Çayyolu ve Gölbaşı'nda ruhsat, bahçe ve site koşullarına bakarak." }, en: { title: "Villas", text: "In İncek, Beytepe, Çayyolu and Gölbaşı, with permits, gardens and site rules checked." } },
  { icon: "fa-map", href: { tr: "sorular/arsa-alirken-nelere-dikkat-edilmeli.html", en: "questions/buying-land-in-turkey-zoning-checks.html" }, tr: { title: "Arsa alım satımı", text: "İmar durumu, emsal ve kesinti baştan belli olsun, fiyatı ondan sonra konuşalım." }, en: { title: "Land sales", text: "Zoning, floor area ratio and deductions first, price second." } },
  { icon: "fa-building", href: { tr: "ankara/arsa-kat-karsiligi-danismanligi.html", en: "ankara/land-and-flat-for-land-consultancy.html" }, tr: { title: "Kat karşılığı", text: "Teklifleri yalnız orana göre değil, size kalacak dairelere göre karşılaştırma." }, en: { title: "Flat-for-land", text: "Comparing builders' offers by the flats you would keep, not just the percentage." } },
  { icon: "fa-helmet-safety", href: { tr: "sorular/projeden-ev-almak-mantikli-mi.html", en: "questions/buying-off-plan-property-turkey.html" }, tr: { title: "Projeden satış", text: "Ruhsat, teminat ve teslim koşullarını imzadan önce birlikte inceleme." }, en: { title: "Off-plan sales", text: "Permit, guarantee and delivery terms reviewed before you sign." } },
  { icon: "fa-key", hash: "gatekeeping", need: "Kiralamak", tr: { title: "Kiralama", text: "Doğru kira bedeli, uygun kiracı ve eksiksiz sözleşme." }, en: { title: "Lettings", text: "The right rent, a suitable tenant and a complete contract." } },
  { icon: "fa-trowel-bricks", hash: "gatekeeping", need: "Arsamı değerlendirmek", tr: { title: "Arsa üzerine konut ve villa", text: "Arsanıza ne yapılabileceğini ve hangi yolun size kazandıracağını konuşma." }, en: { title: "Building on your land", text: "What can be built on your plot, and which route works best for you." } },
  { icon: "fa-passport", hash: "roadmap", tr: { title: "Yatırım yoluyla vatandaşlık", text: "400.000 dolar şartına uygun mülk seçimi ve sürecin adım adım takibi." }, en: { title: "Citizenship by investment", text: "Property that meets the USD 400,000 requirement, and step-by-step follow-up." } }
];

const DISTRICTS = [
  { name: "Çankaya", tr: "cankaya", en: "cankaya" },
  { name: "Çukurambar ve Söğütözü", nameEn: "Çukurambar and Söğütözü", tr: "cukurambar-sogutozu", en: "cukurambar-sogutozu" },
  { name: "Oran", tr: "oran", en: "oran" },
  { name: "Çayyolu", tr: "cayyolu", en: "cayyolu" },
  { name: "Ümitköy", tr: "umitkoy", en: "umitkoy" },
  { name: "Beytepe", tr: "beytepe", en: "beytepe" },
  { name: "Yaşamkent ve Alacaatlı", nameEn: "Yaşamkent and Alacaatlı", tr: "yasamkent-alacaatli", en: "yasamkent-alacaatli" },
  { name: "İncek", tr: "incek", en: "incek" },
  { name: "Gölbaşı", tr: "golbasi", en: "golbasi" }
];

function resolve(s, lang, rootHref, isHome) {
  if (s.hash) return `${isHome ? "" : rootHref + "index.html"}#${s.hash}`;
  return rootHref + s.href[lang];
}

function renderAreas(lang) {
  const en = lang === "en";
  const cards = SERVICES.map(s => `<a href="${resolve(s, lang, "", true)}"${s.need ? ` data-need="${s.need}"` : ""} class="svc-card"><i class="fas ${s.icon}"></i><span><strong>${s[lang].title}</strong><small>${s[lang].text}</small></span></a>`).join("");
  const pills = DISTRICTS.filter(d => d[lang]).map(d => `<a href="ankara/${d[lang]}.html" class="area-pill">${en && d.nameEn ? d.nameEn : d.name}</a>`).join("");
  return `
  <section id="areas" class="py-16 sm:py-20 border-t">
    <div class="max-w-7xl mx-auto pl-4 pr-16 sm:px-6 lg:px-8">
      <div class="text-center max-w-3xl mx-auto mb-10">
        <span class="text-xs uppercase tracking-widest text-champagne font-bold block mb-2 font-cinzel">${en ? "Services" : "Hizmetler"}</span>
        <h2 class="font-cinzel text-2xl sm:text-4xl font-bold text-titanium tracking-tight">${en ? "What we can do for you" : "Sizin için neler yapıyoruz?"}</h2>
      </div>
      <div class="svc-grid">${cards}</div>
      <h3 class="area-title">${en ? "Districts we work in" : "Çalıştığımız bölgeler"}</h3>
      <div class="area-pills">${pills}<a href="ankara/index.html" class="area-pill area-all">${en ? "Full guide" : "Tüm rehber"}</a></div>
    </div>
  </section>
  `;
}
module.exports = { SERVICES, DISTRICTS, resolve, renderAreas };
