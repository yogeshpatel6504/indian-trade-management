/* Settings module */
window.Modules = window.Modules || {};
Modules.Settings = (function(){
  function render(state, onReset){
    const html = `
      <section class="card p-4 rounded bg-slate-800/40">
        <h2 class="text-lg font-semibold mb-4">Settings</h2>
        <div class="space-y-3">
          <div class="flex items-center gap-3">
            <label class="text-sm text-slate-300 w-40">Cookie prefix</label>
            <input id="cookiePrefix" class="p-2 rounded bg-slate-700" value="${state.settings?.cookiePrefix||'itm_'}" />
          </div>
          <div class="flex items-center gap-3">
            <label class="text-sm text-slate-300 w-40">Auto-save research</label>
            <input type="checkbox" id="autosaveResearch" ${state.settings?.autosaveResearch? 'checked':''} />
          </div>
          <div>
            <button id="resetBtn" class="px-3 py-2 rounded bg-red-600">Reset All Data</button>
          </div>
        </div>
      </section>
    `;
    document.getElementById('app').innerHTML = html;
    document.getElementById('resetBtn').addEventListener('click', ()=>{ if(confirm('Reset all data?')) onReset(); });
    document.getElementById('cookiePrefix').addEventListener('input', (e)=>{ state.settings = state.settings || {}; state.settings.cookiePrefix = e.target.value; });
    document.getElementById('autosaveResearch').addEventListener('change', (e)=>{ state.settings = state.settings || {}; state.settings.autosaveResearch = e.target.checked; });
  }

  return { render };
})();
