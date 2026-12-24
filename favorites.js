const favKey='jpt-favorites-v1';
const phraseId=src=>Number(src.match(/(\d+)\.mp3/)[1]);
function readStars(){
 try{return new Set(JSON.parse(localStorage.getItem(favKey)||'[]'))}catch{return new Set()}
}
let stars=readStars();
function updateStars(){
 document.querySelectorAll('.star').forEach(b=>b.refresh());
 const count=document.querySelector('.favCount');
 if(count)count.textContent=stars.size;
}
function addStar(card,src,name,zh=false){
 const id=phraseId(src), b=document.createElement('button');
 b.type='button';b.className='star';
 b.refresh=()=>{
  const on=stars.has(id);
  b.textContent=on?'★':'☆';
  b.setAttribute('aria-pressed',on);
  b.title=zh?(on?'取消收藏':'加入收藏'):(on?'Remove from favorites':'Add to favorites');
  b.setAttribute('aria-label',b.title+' · '+name);
 };
 b.onclick=()=>{
  const adding=!stars.has(id);
  if(stars.has(id))stars.delete(id);else stars.add(id);
  if(window.jptTrack)jptTrack(adding?'favorite_add':'favorite_remove',{phrase_id:id,category:(card.dataset&&card.dataset.category)||(location.pathname.match(/\/(basic|airport|transport|hotel|restaurant|shopping|pharmacy|emergency)\//)||[])[1],subcategory:card.dataset&&card.dataset.subcategory,interface_language:zh?'zh':'en'});
  try{localStorage.setItem(favKey,JSON.stringify([...stars]))}
  catch{alert(zh?'瀏覽器未能儲存，收藏只限今次使用。':'Favorites are only available for this session.')}
  if(new URLSearchParams(location.search).get('cat')==='favorites' && typeof render==='function')render();
  else updateStars();
 };
 b.refresh();card.append(b);
}
function syncStars(){
 const next=readStars();
 if(JSON.stringify([...stars])===JSON.stringify([...next]))return;
 stars=next;
 if(typeof render==='function')render();else updateStars();
}
addEventListener('storage',e=>{if(!e.key||e.key===favKey)syncStars()});
addEventListener('pageshow',e=>{if(e.persisted)syncStars()});