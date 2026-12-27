/**
 * İlan sayfaları: content/listings.json -> ilanlar/*.html, ana sayfadaki "İlanlarım" bölümü, sitemap.
 * İlan satılınca/kiralanınca listeden silmek yeterli; sayfası bir sonraki derlemede kaldırılır
 * (Taşınmaz Ticareti mevzuatı: ilan 3 gün içinde yayından kalkmalı).
 */
const fs = require("fs");
const path = require("path");
const { marked } = require("marked");

const ROOT = path.join(__dirname, "..");
const SITE = "https://comertali.com";
const OUT = path.join(ROOT, "ilanlar");
const LICENCE = "0607953";

const img = key => `/assets/images/ilanlar/${key}.jpg`;
const money = (l, lang) => {
  const n = String(l.price).replace(/\B(?=(\d{3})+(?!\d))/g, lang === "en" ? "," : ".");
  const per = l.deal === "kiralik" ? (lang === "en" ? " / month" : " / ay") : "";
  return `${n} TL${per}`;
};
const dealLabel = (l, lang) => l.deal === "kiralik"
  ? (lang === "en" ? "For rent" : "Kiralık")
  : (lang === "en" ? "For sale" : "Satılık");
const wa = l => `https://wa.me/905322384039?text=${encodeURIComponent(`Merhaba Ali Bey, "${l.title}" ilanı için bilgi almak istiyorum. ${SITE}/ilanlar/${l.slug}.html`)}`;

function load() {
  const file = path.join(ROOT, "content", "listings.json");
  if (!fs.existsSync(file)) return [];
  return JSON.parse(fs.readFileSync(file, "utf8")).listings || [];
}

function card(l, lang, esc, extraClass = "") {
  const isEn = lang === "en";
  const href = `/ilanlar/${l.slug}.html`;
  const title = esc(isEn ? l.title_en : l.title);
  return `<article class="${extraClass} glass-panel rounded-3xl overflow-hidden border border-slate-700/60 hover:border-champagne/60 transition-colors flex flex-col">
        <a href="${href}" class="block relative aspect-[4/3] bg-navy-dark overflow-hidden">
          <img src="${img(l.photos[0])}" alt="${title}" loading="lazy" class="w-full h-full object-cover" />
          <span class="absolute top-3 left-3 px-3 py-1 rounded-full bg-navy-dark/90 border border-champagne/50 text-[11px] font-bold text-champagne uppercase tracking-wider">${dealLabel(l, lang)}</span>
        </a>
        <div class="p-5 flex flex-col flex-1">
          <span class="font-cinzel text-xl font-bold text-champagne">${money(l, lang)}</span>
          <h3 class="mt-2 text-sm font-semibold text-titanium leading-snug"><a href="${href}" class="hover:text-champagne">${title}</a></h3>
          <p class="mt-1 text-xs text-titanium-muted"><i class="fas fa-location-dot mr-1.5 text-champagne"></i>${esc(l.neighbourhood)}, ${esc(l.district)}</p>
          ${isEn ? "" : `<p class="mt-2 text-xs text-titanium-muted">${l.facts.map(esc).join(" · ")}</p>`}
          <div class="mt-4 pt-4 border-t border-slate-800 flex gap-2 mt-auto">
            <a href="${href}" class="flex-1 text-center py-2.5 rounded-xl bg-champagne text-navy-dark font-bold text-xs">${isEn ? "Details (TR)" : "Detayları gör"}</a>
            ${l.sahibinden_url ? `<a href="${esc(l.sahibinden_url)}" target="_blank" rel="noopener" class="flex-1 text-center py-2.5 rounded-xl border border-champagne/60 text-champagne font-bold text-xs">sahibinden.com</a>` : `<a href="${esc(wa(l))}" target="_blank" rel="noopener" class="flex-1 text-center py-2.5 rounded-xl border border-champagne/60 text-champagne font-bold text-xs">WhatsApp</a>`}
          </div>
        </div>
      </article>`;
}

function homeSection(list, lang, esc) {
  const isEn = lang === "en";
  return `<section id="listings" class="py-12 sm:py-20 bg-navy-light/30 border-t border-slate-800/80">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-8 sm:mb-12">
        <span class="text-xs uppercase tracking-widest text-champagne font-bold block mb-2 font-cinzel">${isEn ? "Current" : "Güncel Portföy"}</span>
        <h2 class="font-cinzel text-2xl sm:text-4xl font-bold text-titanium">${isEn ? "My Listings" : "İlanlarım"}</h2>
        <p class="text-xs text-titanium-muted mt-2 sm:hidden">${isEn ? "Swipe to see more" : "Diğerleri için yana kaydırın"}</p>
      </div>
      <div class="flex sm:grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 overflow-x-auto sm:overflow-visible snap-x snap-mandatory pb-3">
      ${list.map(l => card(l, lang, esc, "snap-start shrink-0 w-[82%] sm:w-auto")).join("\n      ")}
      </div>
      <div class="text-center mt-8">
        <a href="/ilanlar/" class="inline-flex items-center text-champagne font-bold text-sm hover:underline">${isEn ? "All listings (Turkish)" : "Tüm ilanlar"}<i class="fas fa-arrow-right ml-2 text-xs"></i></a>
      </div>
      <p class="text-center text-[11px] text-slate-500 mt-4">TRUEMAX Gayrimenkul Yatırım A.Ş. · ${isEn ? "Real Estate Trade Authorization No" : "Taşınmaz Ticareti Yetki Belge No"}: ${LICENCE}</p>
    </div>
  </section>`;
}

function shell(h, { title, desc, ogImage, canonical, schema, main }) {
  return `<!DOCTYPE html>
<html lang="tr" class="scroll-smooth">
<head>
${h.renderHead(title, desc, ogImage, canonical, "../", "", "")}
  <script type="application/ld+json">${JSON.stringify(schema).replace(/</g, "\\u003c")}</script>
</head>
<body class="bg-navy text-titanium antialiased selection:bg-champagne selection:text-navy-dark">
${h.renderHeader("tr", "../", "../", "../en/", { blogHref: "../blog/index.html", active: "listings" })}
  <main class="pt-24 sm:pt-32 pb-16">
    <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
${main}
    </div>
  </main>
${h.renderFooter("tr", "../")}
</body>
</html>
`;
}

function listingPage(l, list, h) {
  const esc = h.escapeHtml;
  const canonical = `/ilanlar/${l.slug}.html`;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "RealEstateListing",
        name: l.title,
        url: SITE + canonical,
        description: l.seo_desc,
        image: l.photos.map(p => SITE + img(p)),
        offers: {
          "@type": "Offer",
          price: l.price,
          priceCurrency: "TRY",
          businessFunction: l.deal === "kiralik" ? "http://purl.org/goodrelations/v1#LeaseOut" : "http://purl.org/goodrelations/v1#Sell",
          seller: { "@id": `${SITE}/#agent` }
        },
        contentLocation: { "@type": "Place", address: { "@type": "PostalAddress", addressLocality: l.district, addressRegion: "Ankara", streetAddress: `${l.neighbourhood} Mahallesi`, addressCountry: "TR" } }
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Ana Sayfa", item: `${SITE}/` },
          { "@type": "ListItem", position: 2, name: "İlanlar", item: `${SITE}/ilanlar/` },
          { "@type": "ListItem", position: 3, name: l.title, item: SITE + canonical }
        ]
      }
    ]
  };
  const sahibinden = l.sahibinden_url
    ? `<a href="${esc(l.sahibinden_url)}" target="_blank" rel="noopener" class="block text-center py-5 rounded-2xl bg-gradient-to-r from-champagne to-champagne-dark text-navy-dark font-bold text-base sm:text-xl shadow-2xl"><i class="fas fa-arrow-up-right-from-square mr-2"></i>İlanı sahibinden.com'da incele
          <span class="block text-xs font-semibold mt-1 opacity-80">Tüm fotoğraflar · İlan No ${esc(l.listing_no)}</span></a>`
    : "";
  const others = list.filter(o => o.slug !== l.slug).slice(0, 3);
  const main = `      <nav class="text-xs text-titanium-muted mb-4"><a href="../index.html" class="hover:text-champagne">Ana Sayfa</a> › <a href="index.html" class="hover:text-champagne">İlanlar</a> › <span>${esc(l.neighbourhood)}</span></nav>
      <span class="inline-block px-3 py-1 rounded-full border border-champagne/50 text-[11px] font-bold text-champagne uppercase tracking-wider">${dealLabel(l, "tr")} · ${esc(l.district)}</span>
      <h1 class="font-cinzel text-2xl sm:text-4xl font-bold text-titanium mt-3 leading-tight">${esc(l.title)}</h1>
      <p class="mt-2 text-sm text-titanium-muted"><i class="fas fa-location-dot mr-1.5 text-champagne"></i>${esc(l.neighbourhood)} Mahallesi, ${esc(l.district)} / Ankara</p>
      <p class="font-cinzel text-3xl sm:text-4xl font-bold text-champagne mt-4">${money(l, "tr")}</p>
      <div class="grid grid-cols-1 ${l.photos.length > 1 ? "sm:grid-cols-2" : "max-w-md mx-auto"} gap-3 mt-6">
        ${l.photos.map((p, i) => `<img src="${img(p)}" alt="${esc(l.title)} - fotoğraf ${i + 1}" ${i ? 'loading="lazy"' : ""} class="w-full ${l.portrait ? "aspect-[3/4]" : "aspect-[4/3]"} object-cover rounded-2xl border border-slate-700/60" />`).join("\n        ")}
      </div>
      <div class="mt-5 space-y-3">
        ${sahibinden}
        <div class="grid grid-cols-2 gap-3">
          <a href="${esc(wa(l))}" target="_blank" rel="noopener" class="text-center py-3.5 rounded-2xl border border-champagne/60 text-champagne font-bold text-sm"><i class="fab fa-whatsapp mr-2"></i>WhatsApp</a>
          <a href="tel:+905322384039" class="text-center py-3.5 rounded-2xl border border-champagne/60 text-champagne font-bold text-sm"><i class="fas fa-phone-alt mr-2"></i>Ara</a>
        </div>
      </div>
      <h2 class="font-cinzel text-xl sm:text-2xl font-bold text-titanium mt-10 mb-4">İlan bilgileri</h2>
      <dl class="grid grid-cols-1 sm:grid-cols-2 gap-x-8 text-sm">
        ${l.attributes.map(([k, v]) => `<div class="flex justify-between gap-4 py-2.5 border-b border-slate-800"><dt class="text-titanium-muted">${esc(k)}</dt><dd class="text-titanium font-semibold text-right">${esc(v)}</dd></div>`).join("\n        ")}
      </dl>
      <h2 class="font-cinzel text-xl sm:text-2xl font-bold text-titanium mt-10 mb-2">İlan açıklaması</h2>
      <div class="listing-text text-sm sm:text-base text-titanium-muted leading-relaxed">${marked.parse(l.description)}</div>
      ${l.video ? `<h2 id="video" class="font-cinzel text-xl sm:text-2xl font-bold text-titanium mt-10 mb-4">Video turu</h2>
      <video controls preload="none" playsinline poster="${img(l.photos[0])}" class="w-full aspect-video rounded-2xl border border-slate-700/60 bg-black"><source src="${l.video}" type="video/mp4" /></video>` : ""}
      <p class="mt-10 text-xs text-slate-500 leading-relaxed">Ali Cömert · TRUEMAX Gayrimenkul Yatırım A.Ş. · Taşınmaz Ticareti Yetki Belge No: ${LICENCE} · 0532 238 40 39<br />${l.listing_date ? `Bilgiler ${esc(l.listing_date)} tarihli ilana dayanır. ` : ""}Güncel fiyat ve durum için arayın.</p>
      <h2 class="font-cinzel text-xl font-bold text-titanium mt-12 mb-4">Diğer ilanlar</h2>
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
      ${others.map(o => card(o, "tr", esc)).join("\n      ")}
      </div>`;
  return shell(h, { title: l.seo_title, desc: l.seo_desc, ogImage: img(l.photos[0]), canonical, schema, main });
}

function indexPage(list, h) {
  const esc = h.escapeHtml;
  const sale = list.filter(l => l.deal !== "kiralik");
  const rent = list.filter(l => l.deal === "kiralik");
  const block = (label, items) => items.length ? `<h2 class="font-cinzel text-xl sm:text-2xl font-bold text-titanium mt-10 mb-5">${label}</h2>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">${items.map(l => card(l, "tr", esc)).join("\n")}</div>` : "";
  const schema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: list.map((l, i) => ({ "@type": "ListItem", position: i + 1, url: `${SITE}/ilanlar/${l.slug}.html`, name: l.title }))
  };
  const main = `      <h1 class="font-cinzel text-2xl sm:text-4xl font-bold text-titanium">Ankara Satılık ve Kiralık İlanlar</h1>
      <p class="text-sm text-titanium-muted mt-3 max-w-2xl">Ali Cömert'in güncel portföyü: daire, dubleks, villa imarlı arsa ve kiralık konut. Her ilanda detaylar ve sahibinden.com bağlantısı yer alır.</p>
      ${block("Satılık", sale)}
      ${block("Kiralık", rent)}
      <p class="mt-10 text-xs text-slate-500">TRUEMAX Gayrimenkul Yatırım A.Ş. · Taşınmaz Ticareti Yetki Belge No: ${LICENCE} · 0532 238 40 39</p>`;
  return shell(h, {
    title: "Ankara Satılık ve Kiralık İlanlar | Ali Cömert, TrueMax",
    desc: "Çankaya, Alacaatlı, Gölbaşı, Keçiören ve Yenimahalle'de güncel satılık daire, arsa ve kiralık ilanlar. Ali Cömert, TrueMax Gayrimenkul.",
    ogImage: list[0] ? img(list[0].photos[0]) : null,
    canonical: "/ilanlar/",
    schema,
    main
  });
}

function updateSitemap(list, updated) {
  const file = path.join(ROOT, "sitemap.xml");
  let xml = fs.readFileSync(file, "utf8");
  const start = "<!-- LISTING_URLS_START -->";
  const end = "<!-- LISTING_URLS_END -->";
  if (!xml.includes(start)) xml = xml.replace("</urlset>", `  ${start}\n  ${end}\n</urlset>`);
  const entry = (loc, prio) => `  <url>\n    <loc>${SITE}${loc}</loc>\n    <lastmod>${updated}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>${prio}</priority>\n  </url>`;
  const entries = [entry("/ilanlar/", "0.9")].concat(list.map(l => entry(`/ilanlar/${l.slug}.html`, "0.8")));
  xml = xml.replace(new RegExp(`${start}[\\s\\S]*?${end}`), () => `${start}\n${entries.join("\n")}\n  ${end}`);
  fs.writeFileSync(file, xml, "utf8");
}

function build(helpers, injectBetween) {
  const list = load();
  if (fs.existsSync(OUT)) for (const f of fs.readdirSync(OUT)) if (f.endsWith(".html")) fs.unlinkSync(path.join(OUT, f));
  fs.mkdirSync(OUT, { recursive: true });
  for (const l of list) fs.writeFileSync(path.join(OUT, `${l.slug}.html`), listingPage(l, list, helpers), "utf8");
  fs.writeFileSync(path.join(OUT, "index.html"), indexPage(list, helpers), "utf8");
  for (const [file, lang] of [["index.html", "tr"], [path.join("en", "index.html"), "en"]]) {
    injectBetween(path.join(ROOT, file), "<!-- HOME_LISTINGS_START -->", "<!-- HOME_LISTINGS_END -->", homeSection(list, lang, helpers.escapeHtml));
  }
  updateSitemap(list, JSON.parse(fs.readFileSync(path.join(ROOT, "content", "listings.json"), "utf8")).updated);
  return list.length;
}

module.exports = { build };
