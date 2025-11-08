/* main app: routing, state, persistence, wiring */
(function(){
  // state
  const DATA_NAME = 'itm_data_v1';
  window.AppState = { trades: [], research: [], kv: {}, settings: { cookiePrefix:'itm_', autosaveResearch:false } };

  // load / save
  function load(){
    const d = window.StorageHelper.get(DATA_NAME);
    if(d) Object.assign(window.AppState, d);
    // demo seed if empty
    if(!window.AppState.trades || window.AppState.trades.length===0){
      window.AppState.trades = [
        {id:'t_demo1', symbol:'RELIANCE', type:'BUY', qty:10, price:2450, pl:150, notes:'Demo buy', date:new Date().toISOString()},
        {id:'t_demo2', symbol:'TCS', type:'SELL', qty:5, price:3200, pl:-50, notes:'Demo sell', date:new Date().toISOString()}
      ];
      window.AppState.research = [{id:'r_demo', title:'Nifty range', body:'Demo note', tag:'technical', kv:{view:'neutral'}, date:new Date().toISOString()}];
      window.AppState.kv = {view:'neutral'};
      save();
    }
  }
  function save(){ window.StorageHelper.set(DATA_NAME, window.AppState); }

  // routing
  function show(page){
    document.getElementById('pageTitle').innerText = page[0].toUpperCase()+page.slice(1);
    const mod = {
      dashboard: Modules.Dashboard,
      trades: Modules.Trades,
      research: Modules.Research,
      masterlogs: Modules.MasterLogs,
      analysis: Modules.Analysis,
      settings: Modules.Settings
    }[page];
    if(!mod){ document.getElementById('app').innerHTML = '<div>Not found</div>'; return; }
    // render with callbacks where needed
    if(page==='dashboard') mod.render(window.AppState);
    else if(page==='trades') mod.render(window.AppState, (trade)=>{ window.AppState.trades.push(trade); save(); show('trades'); });
    else if(page==='research') mod.render(window.AppState, (note)=>{ window.AppState.research.push(note); Object.assign(window.AppState.kv, note.kv||{}); save(); show('research'); });
    else if(page==='masterlogs') mod.render(window.AppState);
    else if(page==='analysis') mod.render(window.AppState);
    else if(page==='settings') mod.render(window.AppState, ()=>{ window.AppState = {trades:[], research:[], kv:{}, settings:{cookiePrefix:'itm_', autosaveResearch:false}}; save(); show('dashboard'); });
  }

  // export
  document.addEventListener('click', function(e){
    if(e.target && e.target.id==='exportBtn'){
      const blob = new Blob([JSON.stringify(window.AppState,null,2)], {type:'application/json'});
      const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url; a.download = 'itm-data-'+new Date().toISOString().slice(0,10)+'.json'; a.click(); URL.revokeObjectURL(url);
    }
  });

  // nav buttons
  document.addEventListener('DOMContentLoaded', ()=>{
    document.getElementById('todayDate').innerText = new Date().toLocaleDateString();
    load();
    // wire nav
    document.querySelectorAll('.nav-btn').forEach(b=> b.addEventListener('click', ()=> show(b.dataset.page)));
    // default
    show('dashboard');
  });

  // expose save for modules
  window.AppSave = save;
})();
