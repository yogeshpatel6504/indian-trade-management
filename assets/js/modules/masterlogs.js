/* Master Logs: combine trades + research for a selected date */
window.Modules = window.Modules || {};
Modules.MasterLogs = (function(){
  function render(state){
    const html = `
      <section class="card p-4 rounded bg-slate-800/40">
        <div class="flex items-center justify-between mb-4">
          <h2 class="text-lg font-semibold">Master Logs</h2>
          <div class="text-sm text-slate-400">Combined Trades + Today's Research</div>
        </div>
        <div class="p-4 rounded bg-slate-900/20">
          <div class="mb-3">
            <label class="text-sm text-slate-400">Select date</label>
            <input type="date" id="masterDate" class="p-2 rounded bg-slate-700 ml-2" />
          </div>
          <ul id="masterLogsList" class="divide-y divide-slate-700"></ul>
        </div>
      </section>
    `;
    document.getElementById('app').innerHTML = html;
    document.getElementById('masterDate').value = new Date().toISOString().slice(0,10);
    document.getElementById('masterDate').addEventListener('change', ()=> renderLogs(state));
    renderLogs(state);
  }
  function renderLogs(state){
    const d = document.getElementById('masterDate').value;
    const list = [];
    state.trades.forEach(t=>{ if(t.date.slice(0,10)===d) list.push({type:'trade',date:t.date,title:t.symbol,detail:t}); });
    state.research.forEach(r=>{ if(r.date.slice(0,10)===d) list.push({type:'research',date:r.date,title:r.title,detail:r}); });
    list.sort((a,b)=>new Date(b.date)-new Date(a.date));
    const ul = document.getElementById('masterLogsList'); ul.innerHTML='';
    if(list.length===0) ul.innerHTML = '<div class="text-slate-400 p-3">No logs for selected date</div>';
    list.forEach(it=>{
      const li = document.createElement('li'); li.className='py-2';
      if(it.type==='trade') li.innerHTML = `<div class="font-medium">Trade: ${it.title}</div><div class="text-xs text-slate-400">${it.detail.type} ${it.detail.qty}@${it.detail.price} — ${it.detail.notes||''}</div>`;
      else li.innerHTML = `<div class="font-medium">Research: ${it.title}</div><div class="text-xs text-slate-400">${it.detail.tag} — ${it.detail.body?.slice(0,160)||''}</div>`;
      ul.appendChild(li);
    });
  }

  return { render };
})();
