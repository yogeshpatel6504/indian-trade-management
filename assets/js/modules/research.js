/* Research module */
window.Modules = window.Modules || {};
Modules.Research = (function(){
  function render(state, onSaveKVAndNote){
    const html = `
      <section class="card p-4 rounded bg-slate-800/40">
        <div class="flex items-center justify-between mb-4">
          <h2 class="text-lg font-semibold">Research / Market Notes</h2>
          <div class="text-sm text-slate-400">Create notes + dynamic key/value variables</div>
        </div>
        <form id="researchForm" class="space-y-3 p-4 rounded bg-slate-900/20">
          <div class="grid grid-cols-3 gap-3">
            <input required id="rTitle" placeholder="Title" class="col-span-2 p-2 rounded bg-slate-700" />
            <select id="rTag" class="p-2 rounded bg-slate-700"><option value="macro">Macro</option><option value="technical">Technical</option><option value="news">News</option><option value="strategy">Strategy</option></select>
          </div>
          <textarea id="rBody" rows="4" placeholder="Write your research here" class="w-full p-2 rounded bg-slate-700"></textarea>

          <div>
            <div class="flex items-center justify-between mb-2">
              <div class="text-sm text-slate-300">Dynamic Key / Value variables</div>
              <button type="button" id="addKV" class="text-xs px-2 py-1 rounded bg-slate-700">Add KV</button>
            </div>
            <div id="kvContainer" class="space-y-2"></div>
          </div>

          <div class="flex items-center gap-2">
            <button class="px-3 py-2 rounded bg-indigo-600" type="submit">Save Research</button>
            <button type="button" id="clearResearch" class="px-3 py-2 rounded bg-slate-700">Clear</button>
          </div>
        </form>

        <div class="mt-6">
          <h3 class="font-semibold mb-2">Saved Research</h3>
          <ul id="researchList" class="divide-y divide-slate-700"></ul>
        </div>
      </section>
    `;
    document.getElementById('app').innerHTML = html;
    document.getElementById('addKV').addEventListener('click', addKVRow);
    document.getElementById('clearResearch').addEventListener('click', ()=>{ document.getElementById('researchForm').reset(); document.getElementById('kvContainer').innerHTML=''; });
    document.getElementById('researchForm').addEventListener('submit', (e)=>{
      e.preventDefault();
      const title = document.getElementById('rTitle').value;
      const body = document.getElementById('rBody').value;
      const tag = document.getElementById('rTag').value;
      const kv = {};
      document.querySelectorAll('.kv-row').forEach(r=>{
        const k = r.querySelector('.kv-k').value;
        const v = r.querySelector('.kv-v').value;
        if(k) kv[k]=v;
      });
      const note = { id: 'r_'+Date.now(), title, body, tag, kv, date: new Date().toISOString() };
      onSaveKVAndNote(note);
      document.getElementById('researchForm').reset(); document.getElementById('kvContainer').innerHTML='';
    });
    renderList(state);
  }

  function addKVRow(){ const c = document.getElementById('kvContainer'); const div = document.createElement('div'); div.className='kv-row flex gap-2'; div.innerHTML = `<input placeholder="key" class="kv-k p-2 rounded bg-slate-700 flex-1"/><input placeholder="value" class="kv-v p-2 rounded bg-slate-700 flex-1"/><button type="button" class="kv-rem px-2 rounded bg-red-600">x</button>`; c.appendChild(div); div.querySelector('.kv-rem').addEventListener('click', ()=>div.remove()); }

  function renderList(state){
    const ul = document.getElementById('researchList'); ul.innerHTML = '';
    state.research.slice().reverse().forEach(r=>{
      const li = document.createElement('li'); li.className='py-3';
      const kvs = Object.entries(r.kv||{}).map(([k,v])=>`<span class="inline-block mr-2 text-xs px-2 py-1 bg-slate-700 rounded">${k}: ${v}</span>`).join('');
      li.innerHTML = `<div class="flex items-start justify-between"><div><div class="font-medium">${r.title}</div><div class="text-xs text-slate-400">${r.tag} — ${r.date.slice(0,10)}</div></div></div><div class="mt-2 text-sm text-slate-300">${r.body}</div><div class="mt-2">${kvs}</div>`;
      ul.appendChild(li);
    });
  }

  return { render, addKVRow };
})();
