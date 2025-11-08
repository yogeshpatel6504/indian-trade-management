/* Analysis: multiple charts + small insights */
window.Modules = window.Modules || {};
Modules.Analysis = (function(){
  function render(state){
    const html = `
      <section class="card p-4 rounded bg-slate-800/40">
        <h2 class="text-lg font-semibold mb-2">Trader Analysis</h2>
        <p class="text-sm text-slate-400 mb-4">Visual breakdown and quick insights</p>
        <div class="grid grid-cols-2 gap-4">
          <div class="p-4 rounded bg-slate-900/20"><h4 class="text-sm mb-2">Cumulative P/L</h4><canvas id="cumPL" height="140"></canvas></div>
          <div class="p-4 rounded bg-slate-900/20"><h4 class="text-sm mb-2">Win vs Loss Ratio</h4><canvas id="winLoss" height="140"></canvas></div>
          <div class="p-4 rounded bg-slate-900/20"><h4 class="text-sm mb-2">Instrument P/L Breakdown</h4><canvas id="instrPL" height="140"></canvas></div>
          <div class="p-4 rounded bg-slate-900/20"><h4 class="text-sm mb-2">Trade Type Distribution</h4><canvas id="typeDist" height="140"></canvas></div>
        </div>

        <div class="mt-4 p-4 rounded bg-slate-900/20">
          <h4 class="font-semibold">Quick Insights</h4>
          <div id="insights" class="text-sm text-slate-300 mt-2"></div>
        </div>
      </section>
    `;
    document.getElementById('app').innerHTML = html;
    renderCharts(state); renderInsights(state);
  }

  function renderCharts(state){
    // cumulative P/L
    const trades = state.trades.slice().sort((a,b)=>new Date(a.date)-new Date(b.date));
    const labels = trades.map(t=>t.date.slice(0,10));
    const cum = []; let s=0; trades.forEach(t=>{ s += Number(t.pl||0); cum.push(s); });
    const ctx1 = document.getElementById('cumPL').getContext('2d');
    new Chart(ctx1, { type:'line', data:{ labels, datasets:[{ label:'Cumulative P/L', data:cum, fill:false }] }, options:{ responsive:true } });

    // win vs loss
    const wins = trades.filter(t=>t.pl>0).length;
    const losses = trades.filter(t=>t.pl<0).length;
    const ctx2 = document.getElementById('winLoss').getContext('2d');
    new Chart(ctx2, { type:'doughnut', data:{ labels:['Wins','Losses'], datasets:[{ data:[wins,losses] }] } });

    // instrument P/L breakdown
    const byInstr = {};
    trades.forEach(t=> byInstr[t.symbol] = (byInstr[t.symbol]||0) + (Number(t.pl)||0));
    const ctx3 = document.getElementById('instrPL').getContext('2d');
    new Chart(ctx3, { type:'bar', data:{ labels:Object.keys(byInstr), datasets:[{ label:'P/L', data:Object.values(byInstr) }] }, options:{ responsive:true } });

    // trade type distribution
    const byType = {};
    trades.forEach(t=> byType[t.type] = (byType[t.type]||0) + 1);
    const ctx4 = document.getElementById('typeDist').getContext('2d');
    new Chart(ctx4, { type:'pie', data:{ labels:Object.keys(byType), datasets:[{ data:Object.values(byType) }] } });
  }

  function renderInsights(state){
    const insights = [];
    const wins = state.trades.filter(t=>t.pl>0);
    const losses = state.trades.filter(t=>t.pl<0);
    const winRate = state.trades.length? Math.round((wins.length/state.trades.length)*100):0;
    const avgWin = wins.length? Math.round(wins.reduce((s,x)=>s+Number(x.pl),0)/wins.length):0;
    const avgLoss = losses.length? Math.round(losses.reduce((s,x)=>s+Number(x.pl),0)/losses.length):0;
    insights.push(`Win rate: ${winRate}%`);
    insights.push(`Average win: ${avgWin}`);
    insights.push(`Average loss: ${avgLoss}`);
    const el = document.getElementById('insights'); el.innerHTML = insights.map(i=>`<div>${i}</div>`).join('');
  }

  return { render };
})();
