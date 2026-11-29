(()=>{
"use strict";
const setup=document.getElementById("setupView");
if(!setup||document.getElementById("lessonLab"))return;
const title=document.title;
const kind=title.includes("الحركة الدورانية")?"rotation":title.includes("التصادمات")?"collision":title.includes("الزخم الخطي")?"momentum":null;
if(!kind)return;
const style=document.createElement("style");
style.textContent=`
#lessonLab{margin:0 0 16px;padding:15px 17px;border:1px solid var(--border-subtle);border-radius:16px;background:var(--bg-card);color:var(--text-primary);--lab-accent:#0891b2}
#lessonLab[data-kind=collision]{--lab-accent:#d97706}
#lessonLab[data-kind=rotation]{--lab-accent:#8b5cf6}
#lessonLab summary{cursor:pointer;font-weight:800;line-height:1.8;list-style-position:inside}
#lessonLab summary::marker{color:var(--lab-accent)}
#lessonLab .lab-sub{font-size:.82rem;color:var(--text-secondary);margin:6px 0 12px}
#lessonLab .lab-controls{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:12px}
#lessonLab label{display:block;font-size:.88rem;font-weight:700}
#lessonLab input[type=range]{display:block;width:100%;margin:8px 0;accent-color:var(--lab-accent);touch-action:pan-y;direction:ltr}
#lessonLab select{display:block;width:100%;margin-top:8px;padding:8px;border:1px solid var(--border-subtle);border-radius:8px;color:var(--text-primary);background:var(--bg-card-hover);font:inherit}
#lessonLab svg{width:100%;height:auto;display:block;margin:9px 0;color:var(--text-primary);border:1px solid var(--border-subtle);border-radius:12px;background:var(--bg-card-hover)}
#lessonLab .lab-stats{display:flex;flex-wrap:wrap;gap:8px}
#lessonLab .lab-stat{flex:1 1 110px;padding:9px;border:1px solid var(--border-subtle);border-radius:9px;text-align:center;font-size:.78rem;color:var(--text-secondary)}
#lessonLab output{display:block;color:var(--text-primary);font-size:1.05rem;font-weight:800;direction:ltr;unicode-bidi:isolate;font-variant-numeric:tabular-nums}
#lessonLab .lab-spin{transform-origin:160px 78px;animation:lesson-lab-spin var(--lab-period,2s) linear infinite}
#lessonLab:not([open]) .lab-spin{animation-play-state:paused}
@keyframes lesson-lab-spin{to{transform:rotate(360deg)}}
@media(prefers-reduced-motion:reduce){#lessonLab .lab-spin{animation:none}}
`;
document.head.append(style);
const el=document.createElement("details");el.id="lessonLab";el.dataset.kind=kind;
const svg=(inner)=>'<svg viewBox="0 0 320 160" role="img" aria-label="رسم توضيحي للتجربة" xmlns="http://www.w3.org/2000/svg">'+inner+'</svg>';
const stats=(items)=>'<div class="lab-stats">'+items.map(([id,label])=>'<div class="lab-stat">'+label+'<output id="'+id+'"></output></div>').join("")+'</div>';
const range=(id,label,min,max,step,val)=>'<label for="'+id+'">'+label+' <bdi id="'+id+'Val" dir="ltr"></bdi><input id="'+id+'" type="range" min="'+min+'" max="'+max+'" step="'+step+'" value="'+val+'"></label>';
const desc='<p class="lab-sub">تجربة اختيارية للتدريب قبل بدء الامتحان، لا تدخل في العلامة ولا تظهر أثناء الحل.</p>';
if(kind==="rotation"){
el.innerHTML='<summary>⚙️ مختبر الدوران | جرّب حفظ الزخم الزاوي</summary>'+desc+svg('<circle cx="160" cy="78" r="65" fill="#8b5cf6" fill-opacity=".12" stroke="#8b5cf6" stroke-width="2"/><circle cx="160" cy="78" r="3" fill="currentColor"/><g class="lab-spin" id="labRotor"><line x1="100" y1="78" x2="220" y2="78" stroke="#8b5cf6" stroke-width="2" stroke-dasharray="5 4"/><circle id="labMass1" cx="110" cy="78" r="8" fill="#a78bfa" stroke="currentColor"/><circle id="labMass2" cx="210" cy="78" r="8" fill="#a78bfa" stroke="currentColor"/></g><text x="160" y="153" text-anchor="middle" font-size="11" fill="currentColor">L = 4 kg·m²/s</text>')+'<div class="lab-controls">'+range("labRadius","بعد الكتلتين عن المحور (m)",.2,1,.05,.8)+'</div>'+stats([["labInertia","القصور الدوراني"],["labOmega","السرعة الزاوية"]])+'<p class="lab-sub">قرص قصوره 1 kg·m² وكتلتان كل منهما 0.5 kg. قرّبهما من المحور ولاحظ سرعة الدوران عند ثبات الزخم الزاوي.</p>';
}else if(kind==="momentum"){
el.innerHTML='<summary>⚡ مختبر الدفع | اكتشف أثر القوة وزمن تأثيرها</summary>'+desc+svg('<path d="M35 17V133H300" fill="none" stroke="currentColor" stroke-width="1.5"/><rect id="labArea" x="35" y="55" width="110" height="78" fill="#0891b2" fill-opacity=".25" stroke="#0891b2" stroke-width="2"/><text x="10" y="15" font-size="11" fill="currentColor">F (N)</text><text x="290" y="150" font-size="11" fill="currentColor">t (s)</text><text id="labGraphF" x="30" y="50" text-anchor="end" font-size="10" fill="currentColor"></text><text id="labGraphT" x="145" y="146" text-anchor="middle" font-size="10" fill="currentColor"></text>')+'<div class="lab-controls">'+range("labForce","القوة (N)",2,20,1,10)+range("labDuration","الزمن (s)",.5,5,.5,2)+'</div>'+stats([["labImpulse","الدفع"],["labDeltaP","التغير في الزخم"]])+'<p class="lab-sub">القوة ثابتة في هذه التجربة. غيّر القوة والزمن ولاحظ كيف تتغير المساحة تحت منحنى القوة والزمن.</p>';
}else{
el.innerHTML='<summary>💥 مختبر التصادمات | مرن أم غير مرن؟</summary>'+desc+svg('<path d="M18 52H302M18 123H302" stroke="currentColor" stroke-opacity=".3"/><text x="16" y="15" font-size="11" fill="currentColor">Before</text><text x="16" y="87" font-size="11" fill="currentColor">After</text><defs><marker id="labArrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L8 4L0 8Z" fill="#d97706"/></marker></defs><g fill="#0891b2"><rect x="65" y="28" width="48" height="22" rx="5"/><rect x="65" y="99" width="48" height="22" rx="5"/></g><g fill="#d97706"><rect x="207" y="28" width="32" height="22" rx="5"/><rect x="207" y="99" width="32" height="22" rx="5"/></g><g stroke="#d97706" stroke-width="2.5" marker-end="url(#labArrow)"><line id="labBefore" x1="117" y1="39" x2="178" y2="39"/><line id="labAfterA" x1="117" y1="110" x2="170" y2="110"/><line id="labAfterB" x1="243" y1="110" x2="290" y2="110"/></g><g font-size="10" fill="currentColor"><text x="89" y="64" text-anchor="middle">2 kg</text><text x="223" y="64" text-anchor="middle">1 kg</text><text id="labV1Svg" x="90" y="140" text-anchor="middle"></text><text id="labV2Svg" x="223" y="140" text-anchor="middle"></text></g>')+'<div class="lab-controls">'+range("labSpeed","سرعة العربة الأولى (m/s)",1,6,.5,3)+'<label for="labType">نوع التصادم<select id="labType"><option value="elastic">مرن تماماً</option><option value="inelastic">عديم المرونة (التصاق)</option></select></label></div>'+stats([["labP","الزخم الكلي"],["labLoss","الطاقة المفقودة"]])+'<p class="lab-sub">العربة الثانية ساكنة قبل التصادم، والنظام معزول. في حالة الالتصاق تتحرك العربتان معًا بالسرعة نفسها؛ تُعرضان متباعدتين فقط لقراءة القيم.</p>';
}
(setup.querySelector(".hero-card")||setup.firstElementChild).after(el);
const $=id=>el.querySelector("#"+id), num=id=>Number($(id).value), set=(id,v)=>{$(id).textContent=v}, fixed=n=>Number(n.toFixed(2)).toString();
function update(){
if(kind==="rotation"){
const r=num("labRadius"), I=1+r*r, w=4/I;
set("labRadiusVal",fixed(r));set("labInertia",fixed(I)+" kg·m²");set("labOmega",fixed(w)+" rad/s");
$("labMass1").setAttribute("cx",160-58*r);$("labMass2").setAttribute("cx",160+58*r);$("labRotor").style.setProperty("--lab-period",(2*Math.PI/w)+"s");
}else if(kind==="momentum"){
const f=num("labForce"),t=num("labDuration"),h=100*f/20,b=250*t/5;
set("labForceVal",fixed(f));set("labDurationVal",fixed(t));set("labImpulse",fixed(f*t)+" N·s");set("labDeltaP",fixed(f*t)+" kg·m/s");
$("labArea").setAttribute("y",133-h);$("labArea").setAttribute("height",h);$("labArea").setAttribute("width",b);$("labGraphF").setAttribute("y",137-h);set("labGraphF",fixed(f));$("labGraphT").setAttribute("x",35+b);set("labGraphT",fixed(t));
}else{
const v=num("labSpeed"),elastic=$("labType").value==="elastic",a=elastic?v/3:2*v/3,b=elastic?4*v/3:2*v/3,loss=elastic?0:v*v-(a*a+.5*b*b);
set("labSpeedVal",fixed(v));set("labP",fixed(2*v)+" kg·m/s");set("labLoss",fixed(loss)+" J");
$("labBefore").setAttribute("x2",117+v*12);$("labAfterA").setAttribute("x2",117+a*12);$("labAfterB").setAttribute("x2",243+b*7);set("labV1Svg",fixed(a)+" m/s");set("labV2Svg",fixed(b)+" m/s");
}
}
el.addEventListener("input",update);el.addEventListener("change",update);update();
})();