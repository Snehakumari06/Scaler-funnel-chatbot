(function(){
  function param(k){ return new URLSearchParams(location.search).get(k)||""; }
  const persona = document.getElementById('persona');
  const recTitle= document.getElementById('recTitle');
  const recBody = document.getElementById('recBody');
  const chips   = document.getElementById('chips');
  const join    = document.getElementById('join');
  const to      = document.getElementById('to');
  const subj    = document.getElementById('subj');
  const body    = document.getElementById('body');

  const email = param('email'), track = param('track')||'Data/AI', grade = param('grade')||'B', pers = param('persona')||'Fast Starter';

  persona.textContent = "Persona: " + pers + " • Fit " + grade;

  const RECS = {
    "Data/AI":{ title:"Roadmap to Data Engineering", body:"Pipelines → warehousing → orchestration. Ideal for data roles.", chips:["SQL","ETL","Airflow","Cloud"], url:"https://www.scaler.com/event/roadmap-to-data-engineering-6a/" },
    "Backend":{ title:"Systems Design for Backend", body:"APIs, DBs, caching, scale and reliability.", chips:["APIs","DBs","Caching","Design"], url:"https://www.scaler.com/" },
    "Frontend":{ title:"Modern Frontend Foundations", body:"React, performance and UX mastery.", chips:["React","Perf","UX"], url:"https://www.scaler.com/" }
  };
  const rec = RECS[track];
  recTitle.textContent = rec.title;
  recBody.textContent = rec.body;
  chips.innerHTML = "";
  rec.chips.forEach(c=>{ const s=document.createElement('span'); s.className='badge'; s.textContent=c; chips.appendChild(s); });
  join.href = rec.url;

  to.value = email;
  subj.value = "Next step for " + track + " — your free live class";
  body.value = [
    "Hi " + (email||"there") + ",",
    "",
    "Based on our mentor chat, your persona is: " + pers + ", and your fit score is: " + grade + ".",
    "I recommend: " + rec.title + ".",
    "",
    "Booking link: " + rec.url,
    "",
    "If you share availability, I can lock a slot or send a recording.",
    "",
    "Best,",
    "Scaler Team"
  ].join("\n");

  document.getElementById('copy').onclick = async ()=>{
    const txt = "To: " + to.value + "\nSubject: " + subj.value + "\n\n" + body.value;
    try{ await navigator.clipboard.writeText(txt); alert("Copied!"); }catch(e){ alert("Copy failed. Please copy manually."); }
  };

  document.getElementById('print').onclick = ()=>{ window.print(); };
})();