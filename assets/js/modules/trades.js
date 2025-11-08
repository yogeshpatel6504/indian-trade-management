/* Trades module */
window.Modules = window.Modules || {};
Modules.Trades = (function(){
  function render(state, onSave){
    const html = `
      <section class="card p-4 rounded bg-slate-800/40">
        <div class="flex items-center justify-between mb-4">
          <h2 class="text-lg font-semibold">Trades</h2>
          <div>
            <button id="addTrade" class="px-3 py-2 rounded bg-green-600">Add Trade</button>
          </div>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full text-sm table-auto">
            <thead class="text-slate-400 text-left border-b border-slate-700">
              <tr><th class="py-2">Date</th><th>Symbol</th><th>Type</th><th>Qty</th><th>Price</th><th>P/L</th><th>Outcome</th><th>Notes</th></tr>
            </thead>
            <tbody id="tradesTable" class="divide-y divide-slate-700"></tbody>
          </table>
        </div>
      </section>
    `;
    document.getElementById('app').innerHTML = html;
    document.getElementById('addTrade').addEventListener('click', ()=> showModal());
    fillTable(state);
    // handle modal save (shared tradeModal form)
    const form = document.getElementById('tradeForm');
    form.onsubmit = function(e){
      e.preventDefault();
      const sym = document.getElementById('tSymbol').value.toUpperCase();
      const type = document.getElementById('tType').value;
      const qty = Number(document.getElementById('tQty').value);
      const price = Number(document.getElementById('tPrice').value);
      const pl = Number(document.getElementById('tPL').value || 0);
      const notes = document.getElementById('tNotes').value;
      const tr = { id: 't_'+Date.now(), date: new Date().toISOString(), symbol: sym, type, qty, price, pl, notes };
      onSave(tr);
      hideModal();
      form.reset();
    };
    document.getElementById('closeTradeModal').onclick = hideModal;
  }

  function fillTable(state){
    const tbody = document.getElementById('tradesTable');
    tbody.innerHTML = '';
    state.trades.slice().reverse().forEach(t=>{
      const tr = document.createElement('tr');
      const outcome = t.pl>0 ? 'WIN' : (t.pl<0 ? 'LOSS' : 'NEUTRAL');
      tr.innerHTML = `<td class="py-2">${t.date.slice(0,10)}</td><td>${t.symbol}</td><td>${t.type}</td><td>${t.qty}</td><td>${t.price}</td><td>${t.pl}</td><td class="font-semibold ${t.pl>0?'text-green-400':'text-red-400'}">${outcome}</td><td class="text-xs text-slate-400">${t.notes||''}</td>`;
      tbody.appendChild(tr);
    });
  }

  function showModal(){ document.getElementById('tradeModal').classList.remove('hidden'); }
  function hideModal(){ document.getElementById('tradeModal').classList.add('hidden'); }

  return { render };
})();
