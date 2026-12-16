(() => {
  "use strict";
  const $ = id => document.getElementById(id);
  const links = [...document.querySelectorAll(".bar a")];
  const panes = [...document.querySelectorAll(".pane")];
  const icon = name => `<svg class="ico" aria-hidden="true"><use href="#i-${name}"/></svg>`;
  const dialog = $("confirm-test");
  let run = null;
  function confirmAction(title,copy,button,action) {
    $("confirm-title").textContent = title;
    $("confirm-copy").textContent = copy;
    $("confirm-action").textContent = button;
    dialog.returnValue = "cancel";
    dialog.querySelector("form").onsubmit = event => {
      event.preventDefault();
      dialog.close();
      if (event.submitter === $("confirm-action")) action();
    };
    dialog.showModal();
  }
  function route() {
    const hash = location.hash;
    if (hash === "#content") return;
    const panel = panes.find(p => "#" + p.id === hash) || $("aptitude");
    if (run && panel !== $("aptitude")) {
      history.replaceState(null,"","#aptitude");
      askExit(hash);
      return;
    }
    if (panel !== $("aptitude")) show("setup");
    panes.forEach(p => p.hidden = p !== panel);
    links.forEach(a => a.hash === "#" + panel.id ? a.setAttribute("aria-current","page") : a.removeAttribute("aria-current"));
    window.scrollTo(0,0);
  }
  links.forEach(link => link.addEventListener("click",e => {
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    if (location.hash !== link.hash) history.pushState(null,"",link.hash);
    show("setup");
    route();
  }));
  function show(view) {
    ["setup","session","report","past"].forEach(id => $(id).hidden = id !== view);
    document.body.classList.toggle("exam",view === "session");
    document.body.classList.toggle("compact",view !== "setup");
    window.scrollTo(0,0);
  }
  function focusHeading(id) {
    const h=$(id).querySelector("h2");
    h.tabIndex = -1;
    h.focus({preventScroll:true});
  }
  window.addEventListener("hashchange",route);
  route();
  const bank = window.ZKAptitude;
  if (!bank || !bank.length) return;
  const meta = {
    mixed:["Mixed test","grid"], english:["English grammar","book"],
    math:["Mathematics","math"], logic:["Logical reasoning","brain"], billing:["Medical billing","med"]
  };
  const subjects = Object.keys(meta).slice(1);
  const ids = bank.map((_,i) => i);
  const pool = Object.fromEntries(subjects.map(t => [t,ids.filter(i => bank[i].topic === t)]));
  function shuffle(list) {
    const result=list.slice();
    for (let i=result.length-1; i>0; i--) {
      const j=Math.floor(Math.random()*(i+1));
      [result[i],result[j]] = [result[j],result[i]];
    }
    return result;
  }
  // Only store a versioned answer record. No names, CV data or form contents.
  const key = "zk.career.attempts.v1";
  let saved = [], persistent = true;
  function valid(r) {
    return r && Object.hasOwn(meta,r.topic) && typeof r.topic === "string" &&
      Number.isSafeInteger(r.date) && r.date>0 && r.date<8640000000000000 &&
      Number.isSafeInteger(r.seconds) && r.seconds>=0 &&
      [0,10,20,30].includes(r.limit) && Array.isArray(r.ids) && r.ids.length>0 && r.ids.length<=40 &&
      Array.isArray(r.answers) && r.answers.length===r.ids.length &&
      r.ids.every(i=>Number.isInteger(i) && bank[i]) && r.answers.every(i=>[-1,0,1,2,3].includes(i));
  }
  try {
    const records=JSON.parse(localStorage.getItem(key) || "[]");
    if (Array.isArray(records)) saved=records.filter(valid).slice(0,12);
  } catch { persistent=false; }
  function updateNote() {
    $("memory").textContent = persistent ? "Last 12 results saved in this browser" : "Results available in this tab until you reload";
  }
  function save() {
    try {
      if (saved.length) localStorage.setItem(key,JSON.stringify(saved));
      else localStorage.removeItem(key);
      persistent=true;
    } catch { persistent=false; }
    updateNote();
  }
  updateNote();
  // Use least recently seen exercises first within each skill. Draw one
  // question per family per round, then interleave the selected subjects.
  function sample(topic,count) {
    const seen=new Map();
    saved.slice().reverse().forEach((r,n)=>r.ids.forEach(i=>seen.set(i,n+1)));
    const decks = {};
    const groups = topic==="mixed" ? subjects : [topic];
    for (const t of groups) {
      const bySkill=new Map();
      for (const i of shuffle(pool[t])) {
        const f=bank[i].family;
        if(!bySkill.has(f)) bySkill.set(f,[]);
        bySkill.get(f).push(i);
      }
      const recent=i=>seen.get(i)||0;
      for(const row of bySkill.values()) row.sort((a,b)=>recent(b)-recent(a));
      const deck=[];
      while(deck.length < Math.min(count,pool[t].length)) {
        const round=[];
        for (const row of bySkill.values()) if(row.length) round.push(row.pop());
        deck.push(...shuffle(round).sort((a,b)=>recent(a)-recent(b)));
      }
      decks[t]=deck;
    }
    const picked=[];
    while(picked.length<count) for (const t of shuffle(groups)) {
      picked.push(decks[t].shift());
      if (picked.length===count) break;
    }
    return picked;
  }
  const badge = t=>`<span class="badge ${t}">${icon(meta[t][1])}</span>`;
  $("subjects").innerHTML = Object.entries(meta).map(([t,[name]])=>
    `<label class="choice"><input type="radio" name="topic" value="${t}" ${t==="mixed"?"checked":""}>
      ${badge(t)}<strong>${name}</strong><span class="count">${t==="mixed"?bank.length:pool[t].length} <span>questions</span></span><i></i></label>`).join("");
  function segment(id,values) {
    $(id).innerHTML=values.map(v=>`<label><input name="${id}" type="radio" value="${v}" ${v===20?"checked":""}><span>${id==="limits"?(v?v+" min":"Untimed"):v}</span></label>`).join("");
  }
  segment("lengths",[10,20,40]);
  segment("limits",[0,10,20,30]);
  const selected = name=>document.querySelector('input[name="'+name+'"]:checked').value;
  const duration = sec=>[Math.floor(sec/60),sec%60].map(n=>String(n).padStart(2,"0")).join(":");
  function pace() {
    const seconds = 60*Number(selected("limits"))/Number(selected("lengths"));
    $("pace").innerHTML=icon("bolt")+(seconds ? `${seconds} seconds per question on average` : "Practice at your own pace");
  }
  $("setup").onchange = pace;
  pace();
  $("loading").hidden=true;
  $("start-test").disabled=$("history").disabled=false;
  $("history").onclick = past;
  $("start-test").onclick=()=>{
    const topic=selected("topic");
    start(topic,sample(topic,Number(selected("lengths"))),Number(selected("limits")));
  };
  function start(topic,items,limit) {
    show("session");
    const date=Date.now();
    run={topic,limit,ids:items,answers:items.map(()=>-1),orders:items.map(()=>shuffle([0,1,2,3])),
      flags:new Set(),at:0,date,deadline:date+limit*60000};
    $("session").innerHTML=`
      <div class="head-row session-top">
        <strong>${icon("clip")} ${meta[topic][0]}</strong>
        <span id="clock" role="timer">${icon("time")} <span id="time-left"></span></span>
        <button id="exit" class="plain">${icon("close")} Exit</button>
      </div>
      <div class="exam-grid">
        <div id="question" class="surface"></div>
        <aside class="surface overview">
          <div class="between"><h3>Progress</h3><span id="done"></span></div>
          <progress id="meter" aria-label="Questions answered" max="${items.length}"></progress>
          <div id="positions" aria-label="Go to a question"></div>
          <p id="status"></p>
          <button class="wide" id="finish">${icon("check")} Finish test</button>
        </aside>
      </div>`;
    $("exit").onclick=()=>askExit();
    $("finish").onclick=askFinish;
    $("positions").onclick=e=>{
      const b=e.target.closest("button");
      if (b && run && tick()) question(Number(b.dataset.pos));
    };
    question(0);
    tick();
    if (limit) run.timer=setInterval(tick,250);
  }
  function tick() {
    if (!run) return false;
    const secs=Math.ceil((run.deadline-Date.now())/1000);
    if (run.limit && secs<=0) { finish(true); return false; }
    const display=run.limit?duration(secs):"Untimed";
    if ($("time-left").textContent!==display) {
      $("time-left").textContent=display;
      $("clock").classList.toggle("urgent", !!run.limit && secs<=60);
      if (run.limit && secs===60) $("alerts").textContent="One minute remaining.";
    }
    return true;
  }
  document.addEventListener("visibilitychange",()=>{if(!document.hidden) tick();});
  window.addEventListener("pageshow",()=>{if(run) tick();});
  window.addEventListener("beforeunload",e=>{if(run){e.preventDefault();e.returnValue="";}});
  const skipped=()=>run.answers.filter(x=>x===-1).length;
  function overview() {
    const n=run.ids.length, blank=skipped();
    $("done").textContent=`${n-blank} / ${n}`;
    $("meter").value=n-blank;
    $("status").textContent=`${blank} unanswered · ${run.flags.size} flagged`;
    $("positions").innerHTML=run.ids.map((_,k)=>{
      const flag=run.flags.has(k), answered=run.answers[k]!==-1;
      return `<button data-pos="${k}" class="${answered?"answered":""} ${flag?"marked":""}" aria-label="Question ${k+1}, ${answered?"answered":"unanswered"}${flag?", flagged":""}" ${run.at===k?'aria-current="step"':""}>${k+1}</button>`;
    }).join("");
    const mark=run.flags.has(run.at);
    $("flag").setAttribute("aria-pressed",String(mark));
    $("flag").innerHTML=icon("flag")+(mark?"Flagged":"Flag");
  }
  function question(k) {
    run.at=k;
    const q=bank[run.ids[k]],last=k===run.ids.length-1;
    $("question").innerHTML=`
      <div class="between">
        <span class="topic">${badge(q.topic)}${meta[q.topic][0]}</span>
        <button class="plain" id="flag"></button>
      </div>
      <p class="kicker">Question ${k+1} of ${run.ids.length}</p>
      <h2 id="prompt">${q.prompt}</h2>
      <fieldset class="answers" aria-labelledby="prompt">
        ${run.orders[k].map((i,j)=>`<label class="answer">
          <input type="radio" name="answer" value="${i}" ${run.answers[k]===i?"checked":""}>
          <b>${"ABCD"[j]}</b><span>${q.options[i]}</span>${icon("check")}</label>`).join("")}
      </fieldset>
      <div class="between moves">
        <button id="prev" ${k===0?"disabled":""}>${icon("back")} Back</button>
        <button class="primary" id="next">${last?"Finish test":"Next"} ${icon(last?"check":"go")}</button>
      </div>`;
    $("question").onchange=e=>{
      if(run && tick()) {run.answers[k]=Number(e.target.value);overview();}
    };
    $("flag").onclick=()=>{
      if (!tick()) return;
      if (run.flags.has(k)) run.flags.delete(k);
      else run.flags.add(k);
      overview();
    };
    $("prev").onclick=()=>{if(tick() && k>0) question(k-1);};
    $("next").onclick=()=>{if(tick()) last?askFinish():question(k+1);};
    overview();
    window.scrollTo(0,0);
    focusHeading("question");
  }
  function reset() {
    clearInterval(run.timer);
    run=null;
    $("session").replaceChildren();
    $("alerts").textContent="";
  }
  function askExit(next) {
    confirmAction("Exit this test?","Your current answers will be discarded. Previous scores will stay in your history.","Exit test",()=>{
      reset();
      show("setup");
      if (next) location.hash=next;
      else focusHeading("setup");
    });
  }
  function askFinish() {
    if(!tick()) return;
    const blank=skipped();
    confirmAction("Finish this test?",(blank?`${blank} unanswered. Unanswered questions earn zero points.`:"You answered every question.")+
      (run.flags.size?` Flagged for review — ${run.flags.size}.`:"")+" You can review solutions after submission.","See results",()=>finish(false));
  }
  function finish(timeout) {
    if(!run) return;
    if(dialog.open) dialog.close("cancel");
    const {topic,limit,ids,answers,date}=run;
    const expired=!!limit && (timeout || Date.now()>=run.deadline);
    const record={topic,limit,ids,answers,date,expired,seconds:expired?limit*60:Math.max(0,Math.floor((Date.now()-date)/1000))};
    reset();
    saved=[record,...saved].slice(0,12);
    save();
    report(record);
  }

  function score(r) {
    const right=r.answers.filter(a=>a===0).length;
    const missed=r.ids.filter((_,k)=>r.answers[k]!==0);
    const blank=r.answers.filter(a=>a===-1).length;
    return {right,missed,blank,pct:Math.round(right*100/r.ids.length)};
  }
  const stamp = r=>new Date(r.date).toLocaleString(undefined,{month:"short",day:"numeric",year:"numeric",hour:"numeric",minute:"2-digit"});
  function backToSetup() {
    show("setup");
    focusHeading("setup");
  }
  function report(r) {
    show("report");
    const {right,missed,blank,pct}=score(r);
    const total=r.ids.length;
    const bars=subjects.map(t=>{
      const indices=r.ids.map((_,k)=>k).filter(k=>bank[r.ids[k]].topic===t);
      if(!indices.length) return "";
      const count=indices.filter(k=>r.answers[k]===0).length;
      return `<div class="breakdown ${t}">${badge(t)}<div>
        <div class="between"><strong>${meta[t][0]}</strong><b>${count} / ${indices.length}</b></div>
        <div class="track"><i style="width:${100*count/indices.length}%"></i></div></div></div>`;
    }).join("");
    $("report").innerHTML=`
      <div class="head-row"><div>
        <h2>${r.expired?"Time’s up":"Test results"}</h2>
        <p class="sub">${meta[r.topic][0]} · ${stamp(r)}</p></div>
        <button id="records">${icon("history")} Test history</button>
      </div>
      <div class="results-grid surface">
        <div class="summary">
          <div class="ring" style="--pct:${pct}%"><b>${pct}%</b></div>
          <div><h3>${right} of ${total} correct</h3>
            <p>${missed.length-blank} incorrect · ${blank} unanswered</p>
            <p>${icon("time")} ${duration(r.seconds)} ${r.limit?"of "+r.limit+" min":"· Untimed"}</p>
          </div>
        </div>
        <div class="bars">${bars}</div>
      </div>
      <div class="actions links">
        ${missed.length?`<button class="primary" id="retry" title="Practice missed questions without a timer">${icon("reset")} Retry missed (${missed.length})</button>`:""}
        <button id="new" class="${missed.length?"":"primary"}">${icon("clip")} New test</button>
      </div>
      ${!persistent?'<p role="status">Browser storage is unavailable. Results will only last until you reload.</p>':""}
      <div class="between review-head"><h3>Answer review</h3><div class="tabs">
        ${missed.length?`<button id="missed">Missed (${missed.length})</button>`:""}
        <button id="all">All (${total})</button></div></div>
      <div id="review"></div>`;
    $("new").onclick=backToSetup;
    $("records").onclick=past;
    if (missed.length) $("retry").onclick=()=>start(r.topic,shuffle(missed),0);
    function review(onlyMissed) {
      $("all").setAttribute("aria-pressed",String(!onlyMissed));
      if ($("missed")) $("missed").setAttribute("aria-pressed",String(onlyMissed));
      $("review").innerHTML=r.ids.map((id,k)=>{
        const a=r.answers[k],q=bank[id];
        if (onlyMissed && a===0) return "";
        return `<article class="review-item">
          <div class="kicker">Question ${k+1} · ${meta[q.topic][0]} <span class="${a===0?"right":"wrong"}">${a===0?"Correct":a===-1?"Unanswered":"Incorrect"}</span></div>
          <h4>${q.prompt}</h4>
          ${a>0?`<p class="wrong">Your answer — ${q.options[a]}</p>`:""}
          <p class="right">Correct answer — ${q.options[0]}</p>
          <p>${q.why}</p>
        </article>`;
      }).join("");
    }
    $("all").onclick=()=>review(false);
    if ($("missed")) $("missed").onclick=()=>review(true);
    review(missed.length>0);
    focusHeading("report");
  }
  function past() {
    show("past");
    $("past").innerHTML=`
      <div class="head-row"><div><h2>Test history</h2><p class="sub">${$("memory").textContent}</p></div>
      <button id="home-test">${icon("back")} New test</button></div>
      <div class="surface history-list">
      ${saved.length?saved.map((r,n)=>{
        const {pct,right}=score(r);
        return `<button class="record" data-record="${n}">
          ${badge(r.topic)}<span><strong>${meta[r.topic][0]}</strong><small>${stamp(r)} · ${duration(r.seconds)}</small></span>
          <span class="historic-score">${pct}%<small>${right} / ${r.ids.length}</small></span>${icon("chev")}</button>`;
      }).join(""):`<div class="empty">${icon("chart")}<h3>No results yet</h3><p>Finish your first test to review it here.</p></div>`}
      </div>
      ${saved.length?'<button id="clear" class="plain">Clear history</button>':""}`;
    $("home-test").onclick=backToSetup;
    $("past").querySelectorAll("[data-record]").forEach(b=>b.onclick=()=>report(saved[b.dataset.record]));
    if ($("clear")) $("clear").onclick=()=>confirmAction("Clear test history?","This removes all saved aptitude test results from this browser.","Clear history",()=>{
      saved=[];
      save();
      $("report").replaceChildren();
      past();
    });
    focusHeading("past");
  }
})();
