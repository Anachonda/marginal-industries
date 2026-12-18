/* Open the target accordion before fragment navigation; do not close its peers. */
(() => {
 function reveal(hash) {
  if(!hash || hash === '#') return;
  let id; try{ id=decodeURIComponent(hash.slice(1)); }catch{return;}
  const target=document.getElementById(id);if(!target)return;
  for(let parent=target;parent;parent=parent.parentElement) {
   if(parent.tagName==='DETAILS') parent.open=true;
  }
  const panel=target.querySelector(':scope > details'); if(panel)panel.open=true;
  return target;
 }
 document.addEventListener('click',e=>{
  const link=e.target.closest('a[href^="#"]');
  if(!link||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
  reveal(link.hash);
 });
 function fromLocation(){const target=reveal(location.hash);if(target)requestAnimationFrame(()=>target.scrollIntoView({block:'start'}));}
 window.addEventListener('hashchange',fromLocation);
 if(location.hash)fromLocation();
})();
