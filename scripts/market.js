/**
 * Ana sayfadaki "Ankara'da bu ay" bölümünü content/ankara-ay.json'dan üretir.
 * Grafikler satır içi SVG/HTML'dir; ipucu davranışı assets/js/main.js > initMarketChart.
 */
const fs = require("fs");
const path = require("path");
const MONTHS = {
  tr: ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"],
  en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]
};
const T = {
  tr: { kicker: "Resmî verilerle", h: "Ankara'da bu ay", sub: (m, y) => `${m} ${y} verileri, geçen yılın aynı ayıyla karşılaştırmalı.`, line: "Aylık konut satışı", bars: m => `${m} ayı: geçen yıl ve bu yıl`, price: "Konut fiyatı", rent: "Yeni kiralar", cap: "Kira artış tavanı", yr: "son bir yılda", mo: "geçen aya göre", ytd: "Yılbaşından beri", ytdu: "konut satıldı", buyer: "Alıcıysanız", seller: "Satıcıysanız", table: "Rakamları tablo olarak göster", month: "Ay", src: "Kaynak", t1: "TÜİK konut satışları", t2: "il tablosu", t3: "Merkez Bankası Konut Fiyat Endeksi", note: "Tek aylık veri eğilim göstermez.", more: "Güncel kira tablosu", href: "blog/kira-artis-orani-guncel.html" },
  en: { kicker: "Official data", h: "Ankara this month", sub: (m, y) => `${m} ${y} figures compared with the same month last year.`, line: "Homes sold per month", bars: m => `${m}: last year and this year`, price: "Home prices", rent: "New rents", cap: "Rent increase cap", yr: "over one year", mo: "vs previous month", ytd: "Since January", ytdu: "homes sold", buyer: "If you are buying", seller: "If you are selling", table: "Show the figures as a table", month: "Month", src: "Source", t1: "TÜİK housing sales", t2: "province table", t3: "Central Bank House Price Index", note: "One month is not a trend.", more: "Current rent table", href: "blog/turkey-rent-increase-rate-current.html" }
};

function render(d, lang, esc) {
  const t = T[lang], M = MONTHS[lang], loc = lang === "en" ? "en-US" : "tr-TR";
  const n = v => v.toLocaleString(loc);
  const dec = (v, k = 1) => Math.abs(v).toLocaleString(loc, { minimumFractionDigits: k, maximumFractionDigits: k });
  const pct = (v, k) => (lang === "en" ? `${dec(v, k)}%` : `%${dec(v, k)}`);
  const chg = v => `<span class="chg ${v < 0 ? "down" : "up"}">${v < 0 ? "▼" : "▲"} ${pct(v)}</span>`;
  const mi = d.month - 1, y = d.year;

  // Çizgi grafik
  const W = 640, H = 250, L = 58, R = 48, TP = 16, B = 30;
  const max = Math.ceil(Math.max(...d.total_prev, ...d.total_now.filter(Boolean)) / 5000) * 5000;
  const X = i => L + i * (W - L - R) / 11, Y = v => TP + (H - TP - B) * (1 - v / max);
  const pts = a => a.map((v, i) => (v == null ? null : `${X(i).toFixed(1)},${Y(v).toFixed(1)}`)).filter(Boolean).join(" ");
  let grid = "";
  for (let v = 0; v <= max; v += 5000) grid += `<line x1="${L}" x2="${W - R}" y1="${Y(v)}" y2="${Y(v)}" class="g"/><text x="${L - 8}" y="${Y(v) + 4}" text-anchor="end">${n(v)}</text>`;
  const ticks = M.map((m, i) => `<text x="${X(i)}" y="${H - 8}" text-anchor="middle">${m.slice(0, 3)}</text>`).join("");
  const last = d.total_now[mi];
  const hits = M.map((m, i) => `<rect x="${X(i) - 24}" y="0" width="48" height="${H}" fill="transparent" tabindex="0" data-m="${m}" data-x="${X(i)}" data-a="${n(d.total_prev[i])}" data-b="${d.total_now[i] == null ? "" : n(d.total_now[i])}"><title>${m}: ${y - 1} ${n(d.total_prev[i])}${d.total_now[i] == null ? "" : `, ${y} ${n(d.total_now[i])}`}</title></rect>`).join("");
  const legend = `<div class="mk-legend"><span><i class="k-prev"></i>${y - 1}</span><span><i class="k-now"></i>${y}</span></div>`;

  // Karşılaştırma çubukları
  const bm = Math.max(...d.compare.flatMap(c => [c.prev, c.now]));
  const bars = d.compare.map(c => `<div class="mk-row"><div class="mk-row-h"><strong>${esc(c[lang])}</strong>${chg((c.now / c.prev - 1) * 100)}</div>
          <div class="mk-bar"><i class="k-prev" style="width:${(c.prev / bm * 80).toFixed(1)}%"></i><span>${n(c.prev)}</span></div>
          <div class="mk-bar"><i class="k-now" style="width:${(c.now / bm * 80).toFixed(1)}%"></i><span>${n(c.now)}</span></div></div>`).join("");

  const sum = a => a.slice(0, d.month).reduce((s, v) => s + v, 0);
  const s0 = sum(d.total_prev), s1 = sum(d.total_now);
  const tile = (l, big, small) => `<div class="mk-tile"><span>${l}</span><strong>${big}</strong><small>${small}</small></div>`;
  const tiles = tile(t.price, chg(d.price.year), `${t.yr} · ${d.price.month < 0 ? "▼" : "▲"} ${pct(d.price.month)} ${t.mo}`)
    + tile(t.rent, chg(d.rent.year), `${t.yr} · ${d.rent.month < 0 ? "▼" : "▲"} ${pct(d.rent.month)} ${t.mo}`)
    + tile(t.ytd, n(s1), `${t.ytdu} · ${s1 < s0 ? "▼" : "▲"} ${pct((s1 / s0 - 1) * 100)}`)
    + tile(t.cap, pct(d.rent_cap.value, 2), `${esc(d.rent_cap[lang])} · <a href="${t.href}">${t.more}</a>`);
  const rows = M.map((m, i) => `<tr><th scope="row">${m}</th><td>${n(d.total_prev[i])}</td><td>${d.total_now[i] == null ? "–" : n(d.total_now[i])}</td></tr>`).join("");
  const link = (h, x) => `<a href="${esc(h)}" target="_blank" rel="noopener">${x}</a>`;

  return `
  <section id="market-note" class="py-16 sm:py-20 relative">
    <div class="max-w-7xl mx-auto pl-4 pr-16 sm:px-6 lg:px-8">
      <div class="mk-head"><span class="font-cinzel">${t.kicker}</span><h2 class="font-cinzel">${t.h}</h2><p>${t.sub(M[mi], y)}</p></div>
      <div class="mk-tiles">${tiles}</div>
      <div class="mk-grid">
        <figure class="mk-panel"><figcaption>${t.line}</figcaption>${legend}
          <div class="mk-plot"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${t.line}, ${y - 1} / ${y}">${grid}${ticks}<line class="cross" x1="0" x2="0" y1="${TP}" y2="${H - B}"/><polyline class="l-prev" points="${pts(d.total_prev)}"/><polyline class="l-now" points="${pts(d.total_now)}"/><circle class="d-now" cx="${X(mi)}" cy="${Y(last)}" r="5"/><text class="lab" x="${X(mi) + 2}" y="${Y(last) + 21}" text-anchor="middle">${n(last)}</text>${hits}</svg><div class="mk-tip" hidden data-y0="${y - 1}" data-y1="${y}"></div></div>
          <details><summary>${t.table}</summary><table><thead><tr><th>${t.month}</th><th>${y - 1}</th><th>${y}</th></tr></thead><tbody>${rows}</tbody></table></details>
        </figure>
        <div class="mk-panel"><p class="mk-cap">${t.bars(M[mi])}</p>${legend}${bars}</div>
      </div>
      <div class="mk-say"><p><strong>${t.buyer}</strong>${esc(d.comment["buyer_" + lang])}</p><p><strong>${t.seller}</strong>${esc(d.comment["seller_" + lang])}</p></div>
      <p class="mk-src">${t.src}: ${link(d.sources.tuik, t.t1)}, ${link(d.sources.tuik_table, t.t2)}, ${link(d.sources.tcmb, t.t3)}. ${t.note}</p>
    </div>
  </section>
  `;
}

exports.build = (root, inject, esc) => {
  const d = JSON.parse(fs.readFileSync(path.join(root, "content", "ankara-ay.json"), "utf8"));
  for (const [f, lang] of [["index.html", "tr"], [path.join("en", "index.html"), "en"]]) inject(path.join(root, f), "<!-- HOME_MARKET_START -->", "<!-- HOME_MARKET_END -->", render(d, lang, esc));
};
