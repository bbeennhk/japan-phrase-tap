// Japan Phrase Tap analytics (GA4 G-D8PX1K9DQV) with consent-first loading.
// No tracking script is loaded and no event is sent before the visitor accepts.
// Sensitive categories (pharmacy/emergency) never send phrase_id/category/subcategory.
(function(){
  var MID='G-D8PX1K9DQV', KEY='jpt-analytics-consent';
  var consent=null;
  try{consent=localStorage.getItem(KEY)}catch(e){}
  window.dataLayer=window.dataLayer||[];
  function gtag(){dataLayer.push(arguments)}
  window.gtag=gtag;
  gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied'});
  var loaded=false;
  function load(){
    if(loaded)return;loaded=true;
    gtag('consent','update',{analytics_storage:'granted'});
    var s=document.createElement('script');
    s.async=true;
    s.src='https://www.googletagmanager.com/gtag/js?id='+MID;
    s.onerror=function(){};
    document.head.appendChild(s);
    gtag('js',new Date());
    gtag('config',MID,{anonymize_ip:true,allow_google_signals:false,allow_ad_personalization_signals:false});
  }
  var SENSITIVE={pharmacy:1,emergency:1};
  window.jptTrack=function(name,params){
    if(consent!=='granted'||typeof gtag!=='function')return;
    var p={},src=params||{};
    for(var k in src)if(src[k]!==undefined&&src[k]!==null&&src[k]!=='')p[k]=src[k];
    if(SENSITIVE[p.category]){delete p.phrase_id;delete p.category;delete p.subcategory}
    try{gtag('event',name,p)}catch(e){}
  };
  function lang(){
    try{var l=localStorage.getItem('jpt-lang');if(l)return l}catch(e){}
    return (document.documentElement.lang||'').indexOf('zh')===0?'zh':'en';
  }
  function banner(){
    if(consent)return;
    var zh=lang()==='zh';
    var box=document.createElement('div');
    box.id='jpt-consent';
    box.setAttribute('role','dialog');
    box.style.cssText='position:fixed;left:12px;right:12px;bottom:12px;z-index:9999;max-width:560px;margin:auto;background:#fff;color:#183949;border:1px solid #d7e3e1;border-radius:16px;box-shadow:0 10px 32px rgba(24,57,73,.22);padding:14px 16px;font:14px/1.5 system-ui,sans-serif';
    box.innerHTML='<p style="margin:0 0 10px">'+(zh?'我哋想用匿名統計（Google Analytics）了解邊啲句子最常用，改善網站。唔會收集姓名、搜尋文字或精確位置。':'We use anonymous statistics (Google Analytics) to see which phrases help most and improve the site. No names, search text, or precise location are collected.')+'</p>'+
      '<div style="display:flex;gap:8px;justify-content:flex-end">'+
      '<button id="jpt-consent-no" style="min-height:44px;padding:8px 16px;border-radius:999px;border:1px solid #c9d8d5;background:#fff;color:#183949;font:inherit;cursor:pointer">'+(zh?'唔使喇':'Decline')+'</button>'+
      '<button id="jpt-consent-yes" style="min-height:44px;padding:8px 16px;border-radius:999px;border:0;background:#08796f;color:#fff;font:inherit;font-weight:700;cursor:pointer">'+(zh?'好，同意':'Accept')+'</button></div>';
    document.body.appendChild(box);
    document.getElementById('jpt-consent-yes').onclick=function(){
      consent='granted';try{localStorage.setItem(KEY,consent)}catch(e){}
      box.remove();load();
    };
    document.getElementById('jpt-consent-no').onclick=function(){
      consent='denied';try{localStorage.setItem(KEY,consent)}catch(e){}
      box.remove();
    };
  }
  if(consent==='granted')load();
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',banner);
  else banner();
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a[href*="ko-fi.com"]');
    if(!a)return;
    window.jptTrack('coffee_click',{button_position:a.id==='support'?'top':(a.closest('footer')?'footer':'other'),interface_language:lang()});
  },true);
  addEventListener('appinstalled',function(){window.jptTrack('pwa_install',{interface_language:lang()})});
})();
