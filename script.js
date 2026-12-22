/* Site content lives here: edit the arrays to update the page.
   Text that differs by language is {en:"...", pt:"..."}; plain strings show in both. */
{
const awards = [   // top:true = featured card; the rest are listed below the cards
  {top:true, y:"2026", t:{en:"2nd place, I-GUIDE Spatial AI Challenge 2025⁠–⁠26", pt:"2º lugar, I-GUIDE Spatial AI Challenge 2025⁠–⁠26"},
   o:"NSF National Data Platform · University of Illinois Urbana-Champaign",
   d:{en:"For “GeoLocate: Spatial Modeling of Market Entry Viability,” with Vinicius Brei (UFRGS/MIT) and Devika Jain (Harvard).", pt:"Pelo projeto “GeoLocate: Spatial Modeling of Market Entry Viability”, com Vinicius Brei (UFRGS/MIT) e Devika Jain (Harvard)."},
   href:"https://i-guide.io/spatial-ai-challenge-2025-26/challenge-winners/"},
  {top:true, y:"2025", t:{en:"Winner, Doctoral Competition for Conceptual Articles (DoCCA)", pt:"Vencedora, Doctoral Competition for Conceptual Articles (DoCCA)"},
   o:"AMS Review · Sheth Foundation",
   d:{en:"For “Understanding Uncertainty in Market Entry: A Theoretical Integration.” The first Brazilian to win the competition.", pt:"Pelo artigo “Understanding Uncertainty in Market Entry: A Theoretical Integration”. Primeira brasileira a vencer a competição."},
   href:"https://link.springer.com/journal/13162/updates/27762236"},
  {y:"2022", t:{en:"Honorable Mention", pt:"Menção honrosa"}, d:{en:"Tutoring Education Program (PET) of Management, UFCG", pt:"Programa de Educação Tutorial (PET) Administração, UFCG"}},
  {y:"2019", t:{en:"Outstanding Member", pt:"Membro destaque"}, d:{en:"Tutoring Education Program (PET) of Management, UFCG", pt:"Programa de Educação Tutorial (PET) Administração, UFCG"}},
  {y:"2018", t:{en:"Municipal Medal of Honor for Merit", pt:"Medalha de Honra ao Mérito Municipal"}, d:{en:"Awarded to PET Management, UFCG, by the City Council of Campina Grande", pt:"Concedida ao PET Administração da UFCG pela Câmara Municipal de Campina Grande"}}
];

const theory = [
  {en:"Market entry", pt:"Entrada em mercados"},
  {en:"Market potential", pt:"Potencial de mercado"},
  {en:"Uncertainty", pt:"Incerteza"},
  {en:"Market dynamics", pt:"Dinâmica de mercados"},
  {en:"Demand forecasting", pt:"Previsão de demanda"},
  {en:"Marketing decision-making", pt:"Tomada de decisão em marketing"}
];

const methods = [
  {en:"Bayesian inference", pt:"Inferência bayesiana"},
  {en:"Spatial AI", pt:"IA espacial"},
  {en:"Machine learning", pt:"Machine learning"},
  {en:"Causal inference", pt:"Inferência causal"},
  {en:"Survival analysis", pt:"Análise de sobrevivência"},
  {en:"Choice modeling", pt:"Modelos de escolha"}
];

const wps = [
  {t:"Uncertainty in Market Entry: A Theoretical Integration", s:{en:"Award winner", pt:"Premiado"}, n:{en:"With Brei, V. A. Winner of the 2025 AMS Review DoCCA; presented at the AMS Annual Conference 2025.", pt:"Com Brei, V. A. Vencedor do DoCCA 2025 da AMS Review; apresentado no AMS Annual Conference 2025."}},
  {t:"Mapping and Predicting Geographical Locations for Successful Market Entry: An Approach for Developing Areas", s:{en:"In progress", pt:"Em andamento"}, n:{en:"With Feinberg, F.; Brei, V. A.; and Jain, D. Presented as “Where to Enter: Bayesian Spatial Modeling of Market Entry Success,” CGA Conference 2026, Harvard.", pt:"Com Feinberg, F.; Brei, V. A.; e Jain, D. Apresentado como “Where to Enter: Bayesian Spatial Modeling of Market Entry Success”, CGA Conference 2026, Harvard."}},
  {t:"Who Will Survive? Predicting Post-Entry Persistence in Developing Countries", s:{en:"In progress", pt:"Em andamento"}, n:{en:"With Feinberg, F.; Brei, V. A.; and Jain, D.", pt:"Com Feinberg, F.; Brei, V. A.; e Jain, D."}},
  {t:"Redefining Market Potential: Definitions, Dimensions, and Index", s:{en:"In progress", pt:"Em andamento"}, n:{en:"With Flores, A. F.; Netto, C. F. S.; and Brei, V. A. Presented at ISMS 2026, GMC 2025 and EMAC Spring 2025.", pt:"Com Flores, A. F.; Netto, C. F. S.; e Brei, V. A. Apresentado no ISMS 2026, GMC 2025 e EMAC Spring 2025."}},
  {t:"The Breaking Point: Natural Disasters, Public Policy, and Business Closures", s:{en:"In progress", pt:"Em andamento"}, n:{en:"With Netto, C. F. S.; Brei, V. A.; Feinberg, F.; and Flores, A. F.", pt:"Com Netto, C. F. S.; Brei, V. A.; Feinberg, F.; e Flores, A. F."}},
  {t:"Product discontinuation through an RFM-based framework", s:{en:"In progress", pt:"Em andamento"}, n:{en:"With Heldt, R.; Silveira, C.; Brito, J.; Costa, J.; Brei, V. A.; and Luce, F. B. Presented at GMC 2025 and EMAC Spring 2025.", pt:"Com Heldt, R.; Silveira, C.; Brito, J.; Costa, J.; Brei, V. A.; e Luce, F. B. Apresentado no GMC 2025 e EMAC Spring 2025."}},
  {t:"How much do data policies impact marketing reproducibility?", s:{en:"In progress", pt:"Em andamento"}, n:{en:"With Brei, V. A.", pt:"Com Brei, V. A."}}
];

const pubs = [
  {y:"2023", a:"Aguiar, E. C., <span class=me>Trindade, J. R.</span>, & Policarpo, M. C.", t:"Crowding, social distancing, and mask usage: Effects on risk perception and avoidance behavior in retail.", v:"<i>Revista Eletrônica de Ciência Administrativa (RECADM)</i>, 22, 91–111. (In Portuguese.)", doi:"10.21529/RECADM.2023004"},
  {y:"2023", a:"Maracajá, K. F. B., Schramm, V. B., Schramm, F., Valduga, V., & <span class=me>Trindade, J. R.</span>", t:"Application of MCDM using PROMETHEE II for evaluation of wine tourism services.", v:"<i>International Journal of Wine Business Research</i>.", doi:"10.1108/IJWBR-07-2022-0025"},
  {y:"2022", a:"<span class=me>Trindade, J. R.</span>, Maracajá, K. F. B., Cicciu, B., Lucena Filho, R. B., & Valduga, V.", t:"Theoretical discussion on sustainability concepts in wine tourism using bibliometrix.", v:"<i>Revista Brasileira de Pesquisa em Turismo</i>, 16, 2644. (In Portuguese.)", doi:"10.7784/rbtur.v16.2644"}
];

const books = [
  {y:"2026", a:"Brei, V. A., Fonseca Flores, A., & <span class=me>Trindade, J. R.</span>", t:"Geospatial AI for Market Potential Estimation.", v:"In <i>Encyclopedia of Artificial Intelligence in Marketing</i>. Springer Nature.", doi:"10.1007/978-3-031-75316-9_47-1"}
];

const confs = [
  {y:"2026", a:"<span class=me>Trindade, J. R.</span>, Brei, V. A., & Jain, D.", t:"Where to Enter: Bayesian Spatial Modeling of Market Entry Success.", v:"CGA Conference 2026, Cambridge, USA."},
  {y:"2026", a:"Flores, A. F., <span class=me>Trindade, J. R.</span>, Netto, C. F. S., & Brei, V. A.", t:"Redefining Market Potential: Definitions, Dimensions, and Index.", v:"ISMS Marketing Science Conference, Carcavelos, Portugal. Also GMC 2025 (Hong Kong) and EMAC Spring 2025 (Madrid)."},
  {y:"2025", a:"Heldt, R., Silveira, C., Brito, J., Costa, J., <span class=me>Trindade, J. R.</span>, Brei, V. A., & Luce, F. B.", t:"Product discontinuation through an RFM-based framework.", v:"GMC 2025, Hong Kong; EMAC Spring Conference 2025, Madrid."},
  {y:"2025", a:"<span class=me>Trindade, J. R.</span>, & Brei, V. A.", t:"Understanding Uncertainty in Market Entry: A Theoretical Integration.", v:"AMS Annual Conference, Montreal, Canada."},
  {y:"2024", a:"<span class=me>Trindade, J. R.</span>", t:"Exploring the uncertainty in market potential: A bibliometric review.", v:"X EMA – ANPAD, São Paulo, Brazil."},
  {y:"2024", a:"<span class=me>Trindade, J. R.</span>, Piazenski, M. M., Silveira Junior, M. M., & Slongo, L. A.", t:"Generative artificial intelligence: A marketing research protocol.", v:"X EMA – ANPAD, São Paulo, Brazil."},
  {y:"2023", a:"Brei, V. A., & <span class=me>Trindade, J. R.</span>", t:"Would marketing science be stronger had it been less frequentist?", v:"AMA Winter Academic Conference, Nashville; GMC 2023, Seoul."},
  {y:"2022", a:"<span class=me>Trindade, J. R.</span>, Cavalcanti, E. P., Costa, L. M. A., & Aguiar, E. C.", t:"Content personalization on Netflix and its relationship with consumer satisfaction.", v:"XLVI EnANPAD, Brazil. (In Portuguese.)"},
  {y:"2022", a:"<span class=me>Trindade, J. R.</span>, Maracajá, K. F. B., Cicciu, B., Lucena Filho, R. B., & Valduga, V.", t:"Theoretical discussion on sustainability concepts in wine tourism using bibliometrix.", v:"XIX ANPTUR, Recife, Brazil. (In Portuguese.)"},
  {y:"2021", a:"Aguiar, E. C., <span class=me>Trindade, J. R.</span>, & Policarpo, M. C.", t:"Crowding, social distancing, and mask usage: Effects on risk perception and avoidance behavior in retail.", v:"14th Latin American Retail and Consumption Conference, São Paulo. (In Portuguese.)"}
];

const projects = [
  {k:{en:"Spatial AI · award-winning", pt:"IA espacial · premiado"},
   t:"GeoLocate: Spatial Modeling of Market Entry Viability",
   d:{en:"Estimates where new businesses are likely to be viable, using spatial modeling of market entry. With Vinicius Brei and Devika Jain. 2nd place in the I‑GUIDE Spatial AI Challenge 2025⁠–⁠26.",
      pt:"Estima onde novos negócios tendem a ser viáveis, com modelagem espacial da entrada em mercados. Com Vinicius Brei e Devika Jain. 2º lugar no I‑GUIDE Spatial AI Challenge 2025⁠–⁠26."},
   tags:"Spatial AI · Bayesian modeling · Market entry",
   href:"https://i-guide.io/spatial-ai-challenge-2025-26/challenge-winners/", link:{en:"Challenge winners", pt:"Vencedores do desafio"}},
  {k:{en:"Data infrastructure", pt:"Infraestrutura de dados"},
   t:{en:"Temporal reconstruction of Brazil's CNPJ registry", pt:"Reconstrução temporal do cadastro CNPJ"},
   d:{en:"The federal business registry is published as snapshots that overwrite history. This pipeline logs every monthly change as an event and replays it to rebuild a month-by-month panel of every Brazilian establishment. ETL foundation by Afonso (@aphonsoar); reconstruction and analytics by me.",
      pt:"O cadastro federal de empresas é publicado como fotografias que sobrescrevem o histórico. Este pipeline registra cada mudança mensal como evento e a reaplica para reconstruir um painel mensal de todos os estabelecimentos brasileiros. Base de ETL por Afonso (@aphonsoar); reconstrução e análise por mim."},
   tags:"PostgreSQL · Python · Parquet",
   href:"https://github.com/rtjaiany", link:{en:"GitHub", pt:"GitHub"}},
  {k:{en:"Open-source platform · data team leader", pt:"Plataforma open source · líder da equipe de dados"},
   t:{en:"Atlas of Opportunities", pt:"Atlas de Oportunidades"},
   d:{en:"A free decision-support platform that uses spatial data science and AI to show where business opportunities are in Brazil, from states down to census tracts, with 800+ variables for 5,500+ municipalities. Coordinated by UFRGS in an international network with MIT.",
      pt:"Plataforma gratuita de apoio à decisão que usa ciência de dados espaciais e IA para mostrar onde estão as oportunidades de negócio no Brasil, do estado ao setor censitário, com mais de 800 variáveis para mais de 5.500 municípios. Coordenada pela UFRGS numa rede internacional com o MIT."},
   tags:"Spatial data science · AI · Market potential",
   href:"https://atlasdeoportunidades.org/", link:{en:"Visit the platform", pt:"Acessar a plataforma"}}
];

const teach = [
  {y:"2024", t:{en:"Teaching Intern, Marketing Management", pt:"Estágio docente, Administração de Marketing"}, d:{en:"UFRGS School of Management · supervised by Vinícius A. Brei", pt:"Escola de Administração da UFRGS · supervisão de Vinícius A. Brei"}},
  {y:"2021", t:{en:"Teaching Assistant, Marketing Management", pt:"Monitoria, Administração de Marketing"}, d:{en:"UFCG · online · supervised by Elmano P. Cavalcanti", pt:"UFCG · online · supervisão de Elmano P. Cavalcanti"}},
  {y:"2020", t:{en:"Teaching Assistant, Service Management", pt:"Monitoria, Gestão de Serviços"}, d:{en:"UFCG · online · supervised by Elmano P. Cavalcanti", pt:"UFCG · online · supervisão de Elmano P. Cavalcanti"}}
];

const talks = [
  {y:"2026", t:"Harvard University", d:{en:"USA", pt:"EUA"}},
  {y:"2026", t:"Pontifícia Universidade Católica do Paraná", d:{en:"Brazil", pt:"Brasil"}},
  {y:"2019–23", t:"Federal University of Campina Grande", d:{en:"Brazil · five talks", pt:"Brasil · cinco palestras"}},
  {y:"2019", t:"Federal University of Rio Grande do Norte", d:{en:"Brazil", pt:"Brasil"}}
];

const reviews = "AMS Annual Conference · Consumer Behavior Review · ReMark – Brazilian Journal of Marketing · EnANPAD · EMA · SemeAD · Sppa";

/* ---------- rendering ---------- */
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const L = v => v == null ? "" : typeof v === "string" ? esc(v) : `<span lang="en">${esc(v.en)}</span><span lang="pt">${esc(v.pt)}</span>`;
const $ = id => document.getElementById(id);

$("awtop").innerHTML = awards.filter(a => a.top).map(a => `<article class="aw"><span class="y">${a.y}</span><div><b>${L(a.t)}</b><span class="o">${esc(a.o)}</span><p>${L(a.d)}</p>${a.href ? `<a href="${esc(a.href)}"><span lang="en">Announcement</span><span lang="pt">Anúncio</span></a>` : ""}</div></article>`).join("");
$("theory").innerHTML = theory.map(t => `<li>${L(t)}</li>`).join("");
$("methods").innerHTML = methods.map(t => `<li>${L(t)}</li>`).join("");
$("wplist").innerHTML = wps.map(p => `<li><span class="st">${L(p.s)}</span><div><b>${esc(p.t)}</b>${p.n ? `<p>${L(p.n)}</p>` : ""}</div></li>`).join("");
/* author strings contain trusted markup written here (the bold "me" span), so they are not escaped */
const pub = p => `<li><span class="y">${p.y}</span><div>${p.a} ${esc(p.t)} ${p.v}${p.doi ? ` <a href="https://doi.org/${esc(p.doi)}">doi:${esc(p.doi)}</a>` : ""}</div></li>`;
$("publist").innerHTML = pubs.map(pub).join("");
$("booklist").innerHTML = books.map(pub).join("");
$("conflist").innerHTML = confs.map(pub).join("");
$("projlist").innerHTML = projects.map(p => `<article class="proj"><span class="k">${L(p.k)}</span><h3>${L(p.t)}</h3><p>${L(p.d)}</p><span class="tags">${esc(p.tags)}</span>${p.href ? `<a href="${esc(p.href)}">${L(p.link)} →</a>` : ""}</article>`).join("");
const row = r => `<li><span class="y">${r.y}</span><div><b>${L(r.t)}</b><span>${L(r.d)}</span></div></li>`;
$("awmore").innerHTML = awards.filter(a => !a.top).map(row).join("");
$("teachlist").innerHTML = teach.map(row).join("");
$("talklist").innerHTML = talks.map(row).join("");
$("reviews").textContent = reviews;
$("yr").textContent = new Date().getFullYear();

/* ---------- gentle reveal on scroll (titles and main blocks only) ---------- */
if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const items = document.querySelectorAll("main section:not(.hero) h2, .aw, .awmore, .topics > div, .proj");
  const revealObs = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("in"); revealObs.unobserve(e.target); }
  }), {rootMargin:"0px 0px -8% 0px"});
  items.forEach(el => {
    const sib = [...el.parentElement.children].filter(c => c.matches(".aw, .proj, .topics > div"));
    el.style.setProperty("--d", (Math.max(0, sib.indexOf(el)) * .08) + "s");  // small stagger within a row
    el.classList.add("reveal"); revealObs.observe(el);
  });
}

/* ---------- header name: shown only once the big name has scrolled away ---------- */
const top = document.querySelector(".top");
if ("IntersectionObserver" in window) {
  top.classList.add("at-top");
  const nameObs = new IntersectionObserver(([e]) => top.classList.toggle("at-top", e.isIntersecting), {rootMargin:"-64px 0px 0px 0px"});
  nameObs.observe($("name"));
}

/* ---------- language toggle ---------- */
const root = document.documentElement, btn = $("lang");
const setLang = l => {
  root.dataset.lang = l; root.lang = l === "pt" ? "pt-BR" : "en";
  btn.textContent = l === "pt" ? "EN" : "PT";
  try { localStorage.setItem("lang", l); } catch (e) {}
};
let saved = null;
try { saved = localStorage.getItem("lang"); } catch (e) {}
setLang(saved || ((navigator.language || "").toLowerCase().startsWith("pt") ? "pt" : "en"));
btn.addEventListener("click", () => setLang(root.dataset.lang === "pt" ? "en" : "pt"));

/* ---------- hero figure: line drawing around the centred portrait ----------
   outlines only, in the accent blue. The portrait sits in the middle
   (CSS: left 28%, top 13%, width 44%), so everything here is placed
   above, below, left or right of x 0.28–0.72 W, y 0.13–0.82 H. */
const svg = $("quant"), NS = "http://www.w3.org/2000/svg";
// "style" goes through CSSOM (allowed by the page's Content-Security-Policy); other keys are attributes
const el = (n, a, txt) => { const e = document.createElementNS(NS, n); for (const k in a) k === "style" ? e.style.cssText = a[k] : e.setAttribute(k, a[k]); if (txt) e.textContent = txt; return e; };
let firstPaint = true;
const draw = () => {
  const W = svg.clientWidth || 600, H = svg.clientHeight || W * .8;
  if (firstPaint) { firstPaint = false; svg.classList.add("anim"); setTimeout(() => svg.classList.remove("anim"), 3200); }
  svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
  [...svg.children].forEach(c => c.tagName !== "title" && c.remove());
  let seed = 5; const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
  const gauss = () => Math.sqrt(-2 * Math.log(rnd() || 1e-9)) * Math.cos(2 * Math.PI * rnd());
  const fs = Math.max(13, W * .032);
  const g = el("g", {stroke:"var(--acc)", fill:"none", "stroke-linecap":"round"});
  svg.append(g);
  // class f = fades in, class w = draws itself in; --d is the delay (first paint only)
  const eq = (x, y, s, anchor, size = fs, op = .75, d = 0) => svg.append(el("text", {x, y, class:"eq f", style:`--d:${d}s`, "text-anchor":anchor, "font-size":size.toFixed(1), "fill-opacity":op}, s));

  // top: Bayes' rule, centred over the portrait
  eq(W / 2, H * .075, "p(θ | y) ∝ p(y | θ) p(θ)", "middle", fs, .75, .5);
  // bottom: hazard model (left) and k-means objective (right)
  eq(0, H * .965, "h(t | x) = h₀(t) exp(xᵀβ)", "start", fs * .85, .6, 1.6);
  eq(W, H * .965, "min Σ ‖xᵢ − μₖ‖²", "end", fs * .85, .6, 1.75);

  // clusters: two on the left, one on the right
  const cl = [[.13, .32, .055, .07], [.15, .64, .05, .065], [.87, .27, .05, .065]];
  cl.forEach(([cx, cy, sx, sy], i) => {
    const X = cx * W, Y = cy * H, cg = el("g", {class:"f", style:`--d:${.7 + i * .18}s`});
    g.append(cg);
    for (let k = 0; k < 22; k++) cg.append(el("circle", {cx:(X + gauss() * sx * W * .5).toFixed(1), cy:(Y + gauss() * sy * H * .5).toFixed(1), r:2.4, "stroke-opacity":.6, "stroke-width":1.2}));
    cg.append(el("ellipse", {cx:X, cy:Y, rx:sx * W * 1.35, ry:sy * H * 1.35, "stroke-opacity":.45, "stroke-dasharray":"4 5", "stroke-width":1.2}));
    cg.append(el("path", {d:`M${X - 6} ${Y}h12M${X} ${Y - 6}v12`, "stroke-opacity":.9, "stroke-width":1.6}));
  });

  // right: prior (dashed) → posterior (solid) on a shared axis
  const bx = W * .75, bw = W * .25, by = H * .78, bh = H * .2;
  const curve = (m, s) => { let d = ""; for (let i = 0; i <= 80; i++) { const t = i / 80;
    d += (i ? "L" : "M") + (bx + t * bw).toFixed(1) + " " + (by - Math.exp(-((t - m) ** 2) / (2 * s * s)) * bh * (.1 / s)).toFixed(1); } return d; };
  g.append(el("path", {d:`M${bx} ${by}h${bw}`, class:"w", pathLength:1, style:"--d:.9s", "stroke-opacity":.4, "stroke-width":1}));
  g.append(el("path", {d:curve(.42, .24), class:"f", style:"--d:1.15s", "stroke-opacity":.45, "stroke-width":1.4, "stroke-dasharray":"5 5"}));
  g.append(el("path", {d:curve(.6, .1), class:"w", pathLength:1, style:"--d:1.3s", "stroke-opacity":.85, "stroke-width":1.8}));
};
const ro = new ResizeObserver(draw); ro.observe(svg);
}
