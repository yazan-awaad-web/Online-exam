(()=>{
"use strict";
const title=document.title;
const themes=[
["momentum","الزخم الخطي والدفع","01","12 18 1","8 15 1"],
["collision","التصادمات","02","9 13 1","4 10 1"],
["rotation","الحركة الدورانية","03","10 11 1","6 7 1"],
["current","التيار والمقاومة","04"],
["dc","دارات التيار المستمر","05"]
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

/* Editorial lesson identity V3: one visual system from start to results. */
html[data-lesson=momentum]{--lesson-a:#087b94;--lesson-b:#2451a8;--lesson-rgb:14,165,233;--lesson-ink:#a5e8fa;--lesson-dark:#071a29;--lesson-panel:#102a3b;--lesson-input:#0b1e2e;--lesson-light:#eaf6fc;--lesson-light-card:#f9fdff;--lesson-light-ink:#075985;--lesson-edge:#38bdf8;--lesson-second:#818cf8}
html[data-lesson=collision]{--lesson-a:#ac4c18;--lesson-b:#a62945;--lesson-rgb:245,158,11;--lesson-ink:#ffce91;--lesson-dark:#21140f;--lesson-panel:#30211b;--lesson-input:#231711;--lesson-light:#fff5e9;--lesson-light-card:#fffdf8;--lesson-light-ink:#9a3412;--lesson-edge:#fbbf24;--lesson-second:#fb7185}
html[data-lesson=rotation]{--lesson-a:#7544ba;--lesson-b:#454eb5;--lesson-rgb:167,139,250;--lesson-ink:#e1d2ff;--lesson-dark:#100e23;--lesson-panel:#211c39;--lesson-input:#18152c;--lesson-light:#f3efff;--lesson-light-card:#fdfbff;--lesson-light-ink:#6040a1;--lesson-edge:#c4b5fd;--lesson-second:#60a5fa}
html[data-lesson] .top-header,html[data-lesson] .hero-card,html[data-lesson] .exam-hud,html[data-lesson] .nav-card,html[data-lesson] .config-card,html[data-lesson] .question-card,html[data-lesson] .results-card{border-color:rgba(var(--lesson-rgb),.27)}
html[data-lesson] .top-header{border-top:2px solid var(--lesson-a);background:linear-gradient(115deg,rgba(var(--lesson-rgb),.09),transparent 70%),var(--bg-card)}
html[data-lesson] .brand-title{color:var(--lesson-tone)}
html[data-lesson] .bolt-badge{background:var(--grad-brand);border:1px solid rgba(255,255,255,.22);box-shadow:0 6px 20px rgba(var(--lesson-rgb),.20),inset 0 1px 0 rgba(255,255,255,.23)}
html[data-lesson] .hero-card{border-top:0;background:radial-gradient(ellipse 75% 75% at 0% 0%,rgba(var(--lesson-rgb),.21),transparent 72%),linear-gradient(135deg,rgba(var(--lesson-rgb),.055),transparent 68%),var(--bg-card)}
html[data-lesson] .hero-card::before,html[data-lesson] .question-card::before,html[data-lesson] .results-card::before{content:"";position:absolute;top:0;left:0;right:0;height:3px;background:linear-gradient(90deg,var(--lesson-second),var(--lesson-a),var(--lesson-edge));border-radius:inherit;pointer-events:none;z-index:0}
html[data-lesson] .hero-card .lesson-motif{width:min(60%,270px);top:13px;left:-24px;opacity:.18;transform:rotate(-7deg)}
html[data-lesson] .hero-card .lesson-identity{margin:5px 0 13px;font-weight:900}
html[data-lesson] .lesson-identity bdi{width:34px;height:34px;border:0;color:white;background:var(--grad-brand);box-shadow:0 3px 12px rgba(var(--lesson-rgb),.2)}
html[data-lesson] .hero-h1{color:var(--lesson-tone);-webkit-text-fill-color:currentColor}
html[data-lesson] #heroBadgeTag,html[data-lesson] #heroSubBadgeTag{color:var(--lesson-tone);background:rgba(var(--lesson-rgb),.10);border-color:rgba(var(--lesson-rgb),.30)}
html[data-lesson] .stat-box{background:linear-gradient(150deg,rgba(var(--lesson-rgb),.09),transparent 75%),var(--bg-input);border-color:rgba(var(--lesson-rgb),.24)}
html[data-lesson] .stat-box .stat-num{color:var(--lesson-tone)}
html[data-lesson] .config-card,html[data-lesson] .question-card,html[data-lesson] .results-card{border-inline-start:1px solid rgba(var(--lesson-rgb),.27)}
html[data-lesson] .config-card .section-heading{color:var(--lesson-tone)}
html[data-lesson] .form-control:focus,html[data-lesson] .essay-num-input:focus{border-color:var(--lesson-a);box-shadow:0 0 0 3px rgba(var(--lesson-rgb),.17)}
html[data-lesson] .btn-primary-grad,html[data-lesson] .btn-next-emerald{background:var(--grad-brand);border-color:rgba(var(--lesson-rgb),.48);box-shadow:0 5px 18px -5px rgba(var(--lesson-rgb),.38)}
html[data-lesson] .btn-nav:not(:disabled){border-color:rgba(var(--lesson-rgb),.32);color:var(--lesson-tone)}
html[data-lesson] .btn-nav:hover:not(:disabled){background:rgba(var(--lesson-rgb),.12);border-color:var(--lesson-a)}
html[data-lesson] .exam-hud{background:radial-gradient(ellipse 70% 70% at 0% 0%,rgba(var(--lesson-rgb),.13),transparent 75%),var(--bg-card)}
html[data-lesson] .lesson-exam-strip{gap:9px;font-weight:900;padding-bottom:10px;margin-bottom:11px;border-bottom:1px solid rgba(var(--lesson-rgb),.22)}
html[data-lesson] .lesson-exam-strip::before{display:none}
html[data-lesson] .lesson-exam-strip .lesson-mini-icon{width:30px;height:30px;padding:5px;border-radius:9px;background:var(--grad-brand);color:white}
html[data-lesson] .lesson-exam-strip .lesson-strip-rule{flex:1;height:1px;background:linear-gradient(90deg,transparent,rgba(var(--lesson-rgb),.55))}
html[data-lesson] #hudQuestionCounter{color:var(--lesson-tone);background:rgba(var(--lesson-rgb),.13);border-color:rgba(var(--lesson-rgb),.35)}
html[data-lesson] .progress-track{background:rgba(var(--lesson-rgb),.13);border:1px solid rgba(var(--lesson-rgb),.13)}
html[data-lesson] .progress-fill{background:var(--grad-brand);box-shadow:0 0 9px rgba(var(--lesson-rgb),.37)}
html[data-lesson] .nav-header-row{color:var(--lesson-tone)}
html[data-lesson] .nav-q-btn:not(.answered):not(.flagged):not(.current){border-color:rgba(var(--lesson-rgb),.22)}
html[data-lesson] .nav-q-btn.current{border-color:var(--lesson-a);box-shadow:0 0 0 2px rgba(var(--lesson-rgb),.54)}
html[data-lesson] .nav-q-btn.current:not(.answered):not(.flagged){background:rgba(var(--lesson-rgb),.13);outline:none;color:var(--lesson-tone)}
html[data-lesson] .question-card,html[data-lesson] .results-card{position:relative}
html[data-lesson] .lesson-question-heading{display:flex;align-items:center;gap:9px;margin:0 0 14px;padding:0 0 11px;border-bottom:1px solid rgba(var(--lesson-rgb),.20);color:var(--lesson-tone)}
html[data-lesson] .lesson-question-number{display:grid;place-items:center;min-width:39px;height:39px;border-radius:12px;background:var(--grad-brand);color:white;font:800 17px Arial,sans-serif;box-shadow:0 4px 14px rgba(var(--lesson-rgb),.19)}
html[data-lesson] .lesson-question-label{display:flex;flex-direction:column;min-width:0;line-height:1.5;font-size:.83rem;font-weight:900}
html[data-lesson] .lesson-question-label small{font-size:.69rem;font-weight:600;color:var(--text-secondary)}
html[data-lesson] .lesson-question-heading .lesson-mini-icon{width:29px;height:29px;margin-inline-start:auto;color:var(--lesson-tone);opacity:.72;flex:none}
html[data-lesson] .q-meta-bar{gap:8px}
html[data-lesson] .source-chip{color:var(--text-secondary);border-color:rgba(var(--lesson-rgb),.24)}
html[data-lesson] .points-chip,html[data-lesson] .part-pts-tag{color:var(--lesson-tone);background:rgba(var(--lesson-rgb),.14)}
html[data-lesson] .option-card{border-color:rgba(var(--lesson-rgb),.22)}
html[data-lesson] .option-letter{color:var(--lesson-tone);border-color:rgba(var(--lesson-rgb),.34);background:rgba(var(--lesson-rgb),.08)}
html[data-lesson] .option-card:hover{border-color:rgba(var(--lesson-rgb),.6)}
html[data-lesson] .option-card.selected{background:rgba(var(--lesson-rgb),.15);border-color:var(--lesson-a);box-shadow:inset -3px 0 0 var(--lesson-a)}
html[data-lesson] .option-card.selected .option-letter{color:white;background:var(--grad-brand);border-color:var(--lesson-a)}
html[data-lesson] .essay-part-box{border-color:rgba(var(--lesson-rgb),.25)}
html[data-lesson] .unit-tag{color:var(--lesson-tone)}
html[data-lesson] .results-banner{position:relative;isolation:isolate;overflow:hidden;border-color:rgba(var(--lesson-rgb),.28);background:radial-gradient(ellipse 60% 100% at 0% 0%,rgba(var(--lesson-rgb),.15),transparent),var(--bg-input)}
html[data-lesson] .results-banner > :not(.lesson-result-motif){position:relative;z-index:1}
html[data-lesson] .lesson-result-motif{position:absolute;left:-18px;top:0;width:110px;height:110px;opacity:.10;color:var(--lesson-tone);z-index:0;pointer-events:none}
html[data-lesson] .lesson-result-caption{color:var(--lesson-tone);font-size:.76rem;font-weight:800;margin-bottom:8px}
html[data-lesson] .res-box{border-color:rgba(var(--lesson-rgb),.24)}
html[data-lesson] .summary-strip{border-color:rgba(var(--lesson-rgb),.20)}
html[data-lesson] .filter-pill.active{background:var(--grad-brand);border-color:var(--lesson-a);color:white}
html[data-lesson] .explanation-box{background:rgba(var(--lesson-rgb),.08);border-inline-start-color:var(--lesson-a)}
html[data-lesson] .explanation-box strong{color:var(--lesson-tone)}
html[data-lesson] .icon-btn:hover{border-color:var(--lesson-a)}
html[data-lesson] .app-footer{border-color:rgba(var(--lesson-rgb),.20)}
@media(max-width:480px){html[data-lesson] .hero-card .lesson-motif{width:56%;opacity:.13}html[data-lesson] .lesson-question-heading{gap:7px;margin-bottom:10px;padding-bottom:9px}html[data-lesson] .lesson-question-number{min-width:34px;height:34px;font-size:15px}html[data-lesson] .lesson-question-heading .lesson-mini-icon{width:24px;height:24px}}
@media(prefers-reduced-motion:reduce){html[data-lesson] .top-streak-line{animation:none}}


/* V4: restrained academic palette, coherent controls, semantic status colors. */
html[data-lesson=momentum]{--lesson-a:#176b79;--lesson-b:#24576c;--lesson-rgb:86,176,182;--lesson-ink:#b0dadd;--lesson-light-ink:#1c5964;--lesson-edge:#76c3c8;--lesson-second:#437e90;--lesson-light:#edf6f6;--lesson-light-card:#f9fcfc}
html[data-lesson=collision]{--lesson-a:#895c36;--lesson-b:#74523c;--lesson-rgb:202,161,112;--lesson-ink:#e5cfb2;--lesson-light-ink:#80532c;--lesson-edge:#d6b28a;--lesson-second:#a5825e;--lesson-light:#f7f3ed;--lesson-light-card:#fffdf9}
html[data-lesson=rotation]{--lesson-a:#3b6494;--lesson-b:#35577d;--lesson-rgb:124,163,211;--lesson-ink:#c3d9f4;--lesson-light-ink:#315d8a;--lesson-edge:#98bce6;--lesson-second:#577ba4;--lesson-light:#eef3f9;--lesson-light-card:#fbfdff}
html[data-lesson][data-theme=dark]{--bg-primary:#0c1522;--bg-secondary:#111c2b;--bg-card:#152233;--bg-card-hover:#1c2c40;--bg-input:#101c2c;--text-primary:#edf2f8;--text-secondary:#a9b8ca;--text-muted:#8294ab;--border-subtle:rgba(150,174,202,.18);--lesson-tone:var(--lesson-ink);--shadow-glow:0 5px 16px rgba(0,0,0,.18);--accent-emerald-bright:#68cfa3;--accent-emerald:#34ab80;--accent-amber:#e9bd70;--accent-rose:#f28b98}
html[data-lesson][data-theme=light]{--bg-primary:var(--lesson-light);--bg-secondary:#fff;--bg-card:var(--lesson-light-card);--bg-input:#fff;--bg-card-hover:var(--lesson-light);--text-primary:#203145;--text-secondary:#53657b;--text-muted:#63758b;--border-subtle:rgba(60,88,120,.19);--lesson-tone:var(--lesson-light-ink);--accent-emerald-bright:#087b54;--accent-emerald:#0a805a;--accent-amber:#a35e0c;--accent-rose:#b73146;--shadow-glow:0 5px 16px rgba(31,58,88,.09)}
html[data-lesson]{--grad-brand:linear-gradient(120deg,var(--lesson-a),var(--lesson-b));--border-strong:rgba(var(--lesson-rgb),.46)}
html[data-lesson] body{background-image:radial-gradient(ellipse 90% 32% at 50% 0%,rgba(var(--lesson-rgb),.065),transparent 75%)}
html[data-lesson] .top-header,html[data-lesson] .hero-card,html[data-lesson] .exam-hud,html[data-lesson] .nav-card,html[data-lesson] .config-card,html[data-lesson] .question-card,html[data-lesson] .results-card{border:1px solid var(--border-subtle);box-shadow:0 8px 22px -13px rgba(0,0,0,.35)}
html[data-lesson] .top-header{border-top:2px solid var(--lesson-a);background:var(--bg-card)}
html[data-lesson] .brand-title{color:var(--text-primary)}
html[data-lesson] .hero-card{background:radial-gradient(ellipse at 0% 0%,rgba(var(--lesson-rgb),.10),transparent 68%),var(--bg-card)}
html[data-lesson] .hero-card::before,html[data-lesson] .question-card::before,html[data-lesson] .results-card::before{height:2px;background:linear-gradient(90deg,transparent,var(--lesson-a),var(--lesson-edge))}
html[data-lesson] .hero-card .lesson-motif{opacity:.11}
html[data-lesson] .hero-h1{color:var(--text-primary);-webkit-text-fill-color:currentColor}
html[data-lesson] .hero-pills-row .pill-tag,html[data-lesson] #heroBadgeTag,html[data-lesson] #heroSubBadgeTag{color:var(--lesson-tone);background:rgba(var(--lesson-rgb),.065);border:1px solid rgba(var(--lesson-rgb),.24)}
html[data-lesson] .stat-box{background:var(--bg-input);border-color:var(--border-subtle)}
html[data-lesson] .stat-box .stat-num{color:var(--lesson-tone)}
html[data-lesson] .config-card .section-heading,html[data-lesson] .nav-header-row{color:var(--text-primary)}
html[data-lesson] .exam-hud{background:var(--bg-card)}
html[data-lesson] .lesson-exam-strip{color:var(--lesson-tone);border-color:var(--border-subtle)}
html[data-lesson] .hud-pill,html[data-lesson] .hud-pill.answered-colored,html[data-lesson] .hud-pill.streak,html[data-lesson] #hudQuestionCounter,html[data-lesson] .timer-pill:not(.danger){background:var(--bg-input);border:1px solid var(--border-subtle);color:var(--lesson-tone);box-shadow:none}
html[data-lesson] .hud-pill.streak{color:var(--text-secondary)}
html[data-lesson] .timer-pill.danger{color:var(--accent-rose);border-color:var(--accent-rose);background:rgba(220,70,92,.09)}
html[data-lesson] .tool-btn.formulas-btn,html[data-lesson] .tool-btn.formulas-btn:hover{background:rgba(var(--lesson-rgb),.08);border:1px solid rgba(var(--lesson-rgb),.38);color:var(--lesson-tone);box-shadow:none}
html[data-lesson] .btn-primary-grad,html[data-lesson] .btn-next-emerald,html[data-lesson] .btn-submit-exam,html[data-lesson] .btn-submit-exam:hover{background:var(--grad-brand);color:#fff;border:1px solid rgba(var(--lesson-rgb),.42);box-shadow:0 4px 13px rgba(0,0,0,.15)}
html[data-lesson] .btn-nav:not(:disabled){background:var(--bg-input);color:var(--lesson-tone);border-color:var(--border-subtle)}
html[data-lesson] .progress-track{background:var(--bg-input);border-color:var(--border-subtle)}
html[data-lesson] .progress-fill{background:var(--lesson-a);box-shadow:none}
html[data-lesson] .nav-q-btn:not(.answered):not(.flagged){background:var(--bg-input);border-color:var(--border-subtle);color:var(--text-secondary)}
html[data-lesson] .nav-q-btn.current,html[data-lesson] .nav-q-btn.current:not(.answered):not(.flagged){outline:0;box-shadow:none;border:2px solid var(--lesson-edge);color:var(--text-primary)}
html[data-lesson][data-theme=light] .nav-q-btn.current{border-color:var(--lesson-a)}
html[data-lesson] .nav-q-btn.answered{background:rgba(52,171,128,.14);color:var(--accent-emerald-bright);border-color:var(--accent-emerald)}
html[data-lesson] .nav-q-btn.flagged{border-color:var(--accent-amber)}
html[data-lesson] .nav-q-btn.current.answered,html[data-lesson] .nav-q-btn.current.flagged{box-shadow:0 0 0 2px var(--lesson-edge)}
html[data-lesson] .dot.ring-blue{border-color:var(--lesson-a)}
html[data-lesson] .question-card .lesson-question-heading{border-color:var(--border-subtle)}
html[data-lesson] .option-card,html[data-lesson] .essay-part-box{background:var(--bg-input);border-color:var(--border-subtle)}
html[data-lesson] .option-letter{color:var(--text-secondary);background:var(--bg-card);border-color:var(--border-subtle)}
html[data-lesson] .option-card.selected{background:rgba(var(--lesson-rgb),.11);border-color:var(--lesson-edge);box-shadow:inset -3px 0 0 var(--lesson-a)}
html[data-lesson][data-theme=light] .option-card.selected{border-color:var(--lesson-a)}
html[data-lesson] .option-card.selected .option-letter{background:var(--grad-brand);color:white;border-color:var(--lesson-a)}
html[data-lesson] .points-chip,html[data-lesson] .part-pts-tag{color:var(--lesson-tone);background:rgba(var(--lesson-rgb),.10)}
html[data-lesson] .results-banner{background:var(--bg-input);border-color:var(--border-subtle)}
html[data-lesson] .res-box,html[data-lesson] .summary-strip{border-color:var(--border-subtle)}
html[data-lesson] .res-val.cyan{color:var(--lesson-tone)}
html[data-lesson] .review-item.is-correct{border-color:var(--accent-emerald)}
html[data-lesson] .review-item.is-wrong{border-color:var(--accent-rose)}
html[data-lesson] .review-item.is-unanswered{border-color:var(--accent-amber)}
html[data-lesson] .explanation-box{background:rgba(var(--lesson-rgb),.07);border-inline-start-color:var(--lesson-a)}
html[data-lesson] .bolt-badge,html[data-lesson] .lesson-exam-strip .lesson-mini-icon,html[data-lesson] .lesson-question-number,html[data-lesson] .lesson-identity bdi{box-shadow:none}
html[data-lesson] .app-footer{border-color:var(--border-subtle)}
html[data-lesson] .shine-btn::after{opacity:.13}


/* Lesson 04 and 05: V5 academic palette extensions. */
html[data-lesson=current]{--lesson-a:#626b3f;--lesson-b:#4f6046;--lesson-rgb:163,178,117;--lesson-ink:#d6dfb5;--lesson-light-ink:#4c602f;--lesson-edge:#b9cb89;--lesson-second:#82966b;--lesson-light:#f2f5ec;--lesson-light-card:#fcfdf9}
html[data-lesson=dc]{--lesson-a:#65658e;--lesson-b:#4d587a;--lesson-rgb:164,164,207;--lesson-ink:#d9dcf3;--lesson-light-ink:#555c89;--lesson-edge:#b8bde3;--lesson-second:#828cab;--lesson-light:#f1f2fa;--lesson-light-card:#fcfcff}


/* V6 — electric chapters: vivid single-hue identities, scoped to lessons 4 and 5. */
html[data-lesson=current]{--lesson-a:#087f65;--lesson-b:#106b59;--lesson-rgb:45,212,157;--lesson-ink:#8af2cd;--lesson-edge:#49dcb0;--lesson-second:#168c78;--lesson-light-ink:#07664e;--lesson-light:#e9f8f1;--lesson-light-card:#f7fffa;--electric-bg:#071d1a;--electric-card:#102d26;--electric-input:#0a211d;--electric-hover:#174036}
html[data-lesson=dc]{--lesson-a:#6c46b7;--lesson-b:#5742a2;--lesson-rgb:167,139,250;--lesson-ink:#e0caff;--lesson-edge:#b99aff;--lesson-second:#8260ce;--lesson-light-ink:#643ba4;--lesson-light:#f1eafa;--lesson-light-card:#fdfaff;--electric-bg:#171026;--electric-card:#291e3c;--electric-input:#1b142c;--electric-hover:#35264d}
html:is([data-lesson=current],[data-lesson=dc])[data-theme=dark]{--bg-primary:var(--electric-bg);--bg-secondary:var(--electric-input);--bg-card:var(--electric-card);--bg-input:var(--electric-input);--bg-card-hover:var(--electric-hover);--border-subtle:rgba(var(--lesson-rgb),.20);--text-primary:#f4f6f9;--text-secondary:#b9c5cd}
html:is([data-lesson=current],[data-lesson=dc])[data-theme=light]{--bg-primary:var(--lesson-light);--bg-card:var(--lesson-light-card);--bg-card-hover:var(--lesson-light);--border-subtle:rgba(var(--lesson-rgb),.36)}
html:is([data-lesson=current],[data-lesson=dc]) body{background-image:radial-gradient(ellipse 100% 55% at 0% 0%,rgba(var(--lesson-rgb),.14),transparent 70%),radial-gradient(ellipse 85% 45% at 100% 40%,rgba(var(--lesson-rgb),.055),transparent 78%)}
html:is([data-lesson=current],[data-lesson=dc]) :is(.top-header,.hero-card,.exam-hud,.question-card,.results-card){border-color:rgba(var(--lesson-rgb),.34);background:linear-gradient(125deg,rgba(var(--lesson-rgb),.09),transparent 68%),var(--bg-card)}
html:is([data-lesson=current],[data-lesson=dc]) .top-header{border-top:3px solid var(--lesson-edge)}
html:is([data-lesson=current],[data-lesson=dc]) :is(.hero-card,.question-card,.results-card)::before{height:3px;background:linear-gradient(90deg,transparent,var(--lesson-a),var(--lesson-edge))}
html:is([data-lesson=current],[data-lesson=dc]) .hero-card{background:radial-gradient(ellipse 90% 110% at 0% 0%,rgba(var(--lesson-rgb),.22),transparent 72%),var(--bg-card)}
html:is([data-lesson=current],[data-lesson=dc]) .hero-card .lesson-motif{opacity:.24}
html:is([data-lesson=current],[data-lesson=dc]) .hero-h1{color:var(--lesson-tone)}
html:is([data-lesson=current],[data-lesson=dc]) :is(.hero-pills-row .pill-tag,#heroBadgeTag,#heroSubBadgeTag){background:rgba(var(--lesson-rgb),.13);border-color:rgba(var(--lesson-rgb),.43)}
html:is([data-lesson=current],[data-lesson=dc]) :is(.stat-box,.hud-pill,.hud-pill.answered-colored,.hud-pill.streak,#hudQuestionCounter,.timer-pill:not(.danger)){background:linear-gradient(135deg,rgba(var(--lesson-rgb),.10),transparent),var(--bg-input);border-color:rgba(var(--lesson-rgb),.32);color:var(--lesson-tone)}
html:is([data-lesson=current],[data-lesson=dc]) :is(.config-card,.nav-card){border-color:rgba(var(--lesson-rgb),.30)}
html:is([data-lesson=current],[data-lesson=dc]) :is(.lesson-exam-strip,.lesson-question-heading){border-bottom-color:rgba(var(--lesson-rgb),.30)}
html:is([data-lesson=current],[data-lesson=dc]) :is(.btn-primary-grad,.btn-next-emerald,.btn-submit-exam,.btn-submit-exam:hover){background:var(--grad-brand);border-color:rgba(var(--lesson-rgb),.63);box-shadow:0 5px 18px -8px rgba(var(--lesson-rgb),.5)}
html:is([data-lesson=current],[data-lesson=dc]) :is(.tool-btn.formulas-btn,.tool-btn.formulas-btn:hover){background:rgba(var(--lesson-rgb),.13);border-color:rgba(var(--lesson-rgb),.46)}
html:is([data-lesson=current],[data-lesson=dc]) .progress-fill{background:linear-gradient(90deg,var(--lesson-a),var(--lesson-edge))}
html:is([data-lesson=current],[data-lesson=dc]) .nav-q-btn.current:not(.answered):not(.flagged){background:rgba(var(--lesson-rgb),.17);border-color:var(--lesson-edge)}
html:is([data-lesson=current],[data-lesson=dc]) .option-card:not(.selected){border-color:rgba(var(--lesson-rgb),.24)}
html:is([data-lesson=current],[data-lesson=dc]) .option-card.selected{background:rgba(var(--lesson-rgb),.16);border-color:var(--lesson-edge)}
html:is([data-lesson=current],[data-lesson=dc]) :is(.points-chip,.part-pts-tag){background:rgba(var(--lesson-rgb),.15)}
html:is([data-lesson=current],[data-lesson=dc]) .results-banner{background:radial-gradient(ellipse 90% 100% at 0% 0%,rgba(var(--lesson-rgb),.15),transparent),var(--bg-input);border-color:rgba(var(--lesson-rgb),.34)}
html:is([data-lesson=current],[data-lesson=dc]) .explanation-box{background:rgba(var(--lesson-rgb),.10)}
html:is([data-lesson=current],[data-lesson=dc])[data-theme=light] :is(.nav-q-btn.current:not(.answered):not(.flagged),.option-card.selected){border-color:var(--lesson-a)}


/* V7: richly colored electric lesson identities without altering the approved first three chapters. */
html[data-lesson=current]{--lesson-a:#087d54;--lesson-b:#096c69;--lesson-rgb:44,211,154;--lesson-ink:#a1f5d2;--lesson-edge:#61e5b2;--lesson-second:#1eaa83;--lesson-light-ink:#086546;--electric-bg:#081c18;--electric-card:#12382d;--electric-input:#0b251f;--electric-hover:#194738;--electric-hero:linear-gradient(135deg,#09543f 0%,#124332 55%,#12382d 100%);--electric-hero-light:linear-gradient(135deg,#c9f3df,#edf9f2 75%);--electric-action:linear-gradient(125deg,#08794f,#08736b)}
html[data-lesson=dc]{--lesson-a:#5650b8;--lesson-b:#354baa;--lesson-rgb:151,146,255;--lesson-ink:#dedbff;--lesson-edge:#b5acff;--lesson-second:#8486ee;--lesson-light-ink:#4d449e;--electric-bg:#14172b;--electric-card:#252a4b;--electric-input:#1a1e37;--electric-hover:#303761;--electric-hero:linear-gradient(135deg,#3d387e 0%,#303565 55%,#252a4b 100%);--electric-hero-light:linear-gradient(135deg,#dedfff,#f5f4ff 78%);--electric-action:linear-gradient(125deg,#6151bc,#3d55ad)}
html:is([data-lesson=current],[data-lesson=dc]) .top-header{background:linear-gradient(120deg,rgba(var(--lesson-rgb),.15),transparent 85%),var(--bg-card);border-color:rgba(var(--lesson-rgb),.35);border-top:3px solid var(--lesson-edge)}
html:is([data-lesson=current],[data-lesson=dc])[data-theme=dark] .hero-card{background:var(--electric-hero);border-color:rgba(var(--lesson-rgb),.42)}
html:is([data-lesson=current],[data-lesson=dc])[data-theme=light] .hero-card{background:var(--electric-hero-light)}
html:is([data-lesson=current],[data-lesson=dc]) .hero-card .lesson-motif{opacity:.28}
html:is([data-lesson=current],[data-lesson=dc]) :is(.hero-h1,.brand-title){color:var(--text-primary);-webkit-text-fill-color:currentColor}
html:is([data-lesson=current],[data-lesson=dc]) .stat-box{background:rgba(var(--lesson-rgb),.13);border-color:rgba(var(--lesson-rgb),.38)}
html:is([data-lesson=current],[data-lesson=dc]) .stat-box .stat-num{color:var(--lesson-tone)}
html:is([data-lesson=current],[data-lesson=dc]) :is(.config-card,.exam-hud,.nav-card,.question-card,.results-card){background:linear-gradient(145deg,rgba(var(--lesson-rgb),.075),transparent 65%),var(--bg-card);border-color:rgba(var(--lesson-rgb),.29)}
html:is([data-lesson=current],[data-lesson=dc]) :is(.btn-primary-grad,.btn-next-emerald,.btn-submit-exam,.btn-submit-exam:hover,.bolt-badge,.lesson-question-number,.lesson-identity bdi,.lesson-exam-strip .lesson-mini-icon,.filter-pill.active){background:var(--electric-action);color:#fff;border-color:rgba(var(--lesson-rgb),.50)}
html:is([data-lesson=current],[data-lesson=dc]) :is(.hud-pill,.hud-pill.answered-colored,.hud-pill.streak,.timer-pill:not(.danger)){background:rgba(var(--lesson-rgb),.12);border-color:rgba(var(--lesson-rgb),.32);color:var(--lesson-tone)}
html:is([data-lesson=current],[data-lesson=dc]) .lesson-exam-strip{color:var(--lesson-tone)}
html:is([data-lesson=current],[data-lesson=dc]) .tool-btn.formulas-btn{background:rgba(var(--lesson-rgb),.17);color:var(--lesson-tone);border-color:rgba(var(--lesson-rgb),.45)}
html:is([data-lesson=current],[data-lesson=dc]) .option-letter{background:rgba(var(--lesson-rgb),.12);color:var(--lesson-tone);border-color:rgba(var(--lesson-rgb),.30)}
html:is([data-lesson=current],[data-lesson=dc]) .option-card.selected .option-letter{background:var(--electric-action);color:white}
html:is([data-lesson=current],[data-lesson=dc]) .option-card.selected{background:rgba(var(--lesson-rgb),.18)}
html:is([data-lesson=current],[data-lesson=dc]) .nav-q-btn.current:not(.answered):not(.flagged){background:rgba(var(--lesson-rgb),.20);color:var(--lesson-tone)}
html:is([data-lesson=current],[data-lesson=dc]) .results-banner{background:linear-gradient(135deg,rgba(var(--lesson-rgb),.17),transparent 75%),var(--bg-input)}
html:is([data-lesson=current],[data-lesson=dc]) .explanation-box{background:rgba(var(--lesson-rgb),.12)}
html:is([data-lesson=current],[data-lesson=dc])[data-theme=light] :is(.stat-box,.hud-pill,.hud-pill.answered-colored,.hud-pill.streak,.timer-pill:not(.danger),.option-letter){background:rgba(var(--lesson-rgb),.14);color:var(--lesson-light-ink)}


/* V8: distinct electric palettes, no layout changes */
html[data-lesson=current]{--lesson-a:#007f83;--lesson-b:#005a76;--lesson-rgb:35,215,205;--lesson-ink:#9ff9ed;--lesson-edge:#35e0cf;--lesson-second:#f4bd59;--lesson-light-ink:#00676b;--lesson-light:#e4f7f5;--lesson-light-card:#f5fffd;--electric-bg:#071e26;--electric-card:#10343d;--electric-input:#092831;--electric-hover:#19454b;--electric-hero:linear-gradient(125deg,#076a70,#10434e 65%,#10343d);--electric-hero-light:linear-gradient(125deg,#aeece4,#f0fffa);--electric-action:linear-gradient(120deg,#007e80,#075b83)}
html[data-lesson=dc]{--lesson-a:#185dc4;--lesson-b:#16448c;--lesson-rgb:71,161,255;--lesson-ink:#b9e0ff;--lesson-edge:#55baff;--lesson-second:#e6a16a;--lesson-light-ink:#164e9d;--lesson-light:#e9f2ff;--lesson-light-card:#f8fbff;--electric-bg:#091a34;--electric-card:#142f55;--electric-input:#0c2444;--electric-hover:#1b416d;--electric-hero:linear-gradient(125deg,#164f9e,#1b3b69 65%,#142f55);--electric-hero-light:linear-gradient(125deg,#bfdcff,#f3f8ff);--electric-action:linear-gradient(120deg,#1764c7,#16468f)}
html:is([data-lesson=current],[data-lesson=dc]) :is(.top-header,.hero-card,.config-card,.exam-hud,.nav-card,.question-card,.results-card){border-color:rgba(var(--lesson-rgb),.48)}
html:is([data-lesson=current],[data-lesson=dc]) :is(.hero-card,.question-card,.results-card)::before{height:3px;background:linear-gradient(90deg,var(--lesson-second),var(--lesson-edge),var(--lesson-a))}
html:is([data-lesson=current],[data-lesson=dc]) :is(.config-card,.exam-hud,.nav-card,.question-card,.results-card){background:linear-gradient(140deg,rgba(var(--lesson-rgb),.13),transparent 70%),var(--bg-card)}
html:is([data-lesson=current],[data-lesson=dc]) :is(.section-heading,.nav-header-row,.lesson-question-heading){color:var(--lesson-tone)}
html:is([data-lesson=current],[data-lesson=dc]) .stat-box:nth-child(3) .stat-num{color:var(--lesson-second)}
html:is([data-lesson=current],[data-lesson=dc])[data-theme=light] .stat-box:nth-child(3) .stat-num{color:#925018}
html:is([data-lesson=current],[data-lesson=dc]) .timer-pill:not(.danger){border-color:var(--lesson-second)}
html:is([data-lesson=current],[data-lesson=dc]) .option-card:not(.selected){border-color:rgba(var(--lesson-rgb),.35)}
html:is([data-lesson=current],[data-lesson=dc]) .progress-fill{background:linear-gradient(90deg,var(--lesson-a),var(--lesson-edge),var(--lesson-second))}
html:is([data-lesson=current],[data-lesson=dc]) .hero-card .lesson-motif{opacity:.30}


/* V9: extend the approved V8 visual intensity to chapters 01–03 only. */
html[data-lesson=momentum]{--lesson-a:#15794d;--lesson-b:#105c46;--lesson-rgb:61,211,144;--lesson-ink:#b0f4d0;--lesson-edge:#55e3a3;--lesson-second:#b4d978;--lesson-light-ink:#14613e;--lesson-light:#e9f8ee;--lesson-light-card:#f7fff9;--electric-bg:#0b211a;--electric-card:#143a2c;--electric-input:#0c2a20;--electric-hover:#1b4937;--electric-hero:linear-gradient(125deg,#126345,#164735 65%,#143a2c);--electric-hero-light:linear-gradient(125deg,#bcebd0,#f1fff5);--electric-action:linear-gradient(120deg,#137d4c,#12624b)}
html[data-lesson=collision]{--lesson-a:#b25615;--lesson-b:#963f22;--lesson-rgb:248,158,65;--lesson-ink:#ffdbad;--lesson-edge:#ffb55c;--lesson-second:#f5d477;--lesson-light-ink:#91420d;--lesson-light:#fff1e2;--lesson-light-card:#fffbf5;--electric-bg:#281a13;--electric-card:#442c20;--electric-input:#342219;--electric-hover:#583725;--electric-hero:linear-gradient(125deg,#8b451e,#633b23 65%,#442c20);--electric-hero-light:linear-gradient(125deg,#ffd8b1,#fff7eb);--electric-action:linear-gradient(120deg,#ac4e12,#934121)}
html[data-lesson=rotation]{--lesson-a:#7544b8;--lesson-b:#51419e;--lesson-rgb:172,139,250;--lesson-ink:#e4d4ff;--lesson-edge:#c4a8ff;--lesson-second:#91b8ff;--lesson-light-ink:#6240a0;--lesson-light:#f1ebff;--lesson-light-card:#fdfaff;--electric-bg:#19132e;--electric-card:#2e2450;--electric-input:#211937;--electric-hover:#3b2c61;--electric-hero:linear-gradient(125deg,#54378e,#3c2e66 65%,#2e2450);--electric-hero-light:linear-gradient(125deg,#ddcaff,#faf6ff);--electric-action:linear-gradient(120deg,#7546b4,#53419e)}
html:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme=dark]{--bg-primary:var(--electric-bg);--bg-secondary:var(--electric-input);--bg-card:var(--electric-card);--bg-input:var(--electric-input);--bg-card-hover:var(--electric-hover);--border-subtle:rgba(var(--lesson-rgb),.20);--text-primary:#f4f6f9;--text-secondary:#b9c5cd}
html:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme=light]{--bg-primary:var(--lesson-light);--bg-card:var(--lesson-light-card);--bg-card-hover:var(--lesson-light);--border-subtle:rgba(var(--lesson-rgb),.36)}
html:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation]) body{background-image:radial-gradient(ellipse 100% 55% at 0% 0%,rgba(var(--lesson-rgb),.14),transparent 70%),radial-gradient(ellipse 85% 45% at 100% 40%,rgba(var(--lesson-rgb),.055),transparent 78%)}
html:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation]) :is(.top-header,.hero-card,.exam-hud,.question-card,.results-card){border-color:rgba(var(--lesson-rgb),.34);background:linear-gradient(125deg,rgba(var(--lesson-rgb),.09),transparent 68%),var(--bg-card)}
html:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation]) .top-header{border-top:3px solid var(--lesson-edge)}
html:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation]) :is(.hero-card,.question-card,.results-card)::before{height:3px;background:linear-gradient(90deg,transparent,var(--lesson-a),var(--lesson-edge))}
html:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation]) .hero-card{background:radial-gradient(ellipse 90% 110% at 0% 0%,rgba(var(--lesson-rgb),.22),transparent 72%),var(--bg-card)}
html:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation]) .hero-card .lesson-motif{opacity:.24}
html:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation]) .hero-h1{color:var(--lesson-tone)}
html:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation]) :is(.hero-pills-row .pill-tag,#heroBadgeTag,#heroSubBadgeTag){background:rgba(var(--lesson-rgb),.13);border-color:rgba(var(--lesson-rgb),.43)}
html:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation]) :is(.stat-box,.hud-pill,.hud-pill.answered-colored,.hud-pill.streak,#hudQuestionCounter,.timer-pill:not(.danger)){background:linear-gradient(135deg,rgba(var(--lesson-rgb),.10),transparent),var(--bg-input);border-color:rgba(var(--lesson-rgb),.32);color:var(--lesson-tone)}
html:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation]) :is(.config-card,.nav-card){border-color:rgba(var(--lesson-rgb),.30)}
html:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation]) :is(.lesson-exam-strip,.lesson-question-heading){border-bottom-color:rgba(var(--lesson-rgb),.30)}
html:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation]) :is(.btn-primary-grad,.btn-next-emerald,.btn-submit-exam,.btn-submit-exam:hover){background:var(--grad-brand);border-color:rgba(var(--lesson-rgb),.63);box-shadow:0 5px 18px -8px rgba(var(--lesson-rgb),.5)}
html:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation]) :is(.tool-btn.formulas-btn,.tool-btn.formulas-btn:hover){background:rgba(var(--lesson-rgb),.13);border-color:rgba(var(--lesson-rgb),.46)}
html:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation]) .progress-fill{background:linear-gradient(90deg,var(--lesson-a),var(--lesson-edge))}
html:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation]) .nav-q-btn.current:not(.answered):not(.flagged){background:rgba(var(--lesson-rgb),.17);border-color:var(--lesson-edge)}
html:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation]) .option-card:not(.selected){border-color:rgba(var(--lesson-rgb),.24)}
html:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation]) .option-card.selected{background:rgba(var(--lesson-rgb),.16);border-color:var(--lesson-edge)}
html:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation]) :is(.points-chip,.part-pts-tag){background:rgba(var(--lesson-rgb),.15)}
html:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation]) .results-banner{background:radial-gradient(ellipse 90% 100% at 0% 0%,rgba(var(--lesson-rgb),.15),transparent),var(--bg-input);border-color:rgba(var(--lesson-rgb),.34)}
html:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation]) .explanation-box{background:rgba(var(--lesson-rgb),.10)}
html:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme=light] :is(.nav-q-btn.current:not(.answered):not(.flagged),.option-card.selected){border-color:var(--lesson-a)}
html:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation]) .top-header{background:linear-gradient(120deg,rgba(var(--lesson-rgb),.15),transparent 85%),var(--bg-card);border-color:rgba(var(--lesson-rgb),.35);border-top:3px solid var(--lesson-edge)}
html:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme=dark] .hero-card{background:var(--electric-hero);border-color:rgba(var(--lesson-rgb),.42)}
html:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme=light] .hero-card{background:var(--electric-hero-light)}
html:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation]) .hero-card .lesson-motif{opacity:.28}
html:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation]) :is(.hero-h1,.brand-title){color:var(--text-primary);-webkit-text-fill-color:currentColor}
html:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation]) .stat-box{background:rgba(var(--lesson-rgb),.13);border-color:rgba(var(--lesson-rgb),.38)}
html:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation]) .stat-box .stat-num{color:var(--lesson-tone)}
html:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation]) :is(.config-card,.exam-hud,.nav-card,.question-card,.results-card){background:linear-gradient(145deg,rgba(var(--lesson-rgb),.075),transparent 65%),var(--bg-card);border-color:rgba(var(--lesson-rgb),.29)}
html:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation]) :is(.btn-primary-grad,.btn-next-emerald,.btn-submit-exam,.btn-submit-exam:hover,.bolt-badge,.lesson-question-number,.lesson-identity bdi,.lesson-exam-strip .lesson-mini-icon,.filter-pill.active){background:var(--electric-action);color:#fff;border-color:rgba(var(--lesson-rgb),.50)}
html:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation]) :is(.hud-pill,.hud-pill.answered-colored,.hud-pill.streak,.timer-pill:not(.danger)){background:rgba(var(--lesson-rgb),.12);border-color:rgba(var(--lesson-rgb),.32);color:var(--lesson-tone)}
html:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation]) .lesson-exam-strip{color:var(--lesson-tone)}
html:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation]) .tool-btn.formulas-btn{background:rgba(var(--lesson-rgb),.17);color:var(--lesson-tone);border-color:rgba(var(--lesson-rgb),.45)}
html:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation]) .option-letter{background:rgba(var(--lesson-rgb),.12);color:var(--lesson-tone);border-color:rgba(var(--lesson-rgb),.30)}
html:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation]) .option-card.selected .option-letter{background:var(--electric-action);color:white}
html:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation]) .option-card.selected{background:rgba(var(--lesson-rgb),.18)}
html:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation]) .nav-q-btn.current:not(.answered):not(.flagged){background:rgba(var(--lesson-rgb),.20);color:var(--lesson-tone)}
html:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation]) .results-banner{background:linear-gradient(135deg,rgba(var(--lesson-rgb),.17),transparent 75%),var(--bg-input)}
html:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation]) .explanation-box{background:rgba(var(--lesson-rgb),.12)}
html:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme=light] :is(.stat-box,.hud-pill,.hud-pill.answered-colored,.hud-pill.streak,.timer-pill:not(.danger),.option-letter){background:rgba(var(--lesson-rgb),.14);color:var(--lesson-light-ink)}
html:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation]) :is(.top-header,.hero-card,.config-card,.exam-hud,.nav-card,.question-card,.results-card){border-color:rgba(var(--lesson-rgb),.48)}
html:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation]) :is(.hero-card,.question-card,.results-card)::before{height:3px;background:linear-gradient(90deg,var(--lesson-second),var(--lesson-edge),var(--lesson-a))}
html:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation]) :is(.config-card,.exam-hud,.nav-card,.question-card,.results-card){background:linear-gradient(140deg,rgba(var(--lesson-rgb),.13),transparent 70%),var(--bg-card)}
html:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation]) :is(.section-heading,.nav-header-row,.lesson-question-heading){color:var(--lesson-tone)}
html:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation]) .stat-box:nth-child(3) .stat-num{color:var(--lesson-second)}
html:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme=light] .stat-box:nth-child(3) .stat-num{color:#925018}
html:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation]) .timer-pill:not(.danger){border-color:var(--lesson-second)}
html:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation]) .option-card:not(.selected){border-color:rgba(var(--lesson-rgb),.35)}
html:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation]) .progress-fill{background:linear-gradient(90deg,var(--lesson-a),var(--lesson-edge),var(--lesson-second))}
html:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation]) .hero-card .lesson-motif{opacity:.30}

/* V10 calm study surfaces */
html[data-lesson=momentum]{--lesson-a:#33765b;--lesson-b:#285c49;--lesson-rgb:103,181,143;--lesson-ink:#b4dfc6;--lesson-edge:#85c6a5;--lesson-light-ink:#285e46}
html[data-lesson=collision]{--lesson-a:#99643d;--lesson-b:#815236;--lesson-rgb:205,155,103;--lesson-ink:#e8c8a5;--lesson-edge:#d3a877;--lesson-light-ink:#80522f}
html[data-lesson=rotation]{--lesson-a:#7460a0;--lesson-b:#594d86;--lesson-rgb:169,151,211;--lesson-ink:#d6caef;--lesson-edge:#b4a2dc;--lesson-light-ink:#64518d}
html[data-lesson=current]{--lesson-a:#287e80;--lesson-b:#27636d;--lesson-rgb:99,184,180;--lesson-ink:#b0dedb;--lesson-edge:#80c7c3;--lesson-light-ink:#236367}
html[data-lesson=dc]{--lesson-a:#386fac;--lesson-b:#315789;--lesson-rgb:112,163,221;--lesson-ink:#bdd6f3;--lesson-edge:#91b8e5;--lesson-light-ink:#315f94}
html[data-lesson]{--electric-action:linear-gradient(125deg,var(--lesson-a),var(--lesson-b));--grad-brand:var(--electric-action)}
html[data-lesson][data-theme=dark]{--bg-primary:#111823;--bg-secondary:#151e2b;--bg-card:#1a2533;--bg-input:#141e2b;--bg-card-hover:#222f40;--text-primary:#e8edf4;--text-secondary:#bbc6d4;--text-muted:#99a9bb;--border-subtle:rgba(165,183,205,.18);--lesson-tone:var(--lesson-ink)}
html[data-lesson][data-theme=light]{--bg-primary:#f0f3f7;--bg-secondary:#fafbfd;--bg-card:#fff;--bg-input:#f8fafc;--bg-card-hover:#edf2f7;--text-primary:#253448;--text-secondary:#526478;--text-muted:#607286;--border-subtle:rgba(75,99,128,.19);--lesson-tone:var(--lesson-light-ink)}
html[data-lesson] body{background-image:radial-gradient(ellipse 80% 30% at 50% 0%,rgba(var(--lesson-rgb),.035),transparent 80%)}
html[data-lesson] :is(.top-header,.config-card,.exam-hud,.nav-card,.question-card,.results-card){background:var(--bg-card);border-color:var(--border-subtle)}
html[data-lesson] .top-header{border-top:2px solid var(--lesson-a)}
html[data-lesson][data-theme=dark] .hero-card,html[data-lesson][data-theme=light] .hero-card{background:linear-gradient(125deg,rgba(var(--lesson-rgb),.085),transparent 65%),var(--bg-card);border-color:rgba(var(--lesson-rgb),.28)}
html[data-lesson] :is(.hero-card,.question-card,.results-card)::before{height:3px;background:linear-gradient(90deg,var(--lesson-a),var(--lesson-edge),transparent)}
html[data-lesson] .hero-card .lesson-motif{opacity:.11}
html[data-lesson] :is(.hero-h1,.brand-title){color:var(--text-primary)}
html[data-lesson] :is(.stat-box,.hud-pill,.hud-pill.answered-colored,.hud-pill.streak,#hudQuestionCounter,.timer-pill:not(.danger)){background:var(--bg-input);border-color:var(--border-subtle);color:var(--text-primary)}
html[data-lesson] .timer-pill:not(.danger){border-color:rgba(var(--lesson-rgb),.38)}
html[data-lesson] .stat-box .stat-num,html[data-lesson][data-theme=light] .stat-box:nth-child(3) .stat-num{color:var(--lesson-tone)}
html[data-lesson] :is(.hero-pills-row .pill-tag,#heroBadgeTag,#heroSubBadgeTag,.tool-btn.formulas-btn,.tool-btn.formulas-btn:hover){background:rgba(var(--lesson-rgb),.075);border-color:rgba(var(--lesson-rgb),.32);color:var(--lesson-tone)}
html[data-lesson] :is(.btn-primary-grad,.btn-next-emerald,.btn-submit-exam,.btn-submit-exam:hover,.bolt-badge,.lesson-question-number,.lesson-identity bdi,.lesson-exam-strip .lesson-mini-icon,.filter-pill.active){background:var(--electric-action);color:#fff;border-color:rgba(var(--lesson-rgb),.32);box-shadow:none}
html[data-lesson] :is(.section-heading,.nav-header-row,.lesson-question-heading,.lesson-exam-strip){color:var(--lesson-tone)}
html[data-lesson] :is(.lesson-exam-strip,.lesson-question-heading){border-color:var(--border-subtle)}
html[data-lesson] .option-card:not(.selected){background:var(--bg-input);border-color:var(--border-subtle)}
html[data-lesson] .option-letter{background:var(--bg-card);border-color:var(--border-subtle);color:var(--lesson-tone)}
html[data-lesson] .option-card.selected{background:rgba(var(--lesson-rgb),.11);border-color:var(--lesson-edge)}
html[data-lesson][data-theme=light] .option-card.selected{border-color:var(--lesson-a)}
html[data-lesson] .option-card.selected .option-letter{background:var(--electric-action);color:#fff}
html[data-lesson] .nav-q-btn.current:not(.answered):not(.flagged){background:rgba(var(--lesson-rgb),.10);color:var(--lesson-tone)}
html[data-lesson] .progress-fill{background:linear-gradient(90deg,var(--lesson-a),var(--lesson-edge))}
html[data-lesson] :is(.points-chip,.part-pts-tag,.explanation-box){background:rgba(var(--lesson-rgb),.075)}
html[data-lesson] .results-banner{background:var(--bg-input);border-color:var(--border-subtle)}


/* V12 balanced two-tone identities, lessons 01–03 only */
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme][data-theme=dark]{--bg-primary:#111923;--bg-secondary:#151f2a;--bg-card:#1b2734;--bg-input:#141e29;--bg-card-hover:#253343;--text-primary:#e7edf4;--text-secondary:#b9c5d2;--text-muted:#99a9b9;--lesson-tone:var(--lesson-ink);--border-subtle:rgba(165,183,205,.20)}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme][data-theme=light]{--bg-primary:#eef2f5;--bg-secondary:#f8fafb;--bg-card:#fcfdfe;--bg-input:#f3f6f8;--bg-card-hover:#e9eef2;--text-primary:#263547;--text-secondary:#526478;--text-muted:#617387;--lesson-tone:var(--lesson-light-ink);--border-subtle:rgba(75,99,128,.22)}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] body{background-image:none}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] :is(.top-header,.hero-card,.config-card,.exam-hud,.nav-card,.question-card,.results-card){background:var(--bg-card);border-color:var(--border-subtle);box-shadow:0 5px 18px -12px rgba(0,0,0,.30)}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] .hero-card{background:linear-gradient(125deg,rgba(var(--lesson-rgb),.06),transparent 70%),var(--bg-card)}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] .top-header{border-top:2px solid var(--lesson-a)}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] :is(.hero-card,.question-card,.results-card)::before{height:2px;background:linear-gradient(90deg,var(--lesson-edge),var(--lesson-a),transparent)}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] .hero-card .lesson-motif{opacity:.09}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] :is(.hero-h1,.brand-title,.section-heading,.nav-header-row){color:var(--text-primary)}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] :is(.hero-pills-row .pill-tag,#heroBadgeTag,#heroSubBadgeTag,.tool-btn.formulas-btn,.tool-btn.formulas-btn:hover){background:rgba(var(--lesson-rgb),.07);border-color:rgba(var(--lesson-rgb),.30);color:var(--lesson-tone);box-shadow:none}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] :is(.stat-box,.hud-pill,.hud-pill.answered-colored,.hud-pill.streak,#hudQuestionCounter,.timer-pill:not(.danger)){background:var(--bg-input);border-color:var(--border-subtle);color:var(--text-primary);box-shadow:none}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] .stat-box .stat-num,html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] .stat-box:nth-child(3) .stat-num{color:var(--lesson-tone)}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] :is(.btn-primary-grad,.btn-next-emerald,.btn-submit-exam,.btn-submit-exam:hover,.bolt-badge,.lesson-question-number,.lesson-identity bdi,.lesson-exam-strip .lesson-mini-icon,.filter-pill.active){background:var(--electric-action);color:#fff;border-color:rgba(var(--lesson-rgb),.34);box-shadow:none}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] :is(.lesson-exam-strip,.lesson-question-heading){border-color:var(--border-subtle);color:var(--lesson-tone)}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] .option-card:not(.selected){background:var(--bg-input);border-color:var(--border-subtle)}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] .option-letter{background:var(--bg-card);border-color:var(--border-subtle);color:var(--lesson-tone)}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] .option-card.selected{background:rgba(var(--lesson-rgb),.10);border-color:var(--lesson-edge)}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme][data-theme=light] .option-card.selected{border-color:var(--lesson-a)}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] .option-card.selected .option-letter{background:var(--electric-action);color:white}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] .nav-q-btn.current:not(.answered):not(.flagged){background:rgba(var(--lesson-rgb),.10);color:var(--lesson-tone)}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] .progress-fill{background:linear-gradient(90deg,var(--lesson-a),var(--lesson-edge));box-shadow:none}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] :is(.points-chip,.part-pts-tag,.explanation-box){background:rgba(var(--lesson-rgb),.07)}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] .results-banner{background:var(--bg-input);border-color:var(--border-subtle)}

html[data-lesson][data-lesson=momentum][data-theme]{--lesson-a:#28765f;--lesson-b:#285b62;--lesson-rgb:99,171,148;--lesson-ink:#c0e5d6;--lesson-edge:#79bca5;--lesson-second:#8bbbc0;--lesson-light-ink:#235f53;--electric-action:linear-gradient(125deg,#28765f,#285b62);--grad-brand:var(--electric-action)}
html[data-lesson][data-lesson=momentum][data-theme][data-theme=dark]{--bg-primary:#122522;--bg-secondary:#192e2a;--bg-card:#203b35;--bg-input:#172e2b;--bg-card-hover:#29483f;--border-subtle:rgba(var(--lesson-rgb),.26);--study-hero:linear-gradient(125deg,#2a5045,#24414a);--study-panel:linear-gradient(145deg,#203b35,#192e2a)}
html[data-lesson][data-lesson=momentum][data-theme][data-theme=light]{--bg-primary:#eaf3ef;--bg-secondary:#f2f8f5;--bg-card:#f9fcfa;--bg-input:#eef6f2;--bg-card-hover:#e0eee7;--border-subtle:rgba(var(--lesson-rgb),.35);--study-hero:linear-gradient(125deg,#d7eae0,#dcebed);--study-panel:linear-gradient(145deg,#f9fcfa,#f2f8f5)}

html[data-lesson][data-lesson=collision][data-theme]{--lesson-a:#376c91;--lesson-b:#405f79;--lesson-rgb:116,167,201;--lesson-ink:#c8e0ef;--lesson-edge:#88b5d2;--lesson-second:#c9a67d;--lesson-light-ink:#315b78;--electric-action:linear-gradient(125deg,#376c91,#405f79);--grad-brand:var(--electric-action)}
html[data-lesson][data-lesson=collision][data-theme][data-theme=dark]{--bg-primary:#152333;--bg-secondary:#1c2d40;--bg-card:#263e54;--bg-input:#1d3044;--bg-card-hover:#2e4a61;--border-subtle:rgba(var(--lesson-rgb),.26);--study-hero:linear-gradient(125deg,#345571,#293c53);--study-panel:linear-gradient(145deg,#263e54,#1c2d40)}
html[data-lesson][data-lesson=collision][data-theme][data-theme=light]{--bg-primary:#edf3f8;--bg-secondary:#f3f7fb;--bg-card:#fafcfe;--bg-input:#eef4f9;--bg-card-hover:#e0ebf4;--border-subtle:rgba(var(--lesson-rgb),.35);--study-hero:linear-gradient(125deg,#dae8f4,#e9e4dc);--study-panel:linear-gradient(145deg,#fafcfe,#f3f7fb)}

html[data-lesson][data-lesson=rotation][data-theme]{--lesson-a:#7460a4;--lesson-b:#4f6396;--lesson-rgb:161,146,208;--lesson-ink:#e0d7f5;--lesson-edge:#b6a5df;--lesson-second:#96b1dc;--lesson-light-ink:#5b4986;--electric-action:linear-gradient(125deg,#7460a4,#4f6396);--grad-brand:var(--electric-action)}
html[data-lesson][data-lesson=rotation][data-theme][data-theme=dark]{--bg-primary:#201e32;--bg-secondary:#29263d;--bg-card:#36314e;--bg-input:#29273f;--bg-card-hover:#423b5c;--border-subtle:rgba(var(--lesson-rgb),.26);--study-hero:linear-gradient(125deg,#4b4068,#333c59);--study-panel:linear-gradient(145deg,#36314e,#29263d)}
html[data-lesson][data-lesson=rotation][data-theme][data-theme=light]{--bg-primary:#f1eef7;--bg-secondary:#f7f4fa;--bg-card:#fcfaff;--bg-input:#f1edf8;--bg-card-hover:#e9e3f3;--border-subtle:rgba(var(--lesson-rgb),.35);--study-hero:linear-gradient(125deg,#e7def3,#dfe7f5);--study-panel:linear-gradient(145deg,#fcfaff,#f7f4fa)}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] body{background-image:radial-gradient(ellipse 85% 36% at 10% 0%,rgba(var(--lesson-rgb),.08),transparent 80%)}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] :is(.top-header,.config-card,.exam-hud,.nav-card,.question-card,.results-card){background:var(--study-panel);border-color:var(--border-subtle)}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] .hero-card{background:var(--study-hero);border-color:rgba(var(--lesson-rgb),.37)}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] .hero-card .lesson-motif{opacity:.16}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] :is(.hero-card,.question-card,.results-card)::before{background:linear-gradient(90deg,var(--lesson-edge),var(--lesson-a));height:2px}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] :is(.hero-pills-row .pill-tag,#heroBadgeTag,#heroSubBadgeTag){background:rgba(var(--lesson-rgb),.09);border-color:rgba(var(--lesson-rgb),.36)}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] .stat-box:nth-child(3) .stat-num{color:var(--lesson-second)}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme][data-theme=light] .stat-box:nth-child(3) .stat-num{color:var(--lesson-light-ink)}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] .app-footer.v7-footer{background:var(--study-panel);border-color:var(--border-subtle)}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] .v7-footer-line{background:var(--border-subtle)}

/* V13: neutral reading surfaces, concentrated two-tone accents. Lessons 01–03 only. */
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme][data-theme=dark]{--bg-primary:#10151c;--bg-secondary:#171d26;--bg-card:#202731;--bg-input:#171e27;--bg-card-hover:#2a3440;--text-primary:#eaf0f6;--text-secondary:#bdc8d5;--text-muted:#9eacbd;--border-subtle:#35404d;--accent-secondary-ink:var(--lesson-second)}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme][data-theme=light]{--bg-primary:#edf0f4;--bg-secondary:#f4f6f8;--bg-card:#fcfdfe;--bg-input:#f0f3f6;--bg-card-hover:#e7ecf1;--text-primary:#243244;--text-secondary:#4e6073;--text-muted:#607185;--border-subtle:#d2dae3;--accent-secondary-ink:var(--lesson-light-ink)}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] body{background-color:var(--bg-primary);background-image:none}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] :is(.top-header,.config-card,.exam-hud,.nav-card,.question-card,.results-card,.app-footer.v7-footer){background:var(--bg-card);border-color:var(--border-subtle);box-shadow:0 5px 18px -13px rgba(0,0,0,.24)}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] .top-header{border-top:2px solid var(--border-subtle)}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] .hero-card{background:radial-gradient(ellipse 65% 48% at 0% 0%,rgba(var(--lesson-rgb),.16),transparent 90%),var(--bg-card);border-color:var(--border-subtle)}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] .hero-card .lesson-motif{opacity:.18;color:var(--lesson-tone)}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] :is(.hero-card,.question-card,.results-card)::before{height:3px;background:linear-gradient(90deg,var(--lesson-a),var(--lesson-second) 55%,transparent)}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] :is(.section-heading,.nav-header-row,.hero-h1,.brand-title){color:var(--text-primary)}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] :is(.stat-box,.hud-pill,.hud-pill.answered-colored,.hud-pill.streak,#hudQuestionCounter,.timer-pill:not(.danger),.form-control,.legend-bar,.icon-btn){background:var(--bg-input);border-color:var(--border-subtle);color:var(--text-primary)}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] .form-control::placeholder{color:var(--text-muted)}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] .stat-box .stat-num{color:var(--lesson-tone)}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] .stat-box:nth-child(3) .stat-num{color:var(--accent-secondary-ink)}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] :is(.hero-pills-row .pill-tag,#heroBadgeTag,#heroSubBadgeTag){background:rgba(var(--lesson-rgb),.08);border-color:rgba(var(--lesson-rgb),.30);color:var(--lesson-tone)}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] :is(.btn-primary-grad,.btn-next-emerald,.btn-submit-exam,.btn-submit-exam:hover,.bolt-badge,.lesson-question-number,.lesson-identity bdi,.lesson-exam-strip .lesson-mini-icon,.filter-pill.active){background:var(--electric-action);border-color:rgba(var(--lesson-rgb),.42);color:#fff}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] .tool-btn.formulas-btn{background:rgba(var(--lesson-rgb),.08);border-color:rgba(var(--lesson-rgb),.35);color:var(--lesson-tone)}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] .option-card:not(.selected){background:var(--bg-input);border-color:var(--border-subtle)}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] .results-banner{background:var(--bg-input);border-color:var(--border-subtle)}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] .v7-footer-line{background:var(--border-subtle)}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] .v7-footer-sub,html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] .v7-footer-contact{color:var(--text-secondary)}

/* V14: localized technical highlights and contrasting start/submit buttons. */
html[data-lesson][data-lesson=momentum][data-theme]{--lesson-a:#247e69;--lesson-b:#326f76;--lesson-rgb:82,183,156;--lesson-ink:#a4e2ce;--lesson-edge:#70cfb4;--lesson-light-ink:#205e50;--electric-action:linear-gradient(125deg,#247e69,#326f76);--grad-brand:var(--electric-action);--cta-action:linear-gradient(125deg,#355e9e,#48558b)}
html[data-lesson][data-lesson=collision][data-theme]{--lesson-a:#246e91;--lesson-b:#34617e;--lesson-rgb:75,184,218;--lesson-ink:#9ce4f7;--lesson-edge:#65d4ef;--lesson-light-ink:#165b76;--electric-action:linear-gradient(125deg,#246e91,#34617e);--grad-brand:var(--electric-action);--cta-action:linear-gradient(125deg,#80602f,#986c3a)}
html[data-lesson][data-lesson=rotation][data-theme]{--lesson-a:#7160a1;--lesson-b:#555f95;--lesson-rgb:161,143,222;--lesson-ink:#d5c9f6;--lesson-edge:#b7a5ef;--lesson-light-ink:#594686;--electric-action:linear-gradient(125deg,#7160a1,#555f95);--grad-brand:var(--electric-action);--cta-action:linear-gradient(125deg,#276d70,#326c91)}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme][data-theme=dark]{--bg-primary:#101722;--bg-secondary:#151e29;--bg-card:#1e2836;--bg-input:#151f2a;--bg-card-hover:#273545;--text-primary:#eef3f8;--text-secondary:#bec9d6;--text-muted:#9baabd;--border-subtle:#354352;--stat-gold:#efc675;--stat-gold-glow:239,198,117}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme][data-theme=light]{--bg-primary:#edf1f5;--bg-secondary:#f4f7fa;--bg-card:#fcfdff;--bg-input:#f1f5f8;--bg-card-hover:#e6edf4;--text-primary:#243244;--text-secondary:#506174;--text-muted:#627487;--border-subtle:#cdd8e3;--stat-gold:#805919}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] body{background-color:var(--bg-primary);background-image:none}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] .hero-card{background:radial-gradient(ellipse 75% 48% at 0% 0%,rgba(var(--lesson-rgb),.13),transparent 82%),var(--bg-card);border-color:var(--border-subtle)}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] .hero-card .lesson-motif{opacity:.22}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] .hero-card #heroBadgeTag{position:relative;isolation:isolate;border:1px solid var(--lesson-edge);color:var(--lesson-tone);background:linear-gradient(115deg,rgba(var(--lesson-rgb),.12),transparent 65%),var(--bg-input);box-shadow:inset 0 0 10px rgba(var(--lesson-rgb),.12),0 0 9px rgba(var(--lesson-rgb),.18)}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] .hero-card #heroBadgeTag::before,html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] .hero-card #heroBadgeTag::after{content:"";position:absolute;width:26%;height:3px;pointer-events:none;background:var(--lesson-edge);opacity:.8}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] .hero-card #heroBadgeTag::before{top:-1px;left:14%;clip-path:polygon(0 0,100% 0,91% 100%,9% 100%)}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] .hero-card #heroBadgeTag::after{bottom:-1px;right:14%;clip-path:polygon(0 100%,100% 100%,91% 0,9% 0)}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] .hero-card #heroSubBadgeTag{background:var(--bg-input);border-color:var(--border-subtle);color:var(--text-secondary);box-shadow:none}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] .hero-card .lesson-identity{width:fit-content;max-width:100%;border:1px solid var(--lesson-edge);border-radius:12px;padding:0 0 0 10px;background:rgba(var(--lesson-rgb),.055);color:var(--lesson-tone)}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] .hero-card .lesson-identity bdi{background:rgba(var(--lesson-rgb),.14);color:var(--lesson-tone);border:1px solid rgba(var(--lesson-rgb),.45);box-shadow:none}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] .bolt-badge{background:rgba(var(--lesson-rgb),.11);border:1px solid rgba(var(--lesson-rgb),.48);color:var(--lesson-tone);box-shadow:0 0 9px rgba(var(--lesson-rgb),.13)}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] .hero-card .stat-box{background:var(--bg-input);border-color:var(--border-subtle)}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] .hero-card :is(#bankTotalCount,#bankEssayCount){color:var(--lesson-tone)}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] .hero-card #statMaxScoreVal{color:var(--stat-gold)}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme][data-theme=dark] .hero-card :is(#bankTotalCount,#bankEssayCount){text-shadow:0 0 10px rgba(var(--lesson-rgb),.29)}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme][data-theme=dark] .hero-card #statMaxScoreVal{text-shadow:0 0 10px rgba(var(--stat-gold-glow),.27)}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme][data-theme=dark] .hero-h1{text-shadow:0 2px 7px rgba(0,0,0,.3)}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] :is(#startExamBtn,.btn-submit-exam,.btn-submit-exam:hover){background:var(--cta-action);color:#fff;border-color:rgba(255,255,255,.18);box-shadow:0 5px 15px -9px rgba(0,0,0,.4)}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] #startExamBtn:hover{filter:brightness(1.07)}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme][data-theme=light] .hero-card #heroBadgeTag{border-color:var(--lesson-a);box-shadow:none}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme][data-theme=light] .hero-card .lesson-identity{border-color:var(--lesson-a)}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme][data-theme=light] .hero-card .lesson-motif{opacity:.13}
@media(prefers-reduced-motion:reduce){html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] #heroBadgeTag,html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] #startExamBtn{animation:none;transition:none}}


/* V16: common semantic states independent of lesson branding; preserve technical visual identity. */
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme][data-theme=dark]{--nav-idle:#17212d;--nav-idle-ink:#d4dce6;--nav-idle-border:#627184;--nav-done:#205b3b;--nav-done-ink:#e3f9e9;--nav-done-border:#79c89b;--nav-current:#b6a1f5;--nav-flag:#edbe68;--flag-active-bg:#49351c;--flag-active-ink:#ffe0a1;--selection-bg:#243d59;--selection-ink:#dcecff;--selection-edge:#81b7f2;--selection-letter:#365d8b}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme][data-theme=light]{--nav-idle:#f4f6f9;--nav-idle-ink:#39485a;--nav-idle-border:#8192a4;--nav-done:#d4eddd;--nav-done-ink:#184c2d;--nav-done-border:#307748;--nav-current:#6845b6;--nav-flag:#94600d;--flag-active-bg:#fff0ce;--flag-active-ink:#754709;--selection-bg:#e0edfb;--selection-ink:#21486e;--selection-edge:#3972b1;--selection-letter:#315c8b}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] #questionNavGrid .nav-q-btn{background:var(--nav-idle);color:var(--nav-idle-ink);border:2px solid var(--nav-idle-border);box-shadow:none;outline:none;text-shadow:none}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] #questionNavGrid .nav-q-btn.answered{background:var(--nav-done);color:var(--nav-done-ink);border-color:var(--nav-done-border)}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] #questionNavGrid .nav-q-btn.answered::before{content:"✓";position:absolute;inset-inline-start:3px;top:3px;font:800 10px/1 Arial,sans-serif;color:var(--nav-done-ink);pointer-events:none}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] #questionNavGrid .nav-q-btn.flagged{border-color:var(--nav-flag);box-shadow:none}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] #questionNavGrid .nav-q-btn.flagged::after{color:var(--nav-flag);text-shadow:none;inset-inline-end:2px;top:1px;line-height:1;pointer-events:none}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] #questionNavGrid .nav-q-btn.current{outline:2px solid var(--nav-current);outline-offset:0;box-shadow:inset 0 0 0 2px var(--nav-current)}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] #questionNavGrid .nav-q-btn.current:not(.answered):not(.flagged){background:var(--nav-idle);color:var(--nav-idle-ink);border-color:var(--nav-idle-border)}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] #questionNavGrid .nav-q-btn:focus-visible{outline:2px dashed var(--nav-current);outline-offset:0}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] .legend-bar .dot.gray{background:var(--nav-idle);border:1.5px solid var(--nav-idle-border)}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] .legend-bar .dot.green{background:var(--nav-done);border:1.5px solid var(--nav-done-border)}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] .legend-bar .dot.amber{background:var(--nav-flag)}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] .legend-bar .dot.ring-blue{background:transparent;border-color:var(--nav-current)}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] #flagAnchor #toggleFlagBtn{background:var(--bg-input);border-color:var(--nav-idle-border);color:var(--text-primary);box-shadow:none}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] #flagAnchor #toggleFlagBtn:hover{border-color:var(--nav-flag);box-shadow:none}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] #flagAnchor #toggleFlagBtn.active{background:var(--flag-active-bg);border-color:var(--nav-flag);color:var(--flag-active-ink);box-shadow:none}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] .option-card.selected{background:var(--selection-bg);border-color:var(--selection-edge);box-shadow:inset -3px 0 0 var(--selection-edge)}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] .option-card.selected .option-letter{background:var(--selection-letter);border-color:var(--selection-edge);color:white}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] .option-card:not(.selected):hover{border-color:var(--nav-idle-border)}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] .progress-fill{background:linear-gradient(90deg,#367c58,#62b283);box-shadow:none}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] #hudAnsweredCounter{color:var(--nav-done-ink);background:var(--nav-done);border-color:var(--nav-done-border)}

/* V17: copper and slate-blue rotation identity; V16 semantic question colors unchanged. */
html[data-lesson][data-lesson=rotation][data-theme]{--lesson-a:#985a43;--lesson-b:#795345;--lesson-rgb:207,145,116;--lesson-ink:#edc5af;--lesson-edge:#cf967e;--lesson-second:#95b7d5;--lesson-light-ink:#854b36;--electric-action:linear-gradient(125deg,#985a43,#795345);--grad-brand:var(--electric-action);--cta-action:linear-gradient(125deg,#356c92,#31567a)}

/* V18: approved angular technical accents, reusable lesson effect system. */
html[data-lesson][data-lesson=collision][data-theme]{--lesson-a:#628e32;--lesson-b:#36734e;--lesson-rgb:166,208,90;--lesson-ink:#d1ee97;--lesson-edge:#a6d85a;--lesson-second:#79d5e2;--lesson-light-ink:#486b21;--electric-action:linear-gradient(125deg,#628e32,#36734e);--grad-brand:var(--electric-action);--cta-action:linear-gradient(120deg,#4a782b,#2b6040);--effect-alt:#79d5e2;--effect-alt-light:#236b7a}
html[data-lesson][data-lesson=rotation][data-theme]{--lesson-a:#287f82;--lesson-b:#24618b;--lesson-rgb:75,189,190;--lesson-ink:#a1e8e7;--lesson-edge:#72d5d7;--lesson-second:#87c3eb;--lesson-light-ink:#17666d;--electric-action:linear-gradient(125deg,#287f82,#24618b);--grad-brand:var(--electric-action);--cta-action:linear-gradient(120deg,#146f80,#275d95);--effect-alt:#87c3eb;--effect-alt-light:#235c89}
/* V19: approved royal-blue momentum identity. */
html[data-lesson][data-lesson=momentum][data-theme]{--lesson-a:#3766af;--lesson-b:#26477f;--lesson-rgb:113,165,236;--lesson-ink:#b5d7ff;--lesson-edge:#83b8fa;--lesson-second:#a5c9ec;--lesson-light-ink:#28558c;--electric-action:linear-gradient(125deg,#3766af,#26477f);--grad-brand:var(--electric-action);--cta-action:linear-gradient(120deg,#315b82,#254568);--effect-alt:#a5c9ec;--effect-alt-light:#315e8d}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme][data-theme=dark]{--bg-primary:#0e1822;--bg-card:#1a2734;--bg-input:#121f2b;--bg-secondary:#151f2b;--border-subtle:#344653;--effect-alt-ink:var(--effect-alt)}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme][data-theme=light]{--effect-alt-ink:var(--effect-alt-light)}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] .hero-card{position:relative;isolation:isolate;overflow:hidden;background:radial-gradient(ellipse at 0% 0%,rgba(var(--lesson-rgb),.13),transparent 48%),var(--bg-card);border-color:var(--border-subtle)}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] .hero-card::after{content:"";position:absolute;inset:0;z-index:0;pointer-events:none;border-radius:inherit;background:linear-gradient(135deg,rgba(var(--lesson-rgb),.13) 0%,rgba(var(--lesson-rgb),.13) 2.4%,transparent 2.5%,transparent 3.7%,rgba(var(--lesson-rgb),.08) 3.8%,rgba(var(--lesson-rgb),.08) 5.5%,transparent 5.6%),linear-gradient(315deg,rgba(var(--lesson-rgb),.10) 0%,rgba(var(--lesson-rgb),.10) 3%,transparent 3.1%);}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] .hero-card > :not(.lesson-motif){z-index:1}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] .hero-card::before{height:2px;background:linear-gradient(90deg,var(--lesson-edge),transparent 72%)}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] .hero-card .lesson-motif{opacity:.25;color:var(--lesson-tone)}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] .hero-card #heroBadgeTag{border-color:var(--lesson-edge);box-shadow:0 0 9px rgba(var(--lesson-rgb),.19),inset 0 0 7px rgba(var(--lesson-rgb),.09)}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] .hero-card #heroBadgeTag::before,html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] .hero-card #heroBadgeTag::after{width:18%;height:2px;opacity:.7}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] .hero-card .lesson-identity{border-color:var(--lesson-edge);box-shadow:0 0 7px rgba(var(--lesson-rgb),.11)}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] .hero-card .lesson-identity bdi{background:var(--electric-action);color:#fff;border-color:var(--lesson-edge)}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] .hero-card .stat-box{border-color:var(--border-subtle)}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] .hero-card .stat-box:nth-child(1){border-color:rgba(var(--lesson-rgb),.55)}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] .hero-card .stat-box:nth-child(2){border-color:var(--effect-alt-ink)}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] .hero-card .stat-box:nth-child(3){border-color:var(--stat-gold)}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] .hero-card #bankEssayCount{color:var(--effect-alt-ink)}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] .hero-card #statMaxScoreVal{color:var(--stat-gold)}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] .config-card{position:relative}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] .config-card::before{content:"";position:absolute;top:0;left:7%;right:7%;height:2px;pointer-events:none;background:linear-gradient(90deg,transparent,var(--lesson-edge),transparent)}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] #startExamBtn{position:relative;overflow:hidden;isolation:isolate;border-color:var(--lesson-edge);background:var(--cta-action);box-shadow:0 0 9px rgba(var(--lesson-rgb),.15)}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] #startExamBtn::before{content:"";position:absolute;inset:0;z-index:-1;pointer-events:none;background:linear-gradient(135deg,rgba(255,255,255,.10) 0%,rgba(255,255,255,.10) 5%,transparent 5.1%,transparent 7%,rgba(255,255,255,.07) 7.1%,rgba(255,255,255,.07) 10%,transparent 10.1%),linear-gradient(315deg,rgba(255,255,255,.09) 0%,rgba(255,255,255,.09) 5%,transparent 5.1%)}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme] .v7-footer-line{background:linear-gradient(90deg,transparent,var(--lesson-edge),transparent)}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme][data-theme=light] .hero-card #heroBadgeTag,html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme][data-theme=light] .hero-card .lesson-identity{border-color:var(--lesson-a);box-shadow:none}
html[data-lesson]:is([data-lesson=momentum],[data-lesson=collision],[data-lesson=rotation])[data-theme][data-theme=light] #startExamBtn{box-shadow:none}
`;
document.head.append(style);
const hero=document.querySelector(".hero-card");
if(hero&&!hero.querySelector(".lesson-identity")){
const ns="http://www.w3.org/2000/svg";
const svg=document.createElementNS(ns,"svg");svg.setAttribute("viewBox","0 0 200 150");svg.setAttribute("class","lesson-motif");svg.setAttribute("aria-hidden","true");
const drawings={rotation:'<g fill="none" stroke="currentColor" stroke-width="2"><circle cx="106" cy="77" r="56"/><circle cx="106" cy="77" r="39" stroke-dasharray="4 5"/><circle cx="106" cy="77" r="20"/><path d="M106 8V146M37 77H175M61 32L151 122M61 122L151 32"/><path d="M30 42A83 83 0 0 1 153 10l-3 13m3-13-14 0"/><path d="M174 105A74 74 0 0 1 69 144"/></g><circle cx="106" cy="77" r="5" fill="currentColor"/>',momentum:'<g fill="none" stroke="currentColor" stroke-width="2"><path d="M15 120H190M15 120V13M27 110L70 81 101 81 146 36 176 36"/><path d="M25 105H176V120H25Z" fill="currentColor" opacity=".15"/><path d="M20 24H176m-12-10 12 10-12 10M47 50H138m-12-10 12 10-12 10"/><circle cx="101" cy="81" r="5" fill="currentColor"/></g>',collision:'<g fill="none" stroke="currentColor" stroke-width="2"><circle cx="49" cy="75" r="25"/><circle cx="151" cy="75" r="25"/><path d="M9 75H25m-7-7 7 7-7 7M89 75H74m7-7-7 7 7 7M100 35V12M100 138V115M84 37L69 18M116 37L131 18M84 113L69 132M116 113L131 132"/><circle cx="100" cy="75" r="8" stroke-dasharray="3 3"/><path d="M26 111H176M26 39H176" stroke-dasharray="4 5"/></g>'};
drawings.current='<g fill="none" stroke="currentColor" stroke-width="2"><path d="M12 76h37l8-14 12 28 12-28 12 28 12-28 12 28 8-14h62M24 37h47m-10-9 10 9-10 9M119 115h60m-10-9 10 9-10 9"/><circle cx="25" cy="76" r="4"/><circle cx="175" cy="76" r="4"/></g>';drawings.dc='<g fill="none" stroke="currentColor" stroke-width="2"><path d="M22 29H178V121H22V29M22 75h44l8-13 12 26 12-26 12 26 8-13h60M100 29v20m0 13v13"/><path d="M87 49h26m-20 13h14"/><circle cx="22" cy="75" r="4" fill="currentColor"/><circle cx="178" cy="75" r="4" fill="currentColor"/></g>';
svg.innerHTML=drawings[theme[0]];hero.prepend(svg);
const label=document.createElement("div");label.className="lesson-identity";const number=document.createElement("bdi");number.textContent=theme[2];label.append(number,document.createTextNode("فيزياء · "+theme[1]));const h=hero.querySelector(".hero-h1");if(h)h.before(label);
}
const hud=document.querySelector(".exam-hud");if(hud&&!hud.querySelector(".lesson-exam-strip")){const strip=document.createElement("div");strip.className="lesson-exam-strip";strip.textContent="الفصل "+theme[2]+" · "+theme[1];hud.prepend(strip)}

const miniPaths={
momentum:'<path d="M3 7h17m-5-4 5 4-5 4M3 17h13m-5-4 5 4-5 4"/><path d="M3 11h5M3 21h5" opacity=".6"/>',
collision:'<circle cx="5.5" cy="12" r="3.3"/><circle cx="18.5" cy="12" r="3.3"/><path d="M12 3v4m0 10v4M8.5 5.5l2 3m5-3-2 3M8.5 18.5l2-3m5 3-2-3"/>',
rotation:'<circle cx="12" cy="12" r="5.5"/><circle cx="12" cy="12" r="1.3"/><path d="M12 6.5v11M6.5 12h11M4 8a8.5 8.5 0 0 1 15-1l1-4m-1 4-4-1M20 16a8.5 8.5 0 0 1-15 1l-1 4m1-4 4 1"/>'
};
miniPaths.current='<path d="M2 12h3l2-4 3 8 3-8 3 8 2-4h4"/><path d="M4 4h12m-3-3 3 3-3 3"/>';
miniPaths.dc='<path d="M3 3h18v18H3V3M3 12h5m8 0h5M8 9v6m4-8v10m4-5h-4"/>';
function miniIcon(cls="lesson-mini-icon"){
const x=document.createElementNS("http://www.w3.org/2000/svg","svg");
x.setAttribute("viewBox","0 0 24 24");x.setAttribute("width","24");x.setAttribute("height","24");
x.setAttribute("class",cls);x.setAttribute("fill","none");x.setAttribute("stroke","currentColor");x.setAttribute("stroke-width","1.65");x.setAttribute("stroke-linecap","round");x.setAttribute("stroke-linejoin","round");x.setAttribute("aria-hidden","true");x.innerHTML=miniPaths[theme[0]];return x;
}
const badge=document.querySelector(".bolt-badge");if(badge)badge.replaceChildren(miniIcon("lesson-brand-symbol"));
const strip=document.querySelector(".lesson-exam-strip");if(strip){const rule=document.createElement("span");rule.className="lesson-strip-rule";rule.setAttribute("aria-hidden","true");strip.replaceChildren(miniIcon(),document.createTextNode(theme[1]),rule);}
const card=document.getElementById("questionCardContainer");
function stampQuestion(){
if(!card||!card.querySelector(".q-meta-bar")||card.querySelector(".lesson-question-heading"))return;
const nav=document.querySelector(".nav-q-btn.current");const counter=document.getElementById("hudQuestionCounter");
const num=(nav?.textContent||"").match(/[0-9٠-٩]+/)?.[0]||(counter?.textContent||"").match(/[0-9٠-٩]+/)?.[0]||"";
const head=document.createElement("div");head.className="lesson-question-heading";
const n=document.createElement("bdi");n.className="lesson-question-number";n.textContent=num||"•";n.setAttribute("aria-hidden","true");
const label=document.createElement("div");label.className="lesson-question-label";label.append(document.createTextNode(num?"السؤال "+num:"السؤال الحالي"));
const small=document.createElement("small");small.textContent=card.querySelector(".essay-parts-list")?"مسألة مقالية":"اختيار من متعدد";label.append(small);
head.append(n,label,miniIcon());card.prepend(head);
}
if(card){stampQuestion();new MutationObserver(stampQuestion).observe(card,{childList:true});}
const results=document.querySelector(".results-banner");if(results&&!results.querySelector(".lesson-result-caption")){
const mark=miniIcon("lesson-result-motif");const caption=document.createElement("div");caption.className="lesson-result-caption";caption.textContent="تقرير الإنجاز · "+theme[1];results.prepend(mark,caption);}
document.documentElement.dataset.visualVersion=theme[0]==="momentum"?"19":["collision","rotation"].includes(theme[0])?"18":"10";

})();