(function(){
  const chat = document.getElementById('chat');
  const input = document.getElementById('text');
  const send = document.getElementById('send');

  const state = { email:'', goal:'', exp:'', track:'', urgency:'', slot:'' };

  const QUESTIONS = [
    { key:'goal', text:"What’s your primary goal right now?", quick:["Become a Data Engineer","Crack FAANG","Switch to Backend","Get my first dev job"] },
    { key:'exp',  text:"What best describes your experience level?", quick:["Student","0–1 yrs","1–3 yrs","3+ yrs"] },
    { key:'track',text:"Pick a focus area you’re excited about.", quick:["Data/AI","Backend","Frontend"] },
    { key:'urgency', text:"How soon do you want to start?", quick:["Immediately","1–3 months","Just exploring"] },
    { key:'slot', text:"Preferred time for sessions?", quick:["Weekday evenings","Weekends","Flexible"] },
    { key:'email', text:"What’s your email so I can send your plan?", quick:["use@my.email"] },
  ];

  const RECS = {
    "Data/AI":{ title:"Roadmap to Data Engineering", body:"Pipelines → warehousing → orchestration. Ideal for data roles.", chips:["SQL","ETL","Airflow","Cloud"], url:"https://www.scaler.com/event/roadmap-to-data-engineering-6a/" },
    "Backend":{ title:"Systems Design for Backend", body:"APIs, DBs, caching, scale and reliability.", chips:["APIs","DBs","Caching","Design"], url:"https://www.scaler.com/" },
    "Frontend":{ title:"Modern Frontend Foundations", body:"React, performance and UX mastery.", chips:["React","Perf","UX"], url:"https://www.scaler.com/" }
  };

  function scrollBottom(){ chat.scrollTop = chat.scrollHeight; }
  function el(html){ const d=document.createElement('div'); d.innerHTML=html.trim(); return d.firstChild; }
  function bot(text, extraHTML=""){
    const row = el(`<div class="row">
      <div class="avatar">S</div>
      <div class="bubble bot">${text}</div>
    </div>`);
    chat.appendChild(row);
    if(extraHTML){ chat.appendChild(el(extraHTML)); }
    scrollBottom();
  }
  function me(text){
    const row = el(`<div class="row"><div class="bubble me">${text}</div></div>`);
    chat.appendChild(row); scrollBottom();
  }
  function typing(on=true){
    let node = document.getElementById('typing');
    if(on && !node){
      node = el(`<div id="typing" class="row"><div class="avatar">S</div><div class="bubble bot"><span class="typing"></span></div></div>`);
      chat.appendChild(node);
    }else if(!on && node){ node.remove(); }
    scrollBottom();
  }

  function quickButtons(arr, key){
    const html = `<div class="quick">` + arr.map(v=>`<button data-k="${key}" data-v="${v}">${v}</button>`).join('') + `</div>`;
    return html;
  }

  function scoreLead(d){
    let s=0;
    s += d.urgency==="Immediately"?3:(d.urgency==="1–3 months"?2:1);
    s += d.exp==="3+ yrs"?3:(d.exp==="1–3 yrs"?2:1);
    s += d.slot==="Flexible"?3:2;
    const total=s+1, grade= total>=9?'A': total>=7?'B': total>=5?'C':'D';
    return { total, grade };
  }
  function persona(d){
    if(d.track==="Data/AI" && (d.exp==="1–3 yrs"||d.exp==="3+ yrs")) return "Analyst→Engineer";
    if(d.track==="Backend" && d.urgency!=="Just exploring") return "Systems Builder";
    if(d.track==="Frontend") return "UX Crafter";
    return "Fast Starter";
  }
  function saveLead(row){
    try{
      const key="mentor_leads"; const arr=JSON.parse(localStorage.getItem(key)||"[]"); arr.push(row); localStorage.setItem(key, JSON.stringify(arr));
    }catch(e){}
  }

  let step = 0;
  function askNext(){
    if(step>=QUESTIONS.length){
      const sc = scoreLead(state);
      const rec = RECS[state.track];
      const p  = persona(state);
      const payload = { ...state, total:sc.total, grade:sc.grade, persona:p, created:new Date().toISOString() };
      saveLead(payload);
      // Go to result page
      const qs = new URLSearchParams({ email:state.email, track:state.track, grade:sc.grade, persona:p });
      location.href = "result.html?"+qs.toString();
      return;
    }
    const q = QUESTIONS[step];
    typing(true);
    setTimeout(()=>{
      typing(false);
      bot(q.text, q.quick ? quickButtons(q.quick, q.key) : "");
      if(q.key==="email"){
        document.getElementById('text').placeholder = "you@example.com";
      }else{
        document.getElementById('text').placeholder = "Type or tap a quick reply…";
      }
    }, 500);
  }

  chat.addEventListener('click', e=>{
    if(e.target.tagName==="BUTTON" && e.target.dataset.k){
      const k=e.target.dataset.k, v=e.target.dataset.v;
      me(v);
      state[k]= (k==="email" && v==="use@my.email") ? "" : v;
      if(k==="email" && v==="use@my.email"){ document.getElementById('text').focus(); return; }
      step++; askNext();
    }
  });

  function handleSend(){
    const val = (input.value||"").trim();
    if(!val) return;
    me(val);
    const k = QUESTIONS[step]?.key;
    if(k){ state[k]=val; step++; }
    input.value="";
    askNext();
  }
  send.addEventListener('click', handleSend);
  input.addEventListener('keydown', e=>{ if(e.key==="Enter"){ e.preventDefault(); handleSend(); } });

  // Intro
  bot("Hey! I’m your Scaler mentor. I’ll build a quick plan + class rec for you.");
  bot("Ready?");
  askNext();
})();