"use strict";

/* أيقونات SVG أصلية بسيطة مرسومة بخطوط نظيفة */
const ICONS = {
  pill: '<rect x="4" y="9" width="16" height="7" rx="3.5" transform="rotate(-35 12 12)"/><path d="M9.5 6.5l5 5"/>',
  chat: '<path d="M21 12a8 8 0 0 1-8 8H4l2.3-2.9A8 8 0 1 1 21 12z"/><path d="M8.5 11h.01M12 11h.01M15.5 11h.01"/>',
  hand: '<path d="M8 12V6a1.6 1.6 0 0 1 3.2 0v5V4.6a1.6 1.6 0 0 1 3.2 0V11V5.4a1.6 1.6 0 0 1 3.2 0V13"/><path d="M8 12l-1.7-2.2a1.7 1.7 0 0 0-2.7 2L7 17a7 7 0 0 0 5.8 3.4h.4A6.3 6.3 0 0 0 19.5 14v-1"/>',
  wifi: '<path d="M3 10a13 13 0 0 1 18 0M6.2 13.6a8.5 8.5 0 0 1 11.6 0M9.4 17a4.2 4.2 0 0 1 5.2 0"/><path d="M12 20h.01"/>',
  robot: '<rect x="5" y="8" width="14" height="11" rx="3"/><path d="M12 8V4M8.5 4h7"/><path d="M9.5 13h.01M14.5 13h.01M9.5 16.5h5"/>',
  music: '<path d="M9 18V6l10-2v11"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="15" r="2.5"/>',
  flash: '<path d="M9 3h6l-1 5h-4z"/><path d="M10 8h4v3h-4zM10.5 11h3l-.7 10h-1.6z"/><path d="M5 5L3.5 3.5M19 5l1.5-1.5M12 1v0"/>',
  plane: '<path d="M3 11l18-7-6 16-3.5-6.5z"/><path d="M11.5 13.5L21 4"/>',
  clipboard: '<rect x="6" y="4" width="12" height="17" rx="2"/><path d="M9.5 4.5a2.5 2.5 0 0 1 5 0"/><path d="M9.5 12l2 2 3.5-4"/>',
  code: '<path d="M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 4l-3 16"/>',
  ball: '<circle cx="12" cy="12" r="9"/><path d="M12 8l3 2.2-1.2 3.6h-3.6L9 10.2zM12 3v5M20.6 9.5L15 10.2M17.5 19l-3.7-5.2M6.5 19l3.7-5.2M3.4 9.5L9 10.2"/>',
  flame: '<path d="M12 3c1 3.5-3.5 5.2-3.5 9a3.6 3.6 0 0 0 7.2 0c0-1.6-.8-2.6-1.6-3.8 2.3 1.3 3.9 3.6 3.9 6.3A6.2 6.2 0 0 1 12 21a6.2 6.2 0 0 1-6-6.5C6 8.6 10.8 6.4 12 3z"/>',
  car: '<path d="M4 16l1.6-6A2 2 0 0 1 7.5 8.5h9A2 2 0 0 1 18.4 10L20 16"/><path d="M3 16h18v4h-2.5M3 20h2.5"/><circle cx="7.5" cy="17.5" r="1.6"/><circle cx="16.5" cy="17.5" r="1.6"/>',
  tuk: '<path d="M5 20V9a7 7 0 0 1 14 0v11"/><path d="M5 14h14M9 20v-6h6v6"/><circle cx="7" cy="20" r="1.4"/><circle cx="17" cy="20" r="1.4"/>',
  school: '<path d="M3 10l9-6 9 6"/><path d="M5.5 10v9M18.5 10v9M3 21h18"/><path d="M10 21v-5h4v5"/>',
  spark: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z"/>',
  pen: '<path d="M4 20l1-4L16.5 4.5a2.1 2.1 0 0 1 3 3L8 19z"/><path d="M14.5 6.5l3 3"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a13.5 13.5 0 0 1 0 18M12 3a13.5 13.5 0 0 0 0 18"/>',
  home: '<path d="M4 11l8-7 8 7"/><path d="M6 9.5V20h12V9.5"/><path d="M10 20v-5h4v5"/>',
  grid: '<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>'
};
function icon(name){
  return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[name] || ICONS.spark) + '</svg>';
}

const CATEGORIES = { apps: "تطبيق", games: "لعبة", skills: "Skill" };

const PROJECTS = [
  { id:"capsule", name:"كبسولة", cat:"apps", icon:"pill", color:"#0f766e",
    desc:"دليل أدوية مصري أوفلاين فيه بحث وأسعار وبدائل وتنبيهات جرعات.",
    features:["بحث سريع في آلاف الأدوية من غير إنترنت","أسعار وبدائل واستخدامات وتحذيرات","تنبيه جرعة يرن حتى لو الموبايل صامت","واجهة سهلة وكبيرة مناسبة لكبار السن"] },
  { id:"wasla", name:"وصلة", cat:"apps", icon:"chat", color:"#2563eb",
    desc:"مراسلة ومكالمات صوت وفيديو من غير رقم موبايل ولا مفاتيح مدفوعة.",
    features:["تواصل بكود قصير من غير رقم موبايل","طلبات صداقة ومجموعات","ربط بالكمبيوتر عن طريق QR","خصوصية من غير إعلانات مزعجة"] },
  { id:"gestures", name:"Hand Gestures", cat:"apps", icon:"hand", color:"#7c3aed",
    desc:"تحكم في الموبايل كله بحركات إيدك قدام الكاميرا، أوفلاين بالكامل.",
    features:["تتبع حركة اليد بالكاميرا من غير إنترنت","حركات جاهزة للتنقل والتحكم","إمكانية تعليم التطبيق حركات خاصة بيك","يشتغل فوق أي تطبيق تاني"] },
  { id:"netty", name:"نتّي", cat:"apps", icon:"wifi", color:"#0891b2",
    desc:"اعرف استهلاك كل تطبيق للإنترنت واتحكم في أجهزة الراوتر من جوّه التطبيق.",
    features:["استهلاك كل تطبيق على الواي فاي والباقة","قائمة أجهزة الراوتر وحظر وفك حظر","من غير ما تفتح صفحة إعدادات الراوتر","دعم واسع لراوترات شركات الإنترنت المصرية"] },
  { id:"robo", name:"Robo", cat:"apps", icon:"robot", color:"#111827",
    desc:"وجه روبوت تفاعلي بعيون مضيئة وتعبيرات وكلام بالعامية المصرية.",
    features:["عيون سماوية مضيئة على خلفية سوداء","تعبيرات وش بتتغير مع الكلام","تتبع وشك بالكاميرا","صوت روبوتي لطيف بالعامية المصرية"] },
  { id:"ghanni", name:"غنّي وهو يعزف", cat:"apps", icon:"music", color:"#b45309",
    desc:"دندن أي لحن والتطبيق يحوّله لفرقة عربية كاملة، أوفلاين.",
    features:["يكتشف المقام الموسيقي وربع التون","عود وقانون وكمان وبيانو وطبلة","آلات مولّدة صوتيًا من غير ملفات كبيرة","يشتغل بالكامل من غير إنترنت"] },
  { id:"flashlight", name:"كشّاف مارك", cat:"apps", icon:"flash", color:"#d97706",
    desc:"كشاف تقدر تتحكم في قوة نوره بسلايدر ودرجات جاهزة.",
    features:["سلايدر للتحكم الدقيق في قوة النور","درجات جاهزة متساوية وسهلة","إضاءة شاشة بديلة عند الحاجة","من غير أي صلاحيات، وأوفلاين"] },
  { id:"airplane", name:"حارس وضع الطيران", cat:"apps", icon:"plane", color:"#15803d",
    desc:"لو حد شغّل وضع الطيران على موبايلك، التطبيق يلغيه تلقائيًا ويهتز.",
    features:["اكتشاف فوري لتشغيل وضع الطيران","محاولة إلغاء تلقائية من إعدادات سريعة","اهتزاز بس، من غير صوت ولا إنذار","سجل بكل المحاولات وإعدادات واضحة"] },
  { id:"attendance", name:"St Antony Attendance", cat:"apps", icon:"clipboard", color:"#dc2626",
    desc:"تسجيل حضور طلاب مدارس الأحد بثلاث نسخ ملونة للمراحل الثلاث.",
    features:["نسخة مستقلة لكل مرحلة بلونها وشعارها","مزامنة تلقائية مخفية من غير أكواد","QR لكل طالب وتقارير إكسل ملونة","وضع ليلي وخط واضح ما بيتكسرش"] },
  { id:"masrawy", name:"مصراوي", cat:"apps", icon:"code", color:"#0e7490",
    desc:"لغة برمجة عربية كاملة من تصميم مارك، مع محرر أكواد عربي.",
    features:["كلمات مفتاحية بالعامية المصرية","محرر عربي بتلوين أكواد وأمثلة جاهزة","رسائل خطأ مفهومة بالعربي","تحويل الكود إلى JavaScript وPython"] },
  { id:"fifawy", name:"فيفاوي", cat:"games", icon:"ball", color:"#16a34a",
    desc:"لعبة كروت كرة قدم جماعية فيها مزاد وأسئلة وتحديات بين الصحاب.",
    features:["أنماط لعب: المزاد واللاعب الخفي واقف في صفي","لعب فردي ضد الذكاء الاصطناعي أوفلاين","غرف أونلاين تلعب فيها مع صحابك","عملات وحساب يرجع بكود استعادة"] },
  { id:"walaa", name:"ولعة", cat:"games", icon:"flame", color:"#ea580c",
    desc:"لعبة كروت جماعية من 3 إلى 8 لاعبين: صوّتوا على مين أكتر واحد.",
    features:["تصويت جماعي وحكم مفاجأة","اللي يرفض الحكم ياخد ولعات","كارت حظ يحميك من الإقصاء","لعب على نفس الشبكة من غير إنترنت"] },
  { id:"astro", name:"Astro League", cat:"games", icon:"car", color:"#4f46e5",
    desc:"كرة قدم بالعربيات ثلاثية الأبعاد في أجواء فضائية، مع بوتات وملتي بلاير.",
    features:["جرافيك ثلاثي الأبعاد بمحرك خاص","لعب جماعي على نفس الشبكة","بوتات تلعب ضدك أوفلاين","نسخ للأندرويد والويندوز"] },
  { id:"tuktuk", name:"سائق التوك توك", cat:"games", icon:"tuk", color:"#ca8a04",
    desc:"سوّق توك توك في شارع مصري ثلاثي الأبعاد ووصّل الركاب.",
    features:["شارع مصري ثلاثي الأبعاد حيوي","فيزياء سواقة واقعية","ركاب ونقاط وأفضل نتيجة","يشتغل أوفلاين من غير صلاحيات"] },
  { id:"escape", name:"اهرب من المدرسة", cat:"games", icon:"school", color:"#9333ea",
    desc:"لعبة مذاكرة ثلاثية الأبعاد: جاوب صح واهرب من الوحش في ممر المدرسة.",
    features:["ممر مدرسة ووحش وثلاثة أبواب إجابات","أسئلة من منهج الصف الثاني الإعدادي","رسوم كرتونية احترافية ثلاثية الأبعاد","مذاكرة ممتعة بدل الحفظ الممل"] },
  { id:"app-builder", name:"App Builder", cat:"skills", icon:"spark", color:"#0f766e",
    desc:"مهارة كتبها مارك لتوجيه أي ذكاء اصطناعي لبناء تطبيق بالتصميم أولًا.",
    features:["يسأل عن المنصة قبل ما يصمم","يعرض تصاميم احترافية لكل الشاشات","ينتظر اختيار مارك قبل البناء","يقارن النتيجة بالتصميم قبل التسليم"] },
  { id:"design-kit", name:"Professional Design Kit", cat:"skills", icon:"pen", color:"#be185d",
    desc:"مهارة لتصميم أغلفة كتب وشهادات وملازم بشكل احترافي كامل.",
    features:["غلاف كامل: أمامي وخلفي وكعب وموك أب","أسئلة مرتبة قبل أي تصميم","شخصية كرتونية احترافية عند الطلب","من غير خطوط وشرطات حوالين النص"] },
  { id:"web-toolkit", name:"Website Builder Toolkit", cat:"skills", icon:"globe", color:"#0369a1",
    desc:"شنطة مصادر مجانية مجرّبة لبناء أي موقع احترافي بسرعة وجودة.",
    features:["مكتبات عناصر واجهة جاهزة ومتحركة","أيقونات وخطوط عربية وألوان مضمونة","مكتبات حركة وسلايدر ووظائف","قواعد تراخيص وفحص جودة قبل النشر"] }
];

const FEATURED = ["fifawy", "walaa", "masrawy", "capsule", "astro"];
const byId = Object.fromEntries(PROJECTS.map(p => [p.id, p]));

/* ---------- لوجو كل مشروع ---------- */
function logoHTML(p){
  const src = (typeof LOGOS !== "undefined" && LOGOS[p.id]) || "";
  return '<span class="card-icon logo-box"><img class="logo-img" src="' + src + '" alt="لوجو ' + p.name + '" width="192" height="192" loading="lazy"></span>';
}
document.querySelectorAll("[data-banner-logo]").forEach(el => {
  if (typeof LOGOS !== "undefined" && LOGOS[el.dataset.bannerLogo]) el.src = LOGOS[el.dataset.bannerLogo];
});
const photoEl = document.getElementById("markPhoto");
if (photoEl && typeof MARK_PHOTO !== "undefined") photoEl.src = MARK_PHOTO;

/* ---------- كروت الأعمال ---------- */
function cardHTML(p){
  return '<button class="card" type="button" data-project="' + p.id + '" data-cat="' + p.cat + '" aria-label="تفاصيل ' + p.name + '">' +
    logoHTML(p) +
    '<h3>' + p.name + '</h3><p>' + p.desc + '</p>' +
    '<span class="chip">' + CATEGORIES[p.cat] + '</span></button>';
}
document.getElementById("worksGrid").innerHTML = PROJECTS.map(cardHTML).join("");
document.getElementById("skillsGrid").innerHTML =
  PROJECTS.filter(p => p.cat === "skills").map(cardHTML).join("");

/* ---------- التبويبات ---------- */
const tabs = document.querySelectorAll(".tab");
tabs.forEach(tab => tab.addEventListener("click", () => {
  tabs.forEach(t => { t.classList.toggle("is-active", t === tab); t.setAttribute("aria-selected", t === tab); });
  const f = tab.dataset.filter;
  document.querySelectorAll("#worksGrid .card").forEach(card => {
    card.classList.toggle("is-hidden", f !== "all" && card.dataset.cat !== f);
  });
}));

/* ---------- نافذة التفاصيل ---------- */
const modal = document.getElementById("projectModal");
function openProject(id){
  const p = byId[id]; if (!p) return;
  const mi = document.getElementById("modalIcon");
  mi.innerHTML = '<img class="logo-img" src="' + ((typeof LOGOS !== "undefined" && LOGOS[p.id]) || "") + '" alt="لوجو ' + p.name + '" width="192" height="192">';
  mi.style.background = "transparent";
  document.getElementById("modalChip").textContent = CATEGORIES[p.cat];
  document.getElementById("modalTitle").textContent = p.name;
  document.getElementById("modalDesc").textContent = p.desc;
  document.getElementById("modalFeatures").innerHTML =
    p.features.map(f => "<li>" + f + "</li>").join("");
  if (typeof modal.showModal === "function") modal.showModal();
  else modal.setAttribute("open", "");
}
document.addEventListener("click", e => {
  const card = e.target.closest("[data-project]");
  if (card) openProject(card.dataset.project);
});
document.getElementById("modalClose").addEventListener("click", () => modal.close());
modal.addEventListener("click", e => { if (e.target === modal) modal.close(); });

/* ---------- سلايدر Coverflow ---------- */
const stage = document.getElementById("coverflowStage");
const dotsBox = document.getElementById("cfDots");
stage.innerHTML = FEATURED.map(id => {
  const p = byId[id];
  return '<button class="cf-card" type="button" data-project="' + p.id + '" style="background:' + p.color + '" aria-label="تفاصيل ' + p.name + '">' +
    logoHTML(p) + '<h3>' + p.name + '</h3><p>' + p.desc + '</p></button>';
}).join("");
dotsBox.innerHTML = FEATURED.map((id, i) =>
  '<button class="cf-dot" type="button" role="tab" data-index="' + i + '" aria-label="العمل المميز رقم ' + (i + 1) + '"></button>').join("");

const cfCards = [...stage.children];
const cfDots = [...dotsBox.children];
let active = 2; /* مصراوي في النص في البداية */
function layoutCoverflow(){
  cfCards.forEach((card, i) => {
    const off = i - active;
    const abs = Math.abs(off);
    card.style.transform =
      "translateX(" + (-off * 62) + "%) translateZ(" + (-abs * 150) + "px) rotateY(" + (off * 38) + "deg) scale(" + (1 - abs * 0.06) + ")";
    card.style.opacity = abs > 2 ? "0" : String(1 - abs * 0.22);
    card.style.zIndex = String(20 - abs);
    card.style.pointerEvents = abs > 2 ? "none" : "auto";
    card.setAttribute("aria-hidden", abs > 2 ? "true" : "false");
  });
  cfDots.forEach((d, i) => d.classList.toggle("is-active", i === active));
}
function goTo(i){ active = Math.max(0, Math.min(FEATURED.length - 1, i)); layoutCoverflow(); }
document.getElementById("cfNext").addEventListener("click", () => goTo(active + 1));
document.getElementById("cfPrev").addEventListener("click", () => goTo(active - 1));
cfDots.forEach(d => d.addEventListener("click", () => goTo(Number(d.dataset.index))));
cfCards.forEach((card, i) => card.addEventListener("click", e => {
  if (i !== active) { e.stopPropagation(); goTo(i); }
}, true));

let touchX = null;
stage.addEventListener("touchstart", e => { touchX = e.touches[0].clientX; }, { passive: true });
stage.addEventListener("touchend", e => {
  if (touchX === null) return;
  const dx = e.changedTouches[0].clientX - touchX;
  if (Math.abs(dx) > 42) goTo(active + (dx > 0 ? 1 : -1));
  touchX = null;
}, { passive: true });
layoutCoverflow();

/* ---------- شريط Marquee ---------- */
const words = ["تطوير أندرويد","ألعاب جماعية","تصميم واجهات عربية","مواقع","أدوات ذكاء اصطناعي","تجربة مستخدم سهلة"];
const seq = words.map(w => "<span>" + w + "</span><b>•</b>").join("");
document.getElementById("marqueeTrack").innerHTML = seq + seq;

/* ---------- أيقونات الدوك ---------- */
document.querySelectorAll(".dock-icon").forEach(el => { el.innerHTML = icon(el.dataset.icon); });

/* ---------- أسماء كاملة في سطر واحد: صغّر الخط بدل القص ---------- */
function fitNames(){
  document.querySelectorAll(".card h3, .cf-card h3, .modal h3").forEach(el => {
    el.style.fontSize = "";
    let size = parseFloat(getComputedStyle(el).fontSize);
    let guard = 40;
    while (el.scrollWidth > el.clientWidth && size > 9 && guard-- > 0) {
      size -= 0.5;
      el.style.fontSize = size + "px";
    }
  });
}
fitNames();
let fitTimer;
window.addEventListener("resize", () => { clearTimeout(fitTimer); fitTimer = setTimeout(fitNames, 120); });
if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitNames);
