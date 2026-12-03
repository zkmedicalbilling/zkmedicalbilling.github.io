(() => {
"use strict";
const $=(s,r=document)=>r.querySelector(s);
const node=(tag,text,cls)=>{const e=document.createElement(tag);if(text!=null)e.textContent=text;if(cls)e.className=cls;return e;};
const norm=s=>String(s||"").normalize("NFKC").toLowerCase().replace(/&/g," and ").replace(/[^a-z0-9]+/g,"");
let pending;
function safeUrl(v){try{const u=new URL(v);return u.protocol==="https:"?u.href:null;}catch{return null;}}
function link(text,url,cls){const e=node("a",text,cls);e.href=url;e.target="_blank";e.rel="noopener noreferrer";return e;}
function profileUrl(p){return "payer-space.html?p="+encodeURIComponent(p.key);}
function appendUnique(arr,val){if(!arr.some(x=>JSON.stringify(x)===JSON.stringify(val)))arr.push(val);}
function load(){
 if(pending)return pending;
 pending=Promise.all(["payer-space-existing.json","availity-payers.json"].map(path=>fetch(path+"?v=20261203").then(r=>{if(!r.ok)throw Error("Unable to load "+path);return r.json();}))).then(([base,av])=>{
  const aliases={...base.aliases,originalmedicareffs:"medicareffs"};
  const key=n=>aliases[norm(n)]||norm(n),map=new Map();
  for(const row of base.payers){
   const k=key(row.name),p=map.get(k);
   if(!p){map.set(k,{...row,key:k,aliases:[...row.aliases],sources:[...row.sources],contacts:[...row.contacts],links:[...row.links],rules:[...row.rules],edi:[...row.edi]});}
   else{if(p.name!==row.name)appendUnique(p.aliases,row.name);for(const prop of ["aliases","sources","contacts","links","rules","edi"])for(const value of row[prop])appendUnique(p[prop],value);p.priority=p.priority||row.priority;if(row.priority)p.name=row.name;}
  }
  let matched=0,added=0;
  for(const [name,ids] of av.payers){
   const k=key(name);if(!k)continue;let p=map.get(k);
   if(!p){p={key:k,name,aliases:[],sources:[],contacts:[],links:[],rules:[],edi:[],priority:false};map.set(k,p);added++;}
   else{matched++;if(p.name.toLowerCase()!==name.toLowerCase())appendUnique(p.aliases,name);}
   appendUnique(p.sources,"Availity");
   for(const [id,types] of ids)appendUnique(p.edi,["Availity",id,types.map(i=>av.transactions[i]).filter(Boolean).join(" · "),"",""]);
  }
  for(const p of map.values()){p.search=norm([p.name,...p.aliases].join(" "));p.idSearch=p.edi.map(r=>String(r[1]).toLowerCase());}
  const sorted=[...map.values()].sort((a,b)=>Number(b.priority)-Number(a.priority)||a.name.localeCompare(b.name));
  return {map,sorted,key,matched,added};
 }).catch(e=>{pending=null;throw e;});
 return pending;
}
function mark(p){const e=node("span",null,"ps-mark");e.setAttribute("aria-hidden","true");const letters=p.name.trim().split(/\s+/).filter(Boolean).slice(0,2).map(w=>w[0]).join("").toUpperCase();e.textContent=letters||"P";return e;}
function payerLink(p){const a=node("a",null,"ps-payer");a.href=profileUrl(p);a.append(mark(p),node("span",p.name));return a;}
function filtered(list,q,source){const n=norm(q),raw=q.toLowerCase().trim();return list.filter(p=>(!n||p.search.includes(n)||p.idSearch.some(x=>x.includes(raw)))&&(!source||p.sources.includes(source)));}
function initDropdown(){
 const menu=$("#ps-menu");if(!menu)return;const field=$("#ps-menu-search",menu),items=$("#ps-menu-items",menu),status=$("#ps-menu-status",menu),more=$("#ps-menu-more",menu);let data,limit=40;
 function render(){if(!data)return;const matches=filtered(data.sorted,field.value,"");items.replaceChildren(...matches.slice(0,limit).map(payerLink));status.textContent=matches.length.toLocaleString()+" payers";more.hidden=matches.length<=limit;if(!matches.length)items.append(node("p","No matching payer. Try another name or ID."));}
 function start(){if(data)return;status.textContent="Loading payer list…";load().then(x=>{data=x;render();}).catch(()=>status.textContent="Could not load directory. Reopen to retry.");}
 menu.addEventListener("toggle",()=>{if(menu.open)start();});field.addEventListener("input",()=>{limit=40;render();});more.addEventListener("click",()=>{limit+=40;render();});if(menu.open)start();
}
function section(parent,title,description){const box=node("section",null,"ps-section");box.append(node("h2",title));if(description)box.append(node("p",description,"ps-muted"));parent.append(box);return box;}
function chips(p){const box=node("div",null,"ps-chips");for(const t of ["Availity","TriZetto","Carisk"])if(p.sources.includes(t))box.append(node("span",t));if(p.priority)box.append(node("span","Featured payer"));return box;}
function textList(parent,items,empty){if(!items.length){parent.append(node("p",empty,"ps-muted"));return;}const ul=node("ul",null,"ps-list");for(const i of items)ul.append(node("li",i));parent.append(ul);}
function links(parent,items){const group=node("div",null,"ps-links");const seen=new Set();for(const [label,url] of items){const u=safeUrl(url);if(!u||seen.has(u))continue;seen.add(u);group.append(link(label||"Provider resource",u));}parent.append(group);}
function feeForm(parent,p){
 const box=section(parent,"Fee schedules & provider rates","Public fee schedules and contracted rates are different. An NPI does not establish network status or entitlement to a fee schedule.");
 const form=node("form",null,"ps-form");const input=(label,type,placeholder,required=false)=>{const l=node("label",label);const i=node("input");i.type=type;i.placeholder=placeholder;i.required=required;l.append(i);form.append(l);return i;};
 const npi=input("Provider NPI (10 digits)","text","1234567893",true);npi.inputMode="numeric";npi.pattern="[0-9]{10}";npi.maxLength=10;
 const networkLabel=node("label","Network status (confirm with payer)");const network=node("select");for(const t of ["Unknown / verify","INN – in network","OON – out of network"]){const o=node("option",t);o.value=t;network.append(o);}networkLabel.append(network);form.append(networkLabel);
 const plan=input("Plan / product","text","e.g. Medicare FFS, commercial PPO",true),state=input("State / locality","text","e.g. NY, Queens",true),cpt=input("CPT / HCPCS","text","e.g. 99213",true),date=input("Date of service","date","",true);cpt.maxLength=5;cpt.pattern="[A-Za-z0-9]{5}";
 const posLabel=node("label","Place of service");const pos=node("select");for(const t of ["Non-facility / office","Facility","Other / verify"]){const o=node("option",t);o.value=t;pos.append(o);}posLabel.append(pos);form.append(posLabel);
 const mod=input("Modifier (optional)","text","e.g. 26, TC");mod.maxLength=12;
 const submit=node("button","Find fee schedule resources","ps-button");submit.type="submit";form.append(submit);box.append(form);
 const result=node("div",null,"ps-fee-result");result.setAttribute("aria-live","polite");box.append(result);
 function validNpi(s){if(!/^[0-9]{10}$/.test(s))return false;const digits=("80840"+s).split("").map(Number);let sum=0;for(let i=digits.length-1;i>=0;i--){let x=digits[i];if((digits.length-1-i)%2===1)x*=2;sum+=x>9?x-9:x;}return sum%10===0;}
 form.addEventListener("submit",e=>{e.preventDefault();result.replaceChildren();if(!validNpi(npi.value.trim())){result.append(node("p","NPI failed its checksum validation. Please check the 10 digits.","ps-warning"));return;}
 result.append(node("h3","Fee schedule lookup checklist"),node("p",[p.name,plan.value,network.value,state.value,cpt.value.toUpperCase(),date.value,pos.value,mod.value&&"Modifier "+mod.value].filter(Boolean).join(" · ")),node("p","NPI checksum is valid. Verify the provider identity and the exact network, plan, contract, date, locality, modifier and place of service. No NPI or form values are sent to an external service or saved by this page."));
 const k=p.key;
 if(k==="medicareffs"){result.append(node("p","Medicare FFS public Physician Fee Schedule: select the year, locality, code and facility/non-facility rate. Medicare participation and payment rules still apply."));links(result,[["CMS Physician Fee Schedule lookup","https://www.cms.gov/medicare/physician-fee-schedule/search/overview"]]);}
 else if(k==="newyorkmedicaidemedny"){result.append(node("p","NY Medicaid FFS: select the applicable physician schedule and effective date; managed care contracts are separate."));links(result,[["eMedNY physician manual and fee schedules","https://www.emedny.org/ProviderManuals/Physician/"]]);}
 else {result.append(node("p","No verified provider-specific contracted amount is available in the public directory. Use authorized payer fee schedule access, a provider contract or the payer's written rate confirmation. OON payment depends on plan terms and applicable law; it is not a universal percentage."));const fee=p.links.filter(x=>/fee schedule|payment estimator|provider portal|official provider resource|portal entry|provider resources/i.test(x[0]));links(result,fee);}
 links(result,[["NPI Registry (verify identity)","https://npiregistry.cms.hhs.gov/"]]);const guide=node("a","Medicare & NY Medicaid public fee schedule guide");guide.href="fee-schedules.html";result.append(guide);
 });
 const hint=node("p","This is a resource finder, not a live payer eligibility, contract or rate API. Do not enter patient information.","ps-muted");box.append(hint);
}
function renderProfile(p){
 const dest=$("#ps-profile");dest.replaceChildren();
 const head=node("div",null,"ps-profile-head");head.append(mark(p));const title=node("div");title.append(node("p","PAYER PROFILE","ps-eyebrow"),node("h1",p.name),chips(p));head.append(title);dest.append(head);
 if(p.aliases.length)dest.append(node("p","Other recorded names: "+p.aliases.slice(0,15).join(" · "),"ps-muted"));
 const contacts=section(dest,"Provider contacts","Existing directory references are retained, not guaranteed current. Confirm against the relevant plan and provider agreement.");
 textList(contacts,p.contacts,"No verified phone or mailing address available in this profile.");
 const portal=section(dest,"Portals & official resources");if(p.links.length)links(portal,p.links);else portal.append(node("p","No official payer URL has been verified for this profile. Use the payer identification card, clearinghouse and official provider services to confirm.","ps-muted"));
 const edi=section(dest,"Payer IDs & clearinghouses","IDs are specific to clearinghouse, transaction, plan and sometimes state; never assume they are interchangeable.");
 if(p.edi.length){const wrap=node("div",null,"ps-table-wrap"),table=node("table");const tr=node("tr");for(const t of ["Clearinghouse","Payer ID","Transactions","State / scope","Enrollment / details"])tr.append(node("th",t));const th=node("thead");th.append(tr);table.append(th);const tb=node("tbody");for(const r of p.edi){const tr=node("tr");for(let i=0;i<5;i++)tr.append(node("td",r[i]||"—"));tb.append(tr);}table.append(tb);wrap.append(table);edi.append(wrap);}else edi.append(node("p","No EDI payer ID is recorded. Confirm in your clearinghouse.","ps-muted"));
 const rules=section(dest,"Timely filing, appeals & policies","Review plan-specific filing and appeal requirements. Historical references are not current verified policy.");
 if(p.rules.length){for(const r of p.rules){const d=node("div",null,"ps-rule");d.append(node("strong",r.source),node("p",r.text));if(safeUrl(r.url))d.append(link("Open official source ↗",r.url));rules.append(d);}}else rules.append(node("p","No payer-specific deadline or appeal policy has been verified. Confirm initial filing, corrected claim, reconsideration and appeal deadlines directly with the payer.","ps-muted"));
 const learning=node("div",null,"ps-links");for(const [label,url] of [["Filing deadline guide","timely-filing.html"],["Appeals guide","appeals-reconsideration.html"],["Prior authorization","prior-authorization.html"],["Payer guidelines","insurance-guidelines.html"]]){const a=node("a",label);a.href=url;learning.append(a);}rules.append(learning);
 feeForm(dest,p);
 const source=section(dest,"Directory provenance");textList(source,p.sources,"Source pending.");source.append(node("p","Directory data is educational and may include historical or user-supplied EDI references. Verify current payer participation, IDs, contacts and policy before submitting claims.","ps-muted"));
 dest.hidden=false;
}
function initPage(){
 const root=$("#ps-directory");if(!root)return;
 const search=$("#ps-search"),source=$("#ps-source"),list=$("#ps-results"),count=$("#ps-count"),more=$("#ps-more"),profile=$("#ps-profile");let data,limit=60;const param=new URLSearchParams(location.search).get("p");
 function draw(){if(!data)return;const rows=filtered(data.sorted,search.value,source.value);count.textContent=rows.length.toLocaleString()+" matching payer profiles";list.replaceChildren(...rows.slice(0,limit).map(payerLink));more.hidden=rows.length<=limit;if(!rows.length)list.append(node("p","No results. Try a different payer name, payer ID or clearinghouse.","ps-muted"));}
 function show(p){renderProfile(p);document.title=p.name+" | Payer Space | ZK Medical Billing";$("#ps-browse").hidden=false;}
 load().then(x=>{data=x;$("#ps-total").textContent=data.sorted.length.toLocaleString();draw();if(param){const p=data.map.get(param)||data.map.get(data.key(param));if(p)show(p);else{profile.hidden=false;profile.replaceChildren(node("p","This payer profile was not found. Search the directory below.","ps-warning"));}}}).catch(()=>count.textContent="Directory could not load. Refresh the page to retry.");
 search.addEventListener("input",()=>{limit=60;draw();});source.addEventListener("change",()=>{limit=60;draw();});more.addEventListener("click",()=>{limit+=60;draw();});
 $("#ps-browse").addEventListener("click",()=>{$("#ps-search").focus();$("#ps-directory").scrollIntoView({behavior:"smooth"});});
}
initDropdown();initPage();
})();