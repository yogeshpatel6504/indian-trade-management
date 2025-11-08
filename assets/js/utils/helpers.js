window.Helpers = (function(){
  function nowDate(){ return new Date().toISOString().slice(0,10); }
  function uid(prefix){ return (prefix||'id_') + Date.now() + '_' + Math.floor(Math.random()*9999); }
  function clamp(n,min,max){ return Math.max(min, Math.min(max,n)); }
  return { nowDate, uid, clamp };
})();
