(function(){
  function load(){ try{ return JSON.parse(localStorage.getItem("mentor_leads")||"[]"); }catch(e){ return []; } }
  function render(){
    const rows = load();
    const filter = document.getElementById('filter').value;
    const tbody = document.querySelector('#tbl tbody'); tbody.innerHTML="";
    rows.filter(r=>!filter || r.grade===filter).forEach(r=>{
      const tr = document.createElement('tr');
      tr.innerHTML = `<td>${r.email||""}</td><td>${r.goal||""}</td><td>${r.exp||""}</td><td>${r.track||""}</td><td>${r.urgency||""}</td><td>${r.slot||""}</td><td>${r.grade||""}</td><td>${new Date(r.created).toLocaleString()}</td>`;
      tbody.appendChild(tr);
    });
  }
  function toCSV(rows){
    const headers = ["email","goal","exp","track","urgency","slot","grade","persona","created"];
    const out = [headers.join(",")].concat(rows.map(r=>headers.map(h=>`"${String(r[h]||"").replace(/"/g,'""')}"`).join(",")));
    return out.join("\n");
  }
  document.getElementById('filter').addEventListener('change', render);
  document.getElementById('clear').addEventListener('click', ()=>{ localStorage.removeItem("mentor_leads"); render(); });
  document.getElementById('export').addEventListener('click', ()=>{
    const csv = toCSV(load());
    const url = URL.createObjectURL(new Blob([csv],{type:"text/csv"}));
    const a = document.createElement('a'); a.href=url; a.download="mentor_leads.csv"; a.click(); URL.revokeObjectURL(url);
  });
  render();
})();