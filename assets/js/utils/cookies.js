/* cookies + localStorage helper for JSON objects */
window.StorageHelper = (function(){
  function cookieName(prefix){ return (prefix||'itm_') + 'data'; }
  function set(name,obj,days=365){
    try{
      const json = JSON.stringify(obj);
      const enc = btoa(unescape(encodeURIComponent(json)));
      const d = new Date(); d.setDate(d.getDate()+days);
      document.cookie = encodeURIComponent(name)+'='+enc+'; expires='+d.toUTCString()+'; path=/';
    }catch(e){
      localStorage.setItem(name, JSON.stringify(obj));
    }
  }
  function get(name){
    try{
      const c = document.cookie.split('; ').find(r=>r.startsWith(encodeURIComponent(name)+'='));
      if(!c){ const ls = localStorage.getItem(name); return ls?JSON.parse(ls):null; }
      const enc = c.split('=')[1]; return JSON.parse(decodeURIComponent(escape(atob(enc))));
    }catch(e){
      const ls = localStorage.getItem(name); return ls?JSON.parse(ls):null;
    }
  }
  function erase(name){ document.cookie = encodeURIComponent(name)+'=; Max-Age=-99999999; path=/'; localStorage.removeItem(name); }
  return {cookieName, set, get, erase};
})();
