/**
 * Sıkça sorulan sorular: content/questions/*.json -> /sorular/*.html ve /en/questions/*.html
 *
 * - "body" alanı olan sorunun kendi sayfası üretilir; "href" alanı olan soru mevcut bir sayfaya gider.
 * - İngilizce sayfa yalnız slug_en + body_en doluysa üretilir. q_en + href_en varsa listede görünür.
 * - Kısa cevaplar ana sayfadaki soru bölümünde ve FAQPage şemasında da kullanılır.
 * - {KIRA} ifadesi content/market.json içindeki güncel kira tavanıyla değiştirilir.
 */
const fs = require("fs");
const path = require("path");
const { marked } = require("marked");

const SITE_URL = "https://comertali.com";
const DIR = { tr: "sorular", en: "questions" };
const T = {
  tr: { hub: "Sıkça Sorulan Sorular", kicker: "Sorular ve cevaplar", home: "Ana Sayfa", short: "Kısa cevap", sources: "Kaynaklar", related: "Bunlar da sorulur", updated: "Son güncelleme", all: "Bütün sorular", more: "Ayrıntılı cevap", ask: "Sizin durumunuz farklı mı?", askSub: "Belgenizi ya da sorunuzu gönderin, birlikte bakalım.", wa: "WhatsApp'tan sorun", call: "Arayın", disclaimer: "Genel bilgilendirmedir; hukuki veya vergi danışmanlığı yerine geçmez.",
        hubTitle: "Emlakta Sıkça Sorulan Sorular ve Cevapları | Ali Cömert", hubDesc: "Tapu masrafı, satış vergisi, kiracı tahliyesi, arsa ve imar, hisseli tapu, miras kalan ev, komisyon ve projeden konut: kısa cevaplar ve kaynaklı ayrıntılar.", hubIntro: "Ev, arsa ve kira konusunda en çok aranan sorular. Önce kısa cevap, isteyene kanun maddesiyle birlikte ayrıntısı.", homeKicker: "Sorular", homeTitle: "En çok sorulan sorular", homeAll: "Bütün soruları görün" },
  en: { hub: "Frequently Asked Questions", kicker: "Questions and answers", home: "Home", short: "Short answer", sources: "Sources", related: "People also ask", updated: "Last updated", all: "All questions", more: "Full answer", ask: "Is your situation different?", askSub: "Send your document or question and we will look at it together.", wa: "Ask on WhatsApp", call: "Call", disclaimer: "General information only, not legal or tax advice.",
        hubTitle: "Buying and Renting Property in Turkey: FAQ | Ali Cömert", hubDesc: "Title deed costs, tax on sale, tenant eviction, land and zoning, shared titles, commission and off-plan homes in Turkey: short answers with sources.", hubIntro: "The questions people ask most about homes, land and renting in Turkey. The short answer first, then the detail with the relevant law.", homeKicker: "FAQ", homeTitle: "Questions people ask most", homeAll: "See all questions" }
};

const strip = md => String(md).replace(/\*\*/g, "");

function load(root) {
  const dir = path.join(root, "content", "questions");
  if (!fs.existsSync(dir)) return [];
  const items = (JSON.parse(fs.readFileSync(path.join(root, "content", "market.json"), "utf8")).items || []);
  const cap = items.find(i => /kira-artis/.test(i.link || "")) || {};
  const kira = {
    tr: cap.value ? `${cap.period} yenilemelerinde tavan ${cap.value}.` : "",
    en: cap.value_en ? `For ${cap.period_en} renewals it is ${cap.value_en}.` : ""
  };
  return fs.readdirSync(dir).filter(f => f.endsWith(".json"))
    .map(f => ({ ...JSON.parse(fs.readFileSync(path.join(dir, f), "utf8")), slug: f.replace(/\.json$/, "") }))
    .map(q => ({ ...q, short: String(q.short).replace("{KIRA}", kira.tr).trim(), short_en: q.short_en ? q.short_en.replace("{KIRA}", kira.en).trim() : "" }))
    .sort((a, b) => a.order - b.order);
}

const hasPage = (q, lang) => (lang === "en" ? Boolean(q.slug_en && q.body_en) : Boolean(q.body));
const listed = (q, lang) => (lang === "en" ? Boolean(q.q_en && q.short_en && (hasPage(q, "en") || q.href_en)) : true);
const text = (q, lang) => (lang === "en" ? { q: q.q_en, short: q.short_en } : { q: q.q, short: q.short });
/** Dil köküne göre bağlantı (ör. "sorular/x.html" ya da "blog/y.html"). */
const rootLink = (q, lang) => (hasPage(q, lang) ? `${DIR[lang]}/${lang === "en" ? q.slug_en : q.slug}.html` : (lang === "en" ? q.href_en : q.href));
const urlOf = (q, lang) => `${lang === "en" ? "/en" : ""}/${DIR[lang]}/${lang === "en" ? q.slug_en : q.slug}.html`;
const hubUrl = lang => (lang === "en" ? "/en/questions/" : "/sorular/");

function hreflang(tr, en) {
  return [`<link rel="alternate" hreflang="tr" href="${SITE_URL}${tr}" />`, en ? `<link rel="alternate" hreflang="en" href="${SITE_URL}${en}" />` : "", `<link rel="alternate" hreflang="x-default" href="${SITE_URL}${tr}" />`].filter(Boolean).join("\n  ");
}

function renderPage(q, lang, all, h) {
  const t = T[lang], en = lang === "en";
  const { q: title, short } = text(q, lang);
  const assetsBase = en ? "../../" : "../";
  const canonical = urlOf(q, lang);
  const enUrl = hasPage(q, "en") ? urlOf(q, "en") : "";
  const homeUrl = en ? `${SITE_URL}/en/` : `${SITE_URL}/`;
  const sources = (en ? q.sources_en : q.sources) || [];
  const note = (en ? q.note_en : q.note) || "";
  const related = (q.related || []).map(s => all.find(x => x.slug === s)).filter(x => x && listed(x, lang));
  const schema = [
    { "@context": "https://schema.org", "@type": "Article", headline: title, description: strip(short), inLanguage: lang, datePublished: q.updated, dateModified: q.updated, image: [SITE_URL + (en ? "/og-image-en.jpg?v=2" : "/og-image.jpg?v=2")], author: { "@type": "Person", "@id": `${homeUrl}#person`, name: "Ali Cömert", url: homeUrl }, publisher: { "@type": "Organization", name: "TrueMax Gayrimenkul", url: "https://truemaxgayrimenkul.com" }, mainEntityOfPage: { "@type": "WebPage", "@id": SITE_URL + canonical }, citation: sources.map(s => s[1]) },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: t.home, item: homeUrl },
      { "@type": "ListItem", position: 2, name: t.hub, item: SITE_URL + hubUrl(lang) },
      { "@type": "ListItem", position: 3, name: title, item: SITE_URL + canonical }
    ] }
  ].map(s => `<script type="application/ld+json">${JSON.stringify(s)}</script>`).join("\n  ");
  const bodyHtml = h.addHeadingIds(marked.parse(en ? q.body_en : q.body)).html
    .replace(/<table>/g, '<div class="q-table"><table>').replace(/<\/table>/g, "</table></div>");
  const waText = encodeURIComponent(en ? `Hello, I read "${title}" on comertali.com. ` : `Merhaba, comertali.com'da "${title}" yazısını okudum. `);

  return `<!DOCTYPE html>
<html lang="${lang}" class="scroll-smooth">
<head>
${h.renderHead((en ? q.seo_title_en : q.seo_title) || title, (en ? q.description_en : q.description) || strip(short), null, canonical, assetsBase, hreflang(urlOf(q, "tr"), enUrl), "")}
  ${schema}
</head>
<body class="bg-navy text-titanium antialiased selection:bg-champagne selection:text-navy-dark">
${h.renderHeader(lang, "../", assetsBase, en ? `../../sorular/${q.slug}.html` : (enUrl ? `../en/questions/${q.slug_en}.html` : "../en/questions/"), { blogHref: "../blog/index.html", active: "faq" })}
  <main class="pt-28 sm:pt-36 pb-20">
    <article class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
      <nav aria-label="breadcrumb" class="text-xs text-titanium-muted mb-5">
        <a href="../index.html" class="hover:text-champagne transition-colors">${t.home}</a>
        <span class="mx-1.5">/</span>
        <a href="index.html" class="hover:text-champagne transition-colors">${t.hub}</a>
      </nav>
      <h1 class="font-cinzel text-2xl sm:text-4xl font-bold text-titanium tracking-tight leading-tight">${h.escapeHtml(title)}</h1>
      <div class="q-short"><strong>${t.short}</strong><p>${h.escapeHtml(short)}</p></div>
      <div class="prose-blog text-base text-titanium-muted leading-relaxed font-sans space-y-5">
        ${bodyHtml}
      </div>
      <div class="q-sources">
        ${sources.length ? `<h2>${t.sources}</h2><ul>${sources.map(s => `<li><a href="${h.escapeHtml(s[1])}" target="_blank" rel="noopener">${h.escapeHtml(s[0])}</a></li>`).join("")}</ul>` : ""}
        <p>${note ? h.escapeHtml(note) + " " : ""}${t.disclaimer} <time datetime="${q.updated}">${t.updated}: ${h.fmtDate(q.updated, lang)}</time>.</p>
      </div>
      <aside class="q-ask">
        <img src="${assetsBase}ali-comert-ankara-stratejist.jpg" alt="Ali Cömert" width="72" height="72" loading="lazy" decoding="async" />
        <div><strong>${t.ask}</strong><p>${t.askSub}</p>
          <div class="q-ask-btns"><a href="https://wa.me/905322384039?text=${waText}" target="_blank" rel="noopener"><i class="fab fa-whatsapp"></i> ${t.wa}</a><a href="tel:+905322384039"><i class="fas fa-phone-alt"></i> ${t.call}</a></div></div>
      </aside>
      ${related.length ? `<section class="q-related"><h2>${t.related}</h2>${related.map(r => `<a href="../${rootLink(r, lang)}">${h.escapeHtml(text(r, lang).q)}<i class="fas fa-arrow-right"></i></a>`).join("")}<a href="index.html" class="q-all">${t.all}<i class="fas fa-arrow-right"></i></a></section>` : ""}
    </article>
  </main>
${h.renderFooter(lang, "../")}
</body>
</html>
`;
}

function faqSchema(qs, lang) {
  return { "@context": "https://schema.org", "@type": "FAQPage", inLanguage: lang, mainEntity: qs.map(q => ({ "@type": "Question", name: text(q, lang).q, acceptedAnswer: { "@type": "Answer", text: strip(text(q, lang).short) } })) };
}

function renderHub(qs, lang, h) {
  const t = T[lang], en = lang === "en";
  const assetsBase = en ? "../../" : "../";
  return `<!DOCTYPE html>
<html lang="${lang}" class="scroll-smooth">
<head>
${h.renderHead(t.hubTitle, t.hubDesc, null, hubUrl(lang), assetsBase, hreflang(hubUrl("tr"), hubUrl("en")), "")}
  <script type="application/ld+json">${JSON.stringify(faqSchema(qs, lang))}</script>
</head>
<body class="bg-navy text-titanium antialiased selection:bg-champagne selection:text-navy-dark">
${h.renderHeader(lang, "../", assetsBase, en ? "../../sorular/" : "../en/questions/", { blogHref: "../blog/index.html", active: "faq" })}
  <main class="pt-28 sm:pt-36 pb-20">
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center max-w-3xl mx-auto mb-10">
        <span class="text-xs uppercase tracking-widest text-champagne font-bold block mb-2 font-cinzel">${t.kicker}</span>
        <h1 class="font-cinzel text-2xl sm:text-5xl font-bold text-titanium tracking-tight">${t.hub}</h1>
        <p class="text-sm sm:text-base text-titanium-muted mt-4 leading-relaxed">${t.hubIntro}</p>
      </div>
      <div class="q-list">${qs.map(q => `<a href="../${rootLink(q, lang)}"><i class="fas ${q.icon}"></i><span><strong>${h.escapeHtml(text(q, lang).q)}</strong><small>${h.escapeHtml(text(q, lang).short)}</small></span></a>`).join("")}</div>
    </div>
  </main>
${h.renderFooter(lang, "../")}
</body>
</html>
`;
}

function renderHome(qs, lang, h) {
  const t = T[lang];
  const items = qs.map((q, i) => {
    const x = text(q, lang);
    return `<div class="faq-item glass-panel"><button type="button" class="faq-toggle-btn" id="faq-b${i}" aria-expanded="false" aria-controls="faq-p${i}"><span>${h.escapeHtml(x.q)}</span><i class="fas fa-chevron-down faq-icon"></i></button><div id="faq-p${i}" role="region" aria-labelledby="faq-b${i}" class="faq-panel opacity-0"><p>${h.escapeHtml(x.short)}</p><a href="${rootLink(q, lang)}">${t.more}<i class="fas fa-arrow-right"></i></a></div></div>`;
  });
  const half = Math.ceil(items.length / 2);
  return `
  <section id="faq" class="py-20 sm:py-24 border-t">
    <div class="max-w-7xl mx-auto pl-4 pr-16 sm:px-6 lg:px-8">
      <div class="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
        <span class="text-xs uppercase tracking-widest text-champagne font-bold block mb-2 font-cinzel">${t.homeKicker}</span>
        <h2 class="font-cinzel text-2xl sm:text-4xl font-bold text-titanium">${t.homeTitle}</h2>
      </div>
      <div class="faq-cols"><div>${items.slice(0, half).join("")}</div><div>${items.slice(half).join("")}</div></div>
      <p class="faq-all"><a href="${DIR[lang]}/index.html">${t.homeAll}<i class="fas fa-arrow-right"></i></a></p>
    </div>
  </section>
  `;
}

function sitemapEntries(qs, lang) {
  const alt = (tr, en) => [["tr", tr], en ? ["en", en] : null, ["x-default", tr]].filter(Boolean).map(([l, u]) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${SITE_URL}${u}"/>`).join("\n");
  const latest = qs.map(q => q.updated).filter(Boolean).sort().pop();
  const url = (loc, mod, prio, alts) => `  <url>\n    <loc>${SITE_URL}${loc}</loc>\n    <lastmod>${mod}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>${prio}</priority>\n${alts}\n  </url>`;
  return [url(hubUrl(lang), latest, "0.8", alt(hubUrl("tr"), hubUrl("en")))]
    .concat(qs.filter(q => hasPage(q, lang)).map(q => url(urlOf(q, lang), q.updated, lang === "en" ? "0.7" : "0.8", alt(urlOf(q, "tr"), hasPage(q, "en") ? urlOf(q, "en") : "")))).join("\n");
}

function build(root, injectBetween, h) {
  const all = load(root);
  if (!all.length) return 0;
  let count = 0;
  for (const lang of ["tr", "en"]) {
    const base = lang === "en" ? path.join(root, "en") : root;
    const dir = path.join(base, DIR[lang]);
    fs.mkdirSync(dir, { recursive: true });
    for (const f of fs.readdirSync(dir)) if (f.endsWith(".html")) fs.unlinkSync(path.join(dir, f));
    const qs = all.filter(q => listed(q, lang));
    for (const q of qs.filter(x => hasPage(x, lang))) {
      fs.writeFileSync(path.join(dir, `${lang === "en" ? q.slug_en : q.slug}.html`), renderPage(q, lang, all, h), "utf8");
      count++;
    }
    fs.writeFileSync(path.join(dir, "index.html"), renderHub(qs, lang, h), "utf8");
    const index = path.join(base, "index.html");
    injectBetween(index, "<!-- HOME_FAQ_START -->", "<!-- HOME_FAQ_END -->", renderHome(qs, lang, h));
    injectBetween(index, "<!-- FAQ_SCHEMA_START -->", "<!-- FAQ_SCHEMA_END -->", `\n  <script type="application/ld+json">${JSON.stringify(faqSchema(qs, lang))}</script>\n  `);
    const m = lang === "en" ? "EN_QUESTION_URLS" : "QUESTION_URLS";
    injectBetween(path.join(root, "sitemap.xml"), `<!-- ${m}_START -->`, `<!-- ${m}_END -->`, `\n${sitemapEntries(qs, lang)}\n  `);
  }
  return count;
}

module.exports = { build };
