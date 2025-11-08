/* Dashboard module - renders stats and recent activity */
window.Modules = window.Modules || {};
Modules.Dashboard = (function(){
  function render(state){
    const html = `
      <section class="card p-4 rounded bg-slate-800/40">
        <div class="grid grid-cols-4 gap-4 mb-4">
          <div class="p-4 rounded bg-slate-900/30">
            <div class="text-xs text-slate-400">Total Trades</div>
            <div id="totalTrades" class="text-2xl font-bold">${state.trades.length}</div>
          </div>
          <div class="p-4 rounded bg-slate-900/30">
            <div class="text-xs text-slate-400">Winning Trades</div>
            <div id="winTrades" class="text-2xl font-bold text-green-400">${state.trades.filter(t=>t.pl>0).length}</div>
          </div>
          <div class="p-4 rounded bg-slate-900/30">
            <div class="text-xs text-slate-400">Losing Trades</div>
            <div id="lossTrades" class="text-2xl font-bold text-red-400">${state.trades.filter(t=>t.pl<0).length}</div>
          </div>
          <div class="p-4 rounded bg-slate-900/30">
            <div class="text-xs text-slate-400">Research Notes</div>
            <div id="totalResearch" class="text-2xl font-bold">${state.research.length}</div>
          </div>
        </div>

        <div class="grid grid-cols-3 gap-4">
          <div class="col-span-2 p-4 rounded bg-slate-900/20">
            <h3 class="font-semibold mb-2">Recent Activity</h3>
            <ul id="recentActivity" class="text-sm text-slate-300"></ul>
          </div>
          <div class="p-4 rounded bg-slate-900/20">
            <h3 class="font-semibold mb-2">Key / Value Vars</h3>
            <div id="kvList" class="text-sm text-slate-300"></div>
          </div>
        </div>
      </section>
    `;
    document.getElementById('app').innerHTML = html;
    renderRecent(state);
  }

  function renderRecent(state){
    const ra = document.getElementById('recentActivity');
    ra.innerHTML = '';
    const recent = [].concat(state.trades.map(t=>({type:'trade',date:t.date,title:t.symbol,note:t.notes})), state.research.map(r=>({type:'research',date:r.date,title:r.title,note:r.body})))
      .sort((a,b)=>new Date(b.date)-new Date(a.date)).slice(0,8);
    recent.forEach(it=>{
      const li = document.createElement('li');
      li.className='py-2 border-b border-slate-700';
      li.innerHTML = `<div class="font-medium">${it.title} <span class="text-xs text-slate-400">(${it.type})</span></div><div class="text-xs text-slate-400">${(it.note||'').slice(0,120)}</div>`;
      ra.appendChild(li);
    });
    // KV list
    const kvEl = document.getElementById('kvList'); kvEl.innerHTML='';
    const kv = state.kv || {};
    Object.keys(kv).forEach(k=>{
      const d = document.createElement('div');
      d.className='mb-2';
      d.innerHTML = `<div class="font-medium">${k}</div><div class="text-xs text-slate-400">${kv[k]}</div>`;
      kvEl.appendChild(d);
    });
  }

  return { render, renderRecent };
})();
