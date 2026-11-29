(()=>{
"use strict";
const title=document.title;
const themes=[
["momentum","الزخم الخطي والدفع","01","12 18 1","8 15 1"],
["collision","التصادمات","02","9 13 1","4 10 1"],
["rotation","الحركة الدورانية","03","10 11 1","6 7 1"]
];
const theme=themes.find(x=>title.includes(x[1]));if(!theme)return;
document.documentElement.dataset.lesson=theme[0];
const style=document.createElement("style");style.id="lessonVisualIdentity";style.textContent=`
html[data-lesson=momentum]{--lesson-a:#047d88;--lesson-b:#1764ac;--lesson-rgb:8,145,178;--lesson-ink:#67e8f9;--lesson-dark:#071a27;--lesson-panel:#0d2635;--lesson-input:#091e2c;--lesson-light:#edf7fa;--lesson-light-card:#f6fcfd;--lesson-light-ink:#086476}
html[data-lesson=collision]{--lesson-a:#b45309;--lesson-b:#be533c;--lesson-rgb:217,119,6;--lesson-ink:#fcd38a;--lesson-dark:#21150f;--lesson-panel:#302019;--lesson-input:#261a15;--lesson-light:#fff6ea;--lesson-light-card:#fffcf6;--lesson-light-ink:#92400e}
html[data-lesson=rotation]{--lesson-a:#6d42bc;--lesson-b:#3255aa;--lesson-rgb:139,92,246;--lesson-ink:#d8b4fe;--lesson-dark:#131025;--lesson-panel:#211b38;--lesson-input:#18142b;--lesson-light:#f5f1ff;--lesson-light-card:#fcfaff;--lesson-light-ink:#6741a5}
html[data-lesson]{--grad-brand:linear-gradient(115deg,var(--lesson-a),var(--lesson-b));--shadow-glow:0 0 20px rgba(var(--lesson-rgb),.24);--lesson-tone:var(--lesson-ink);--border-strong:rgba(var(--lesson-rgb),.44)}
html[data-lesson][data-theme=dark]{--bg-primary:var(--lesson-dark);--bg-secondary:var(--lesson-input);--bg-card:var(--lesson-panel);--bg-card-hover:color-mix(in srgb,var(--lesson-panel) 86%,white);--bg-input:var(--lesson-input)}
html[data-lesson][data-theme=light]{--bg-primary:var(--lesson-light);--bg-card:var(--lesson-light-card);--bg-input:white;--bg-card-hover:var(--lesson-light);--lesson-tone:var(--lesson-light-ink)}
html[data-lesson] body{background-image:radial-gradient(ellipse 70% 40% at 92% 0%,rgba(var(--lesson-rgb),.15),transparent 75%),radial-gradient(ellipse 55% 45% at 5% 12%,rgba(var(--lesson-rgb),.07),transparent 70%)}
html[data-lesson] .hero-card{isolation:isolate;border-top:3px solid var(--lesson-a);background:linear-gradient(140deg,rgba(var(--lesson-rgb),.09),transparent 68%),var(--bg-card)}
html[data-lesson] .hero-card > :not(.lesson-motif){position:relative;z-index:1}
html[data-lesson] .lesson-motif{position:absolute;z-index:0;left:-8px;top:6px;width:min(44%,230px);height:auto;color:var(--lesson-tone);opacity:.13;pointer-events:none}
html[data-lesson] .hero-h1{color:var(--lesson-tone);-webkit-text-fill-color:currentColor}
html[data-lesson] .lesson-identity{display:flex;align-items:center;gap:8px;margin:0 0 10px;color:var(--lesson-tone);font-weight:800;font-size:.78rem;letter-spacing:0}
html[data-lesson] .lesson-identity bdi{display:inline-flex;align-items:center;justify-content:center;width:30px;height:30px;border-radius:9px;border:1px solid rgba(var(--lesson-rgb),.43);background:rgba(var(--lesson-rgb),.12);font-weight:900}
html[data-lesson] .top-header{border-top:2px solid var(--lesson-a)}
html[data-lesson] .config-card,html[data-lesson] .question-card,html[data-lesson] .results-card{border-inline-start:3px solid rgba(var(--lesson-rgb),.70)}
html[data-lesson] .stat-box{border-color:rgba(var(--lesson-rgb),.24)}
html[data-lesson] .section-heading{color:var(--lesson-tone)}
html[data-lesson] .nav-q-btn.current:not(.answered):not(.flagged){outline:2px solid var(--lesson-a);outline-offset:1px}
html[data-lesson] .lesson-exam-strip{display:flex;gap:8px;align-items:center;color:var(--lesson-tone);font-size:.75rem;font-weight:800;margin-bottom:9px}
html[data-lesson] .lesson-exam-strip::before{content:"";height:6px;width:6px;background:var(--lesson-a);border-radius:50%;flex:none}
@media(max-width:480px){html[data-lesson] .lesson-motif{width:43%;top:12px}html[data-lesson] .lesson-identity{margin-bottom:8px}}
`;
document.head.append(style);
const hero=document.querySelector(".hero-card");
if(hero&&!hero.querySelector(".lesson-identity")){
const ns="http://www.w3.org/2000/svg";
const svg=document.createElementNS(ns,"svg");svg.setAttribute("viewBox","0 0 200 150");svg.setAttribute("class","lesson-motif");svg.setAttribute("aria-hidden","true");
const drawings={rotation:'<g fill="none" stroke="currentColor" stroke-width="2"><circle cx="106" cy="77" r="56"/><circle cx="106" cy="77" r="39" stroke-dasharray="4 5"/><circle cx="106" cy="77" r="20"/><path d="M106 8V146M37 77H175M61 32L151 122M61 122L151 32"/><path d="M30 42A83 83 0 0 1 153 10l-3 13m3-13-14 0"/><path d="M174 105A74 74 0 0 1 69 144"/></g><circle cx="106" cy="77" r="5" fill="currentColor"/>',momentum:'<g fill="none" stroke="currentColor" stroke-width="2"><path d="M15 120H190M15 120V13M27 110L70 81 101 81 146 36 176 36"/><path d="M25 105H176V120H25Z" fill="currentColor" opacity=".15"/><path d="M20 24H176m-12-10 12 10-12 10M47 50H138m-12-10 12 10-12 10"/><circle cx="101" cy="81" r="5" fill="currentColor"/></g>',collision:'<g fill="none" stroke="currentColor" stroke-width="2"><circle cx="49" cy="75" r="25"/><circle cx="151" cy="75" r="25"/><path d="M9 75H25m-7-7 7 7-7 7M89 75H74m7-7-7 7 7 7M100 35V12M100 138V115M84 37L69 18M116 37L131 18M84 113L69 132M116 113L131 132"/><circle cx="100" cy="75" r="8" stroke-dasharray="3 3"/><path d="M26 111H176M26 39H176" stroke-dasharray="4 5"/></g>'};
svg.innerHTML=drawings[theme[0]];hero.prepend(svg);
const label=document.createElement("div");label.className="lesson-identity";const number=document.createElement("bdi");number.textContent=theme[2];label.append(number,document.createTextNode("فيزياء · "+theme[1]));const h=hero.querySelector(".hero-h1");if(h)h.before(label);
}
const hud=document.querySelector(".exam-hud");if(hud&&!hud.querySelector(".lesson-exam-strip")){const strip=document.createElement("div");strip.className="lesson-exam-strip";strip.textContent="الفصل "+theme[2]+" · "+theme[1];hud.prepend(strip)}
})();