/* Client Engine quiz engine. Shared by every niche; all wording comes from window.QUIZ_CONFIG (the niche's config.js).
   Saves answers to Supabase and/or a GoHighLevel inbound webhook if those are set in config.saveTo. */
{
const C=window.QUIZ_CONFIG;
const AREAS=C.areas||[
 {k:"attention",label:"Attention",d:"Getting seen by the right people"},
 {k:"capture",label:"Capture",d:"Turning interest into contact details"},
 {k:"conversation",label:"Conversation",d:"Moving enquiries to a booking"},
 {k:"conversion",label:"Conversion",d:"Turning people into paying, long-term clients"},
 {k:"control",label:"Control",d:"Systems, AI and knowing your numbers"}
];
const ANS=[{l:"Yes",v:2},{l:"Sometimes",v:1},{l:"No",v:0}];
const BG=C.about,BGV=()=>BG.filter(B=>!B.showIf||S.bg[B.showIf.k]===B.showIf.v),LQ=C.local?C.local.questions:[],NO_LEADS=C.local?C.local.noLabel:null;
const esc=s=>String(s??"").replace(/[&<>"']/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[m]));
const fill=t=>String(t).replace(/\{deadline\}/g,C.deadline||"");

document.title=C.pageTitle||document.title;
const brand=document.getElementById("brand");if(brand)brand.innerHTML=`${esc(C.brand[0])}<span>${esc(C.brand[1])}</span>`;

let OPTIONS=[],QUESTIONS=[];
const S={step:0,c:{},ans:[],bg:{},ld:{},notes:"",seg:null,focus:null,place:"",saved:null};
function build(){
 const segs=C.segments,sg=segs[S.seg]||segs[Object.keys(segs)[0]],f=t=>String(t).replace(/\{G\}/g,sg.goal);
 OPTIONS=C.options.map(o=>{const x=o.n===5&&sg.o5?sg.o5:o.n===8&&sg.o8?sg.o8:o;return{...o,name:x.name,why:f(x.why)}});
 let c5=0,c8=0;
 QUESTIONS=C.questions.map(x=>{const q=x.o===5&&sg.o5&&!x.q?sg.o5.q[c5++]:x.o===8&&sg.o8&&!x.q?sg.o8.q[c8++]:f(x.q);return{o:x.o,q,a:OPTIONS.find(o=>o.n===x.o).area}});
}
const ST=()=>["intro","seg",...(C.focusQuestion?["focus"]:[]),...(C.placeQuestion?["place"]:[]),...C.questions.map((_,i)=>"q"+i),...BG.map((B,i)=>[B,i]).filter(([B])=>!B.showIf||S.bg[B.showIf.k]===B.showIf.v).map(([,i])=>"b"+i),...(LQ.length?["l0",...(S.ld.want===NO_LEADS?[]:LQ.slice(1).map((_,i)=>"l"+(i+1)))]:[]),"notes","contact","results"];
const app=document.getElementById("app"),pg=document.getElementById("pg");
const go=d=>{S.step=Math.max(0,Math.min(ST().length-1,S.step+d));render();window.scrollTo({top:0})};
const nav=(ok,label="Next")=>`<div class="nav"><button class="btn ghost" id="bk" type="button">Back</button><button class="btn" id="nx" type="button" ${ok?"":"disabled"}>${label}</button></div>`;
const wire=()=>{const b=document.getElementById("bk");if(b)b.onclick=()=>go(-1);const n=document.getElementById("nx");if(n&&!n.onclick)n.onclick=()=>go(1)};
const optBtns=(opts,cur,multi)=>`<div class="opts">${opts.map(o=>`<button class="opt" type="button" data-v="${esc(o)}" aria-pressed="${multi?(cur||[]).includes(o):cur===o}">${esc(o)}</button>`).join("")}</div>`;

function render(){
 const steps=ST(),id=steps[S.step];pg.style.width=(S.step/(steps.length-1)*100)+"%";
 build();
 if(id==="intro")return intro();
 if(id==="seg")return pickSeg();
 if(id==="focus")return pickFocus();
 if(id==="place")return placeStep();
 if(id==="notes")return notesStep();
 if(id==="contact")return contact();
 if(id==="results")return results();
 if(id[0]==="q")return question(+id.slice(1));
 if(id[0]==="b")return bg(+id.slice(1));
 if(id[0]==="l")return leadQ(+id.slice(1));
}
function intro(){
 app.innerHTML=`<div class="card"><h1>${esc(C.intro.h1)}</h1>${C.intro.html}
 <div class="chips">${AREAS.map(a=>`<span>${a.label}</span>`).join("")}${(C.intro.chips||[]).map(c=>`<span>${esc(c)}</span>`).join("")}</div>
 <p class="mute small">${esc(C.intro.note)}</p>
 <div class="nav"><span></span><button class="btn" id="nx" type="button">Start the scorecard</button></div></div>`;wire();
}
function pickSeg(){
 const cur=S.seg,opts=Object.entries(C.segments);
 app.innerHTML=`<div class="card"><span class="area-tag">About your business</span><p class="q">${esc(C.typeQuestion.q)}</p>${C.typeQuestion.hint?`<p class="mute small">${esc(C.typeQuestion.hint)}</p>`:""}<div class="opts">${opts.map(([k,v])=>`<button class="opt" type="button" data-v="${esc(k)}" aria-pressed="${cur===k}">${esc(v.label)}</button>`).join("")}</div>${nav(!!cur)}</div>`;
 wire();
 app.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{S.seg=b.dataset.v;render();setTimeout(()=>go(1),180)});
}
function pickFocus(){
 const F=C.focusQuestion;
 app.innerHTML=`<div class="card"><span class="area-tag">About your business</span><p class="q">${esc(F.q)}</p>${optBtns(F.opts,S.focus)}${nav(!!S.focus)}</div>`;
 wire();
 app.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{S.focus=b.dataset.v;render();setTimeout(()=>go(1),180)});
}
function placeStep(){
 const P=C.placeQuestion;
 app.innerHTML=`<div class="card"><span class="area-tag">About your business</span><p class="q">${esc(P.q)}</p><p class="mute small">${esc(P.hint)}</p><input id="gy" placeholder="${esc(P.placeholder)}" value="${esc(S.place&&S.place!=="none"?S.place:"")}"><div class="opts" style="margin-top:10px"><button class="opt" type="button" id="noplace" aria-pressed="${S.place==="none"}">${esc(P.none)}</button></div>${nav(!!S.place)}</div>`;
 wire();
 const g=document.getElementById("gy"),nx=document.getElementById("nx");
 g.oninput=()=>{S.place=g.value.trim();nx.disabled=!S.place};
 document.getElementById("noplace").onclick=()=>{S.place="none";render();setTimeout(()=>go(1),180)};
}
function question(i){
 const Q=QUESTIONS[i],ar=AREAS.find(a=>a.k===Q.a),cur=S.ans[i];
 app.innerHTML=`<div class="card"><span class="area-tag">${ar.label} · Question ${i+1} of ${QUESTIONS.length}</span>
 <p class="q">${esc(Q.q)}</p><div class="opts three">${ANS.map(o=>`<button class="opt" type="button" data-v="${o.v}" aria-pressed="${cur===o.v}">${o.l}</button>`).join("")}</div>
 ${nav(cur!==undefined)}</div>`;
 wire();
 app.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{S.ans[i]=+b.dataset.v;render();setTimeout(()=>go(1),180)});
}
function bg(i){
 const B=BG[i],cur=S.bg[B.k];
 app.innerHTML=`<div class="card"><span class="area-tag">About you · ${BGV().indexOf(B)+1} of ${BGV().length}</span><p class="q">${esc(B.q)}</p>${B.hint?`<p class="mute small">${esc(B.hint)}</p>`:""}${B.multi?`<p class="mute small">Pick all that apply.</p>`:""}${optBtns(B.opts,cur,B.multi)}${nav(B.multi?(cur||[]).length>0:cur!==undefined)}</div>`;
 wire();
 app.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{
  const v=b.dataset.v;
  if(B.multi){const a=S.bg[B.k]||[];S.bg[B.k]=a.includes(v)?a.filter(x=>x!==v):[...a,v];render()}
  else{S.bg[B.k]=v;BG.forEach(D=>{if(D.showIf&&D.showIf.k===B.k&&D.showIf.v!==v)delete S.bg[D.k]});render();setTimeout(()=>go(1),180)}
 });
}
function leadQ(i){
 const B=LQ[i],cur=S.ld[B.k];
 const body=B.text?`<input id="lt" placeholder="Town or postcode" value="${esc(cur)}">`:optBtns(B.opts,cur);
 const n=S.ld.want===NO_LEADS?1:LQ.length;
 app.innerHTML=`<div class="card"><span class="area-tag">Local clients · ${i+1} of ${n}</span><p class="q">${esc(B.q)}</p>${B.hint?`<p class="mute small">${esc(B.hint)}</p>`:""}${body}${nav(!!cur)}</div>`;
 wire();
 if(B.text){const t=document.getElementById("lt"),nx=document.getElementById("nx");t.oninput=()=>{S.ld[B.k]=t.value.trim();nx.disabled=!S.ld[B.k]}}
 app.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{S.ld[B.k]=b.dataset.v;render();setTimeout(()=>go(1),180)});
}
function notesStep(){
 app.innerHTML=`<div class="card"><span class="area-tag">Nearly there</span><p class="q">Anything else you'd like us to know?</p><textarea id="bt" placeholder="Optional">${esc(S.notes)}</textarea>${nav(true)}</div>`;
 wire();const t=document.getElementById("bt");t.oninput=()=>S.notes=t.value;
}
function contact(){
 const c=S.c;
 app.innerHTML=`<div class="card"><h2>Where should we send your results?</h2>
 <p class="mute small">Your score and what we'd set up for you are on the next screen. We'll also send you a copy.</p>
 <label class="f" for="cn">First name</label><input id="cn" autocomplete="given-name" value="${esc(c.name)}">
 <label class="f" for="ce">Email</label><input id="ce" type="email" autocomplete="email" value="${esc(c.email)}">
 <label class="f" for="cp">Mobile</label><input id="cp" type="tel" autocomplete="tel" value="${esc(c.phone)}">
 <label class="f" for="cb">Your business name</label><input id="cb" placeholder="${esc(C.businessPlaceholder||"")}" value="${esc(c.biz)}">
 <label class="f" for="ci">Instagram handle (optional)</label><input id="ci" placeholder="@yourname" value="${esc(c.insta)}">
 <label class="check"><input type="checkbox" id="cw" ${c.whatsapp?"checked":""}><span>Message me on WhatsApp about my results.</span></label>
 <label class="check"><input type="checkbox" id="cc" ${c.consent?"checked":""}><span>${esc(C.consentText)}</span></label>
 <div class="err" id="er" role="alert"></div>${nav(true,"See my results")}</div>`;
 wire();
 document.getElementById("nx").onclick=()=>{
  const v=k=>document.getElementById(k).value.trim();
  Object.assign(S.c,{name:v("cn"),email:v("ce"),phone:v("cp"),biz:v("cb"),insta:v("ci"),whatsapp:document.getElementById("cw").checked,consent:document.getElementById("cc").checked});
  const e=document.getElementById("er");
  if(!S.c.name)return e.textContent="Add your first name.";
  if(!/^\S+@\S+\.\S+$/.test(S.c.email))return e.textContent="Check your email address.";
  if(S.c.phone.replace(/\D/g,"").length<10)return e.textContent="Add your mobile number.";
  if(!S.c.consent)return e.textContent="Tick the box so we can send your results.";
  S.saved=null;go(1);
 };
}
function compute(){
 const area={},need={};
 AREAS.forEach(a=>area[a.k]={s:0,m:0});
 OPTIONS.forEach(o=>need[o.n]=0);
 QUESTIONS.forEach((Q,i)=>{const v=S.ans[i]??0;area[Q.a].s+=v;area[Q.a].m+=2;need[Q.o]+=2-v});
 const arr=k=>[].concat(S.bg[k]||[]),B=C.boost||{};
 arr("goal").forEach(g=>((B.goal||{})[g]||[]).forEach(n=>need[n]=(need[n]||0)+1.5));
 arr("block").forEach(g=>((B.block||{})[g]||[]).forEach(n=>need[n]=(need[n]||0)+1));
 (((B.stage||{})[S.bg.stage])||[]).forEach(n=>need[n]=(need[n]||0)+1);
 const total=Object.values(area).reduce((t,a)=>t+a.s,0),max=QUESTIONS.length*2;
 const core=OPTIONS.filter(o=>o.core).map(o=>({...o,need:need[o.n]})).sort((a,b)=>b.need-a.need);
 const low=C.lowEnquiries?!!C.lowEnquiries(S.bg):false;
 const wq=QUESTIONS.findIndex(q=>q.o===11);
 const ids=C.addons?C.addons({about:S.bg,need,low,website:wq>=0?(S.ans[wq]??0):null}):[];
 const addons=ids.map(n=>OPTIONS.find(o=>o.n===n)).filter(Boolean);
 return{area,pct:Math.round(total/max*100),core,addons,low};
}
function payload(r){
 return{
  niche:C.niche,
  name:S.c.name,email:S.c.email,phone:S.c.phone,business:S.c.biz,instagram:S.c.insta||null,
  contact_consent:S.c.consent,whatsapp_consent:S.c.whatsapp,
  segment:(C.segments[S.seg]||{}).label||null,focus:S.focus,place:S.place==="none"?"None":S.place,
  score:r.pct,areas:Object.fromEntries(AREAS.map(a=>[a.k,Math.round(r.area[a.k].s/r.area[a.k].m*100)])),
  answers:QUESTIONS.map((q,i)=>({q:q.q,a:(ANS.find(x=>x.v===S.ans[i])||{}).l||null})),
  about:S.bg,local:S.ld,notes:S.notes||null,
  top_priorities:r.core.slice(0,3).map(o=>o.name),addons_recommended:r.addons.map(o=>o.name),
  low_enquiries:r.low,source:location.href
 };
}
async function save(r){
 if(S.saved)return;S.saved="pending";
 const T=C.saveTo||{},p=payload(r),jobs=[];
 if(T.supabaseUrl&&T.supabaseKey)jobs.push(fetch(`${T.supabaseUrl.replace(/\/$/,"")}/rest/v1/${T.table||"quiz_leads"}`,{method:"POST",headers:{"Content-Type":"application/json",apikey:T.supabaseKey,Authorization:`Bearer ${T.supabaseKey}`,Prefer:"return=minimal"},body:JSON.stringify(p)}).then(x=>{if(!x.ok)throw new Error("save failed")}));
 if(T.webhookUrl)jobs.push(fetch(T.webhookUrl,{method:"POST",mode:"no-cors",headers:{"Content-Type":"text/plain"},body:JSON.stringify(p)}));
 if(!jobs.length){S.saved="off";return}
 try{await Promise.all(jobs);S.saved="ok"}catch(e){S.saved="err"}
 const m=document.getElementById("sv");if(m&&S.saved==="err")m.textContent="We couldn't save your answers just now. Take a screenshot of this page and send it to us.";
}
function results(){
 const r=compute();
 const tier=r.pct<40?["Leaky bucket","People want what you offer, but most are slipping through before they ever book or pay."]:r.pct<70?["Getting there","The foundations are there. A few gaps are costing you clients every week."]:["Ready to scale","Your system works. Automating the last gaps frees you to do more of the work you love and grow."];
 const col=p=>p<40?"var(--red)":p<70?"var(--amb)":"var(--g)";
 const ap=AREAS.map(a=>({...a,p:Math.round(r.area[a.k].s/r.area[a.k].m*100)}));
 const weakest=ap.slice().sort((a,b)=>a.p-b.p)[0];
 const Cc=2*Math.PI*62,off=Cc*(1-r.pct/100);
 const d=S.ld,O=C.offer;
 app.innerHTML=`<div class="card">
 <div class="hero"><svg class="ring" viewBox="0 0 150 150" role="img" aria-label="Score ${r.pct}%"><circle cx="75" cy="75" r="62" fill="none" stroke="var(--line)" stroke-width="14"/><circle cx="75" cy="75" r="62" fill="none" stroke="${col(r.pct)}" stroke-width="14" stroke-linecap="round" stroke-dasharray="${Cc}" stroke-dashoffset="${off}" transform="rotate(-90 75 75)"/><text x="75" y="84" text-anchor="middle" font-family="Red Hat Display" font-weight="800" font-size="34" fill="currentColor">${r.pct}%</text></svg>
 <div><p class="mute small">${esc(S.c.name)}, your Client Engine Score</p><h2>${tier[0]}</h2><p>${tier[1]}</p></div></div>
 <h3>Your five areas</h3>
 <div class="bars">${ap.map(a=>`<div class="bar"><div class="lab"><span>${a.label} <span class="mute small">· ${a.d}</span></span><span>${a.p}%</span></div><div class="tr"><i style="width:${a.p}%;background:${col(a.p)}"></i></div></div>`).join("")}</div>
 <p><b>Your biggest opportunity is ${weakest.label}.</b> ${weakest.d} is where the most clients are being lost right now.</p>
 ${C.fit?`<div class="fit ${r.low?"":"ok"}">${r.low?C.fit.low:C.fit.ok}</div>`:""}
 <h3>What we'd set up for you</h3>
 <p class="mute small">All of this comes in your Client Engine, and we run it for you. Ranked for you, with your top 3 priorities first.</p>
 <ol class="list">${r.core.map((o,i)=>`<li class="${i<3?"top":""}"><span class="n">${i+1}</span><span><b>${esc(o.name)}</b><br><span class="small mute">${esc(o.why)}</span></span></li>`).join("")}</ol>
 <h3>Add-ons worth a look</h3>
 ${r.addons.length?`<ol class="list">${r.addons.map(o=>`<li><span class="n">+</span><span><b>${esc(o.name)}</b><br><span class="small mute">${esc(o.why)}</span></span></li>`).join("")}</ol>`:`<p class="mute small">None needed right now. Your Client Engine covers your biggest gaps.</p>`}
 ${C.local&&d.want&&d.want!==NO_LEADS?`<h3>Local clients</h3><p>${C.local.result(d,esc)}</p>`:""}
 ${O?`<div class="price"><h3>${esc(fill(O.title))}</h3><ul>${O.points.map(p=>`<li>${esc(fill(p))}</li>`).join("")}</ul></div>`:""}
 ${C.next&&C.next.url?`<p><a class="btn cta" href="${esc(C.next.url)}">${esc(C.next.label)}</a></p>`:`<p><b>What happens next:</b> we'll send your results, a short demo and the offer to ${esc(S.c.email)}${S.c.whatsapp?" and on WhatsApp":" and by text"} shortly.</p>`}
 <p class="note" id="sv" role="status"></p>
 <div class="nav"><button class="btn ghost" id="bk" type="button">Back</button><span></span></div></div>`;
 wire();
 save(r);
}
render();
}
