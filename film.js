/* Shared on-demand fallback. Native controls and captions stay in place. */
(() => {
 const video=document.querySelector('video'), button=document.querySelector('#fallback,#full'), status=document.querySelector('#status');
 if(!video||!button||!status)return;
 let objectUrl, pending=false;
 button.addEventListener('click',async()=>{
  if(pending)return;
  pending=true;button.disabled=true;
  try {
   if(!objectUrl){
    status.textContent='Loading the complete film…';
    const sources=[...video.querySelectorAll('source')];
    const source=sources.find(s=>video.canPlayType(s.type))||sources[0];
    const response=await fetch(source.src,{credentials:'same-origin'});
    if(!response.ok)throw Error('Film unavailable');
    const blob=await response.blob();
    if(blob.size<10000)throw Error('Incomplete film');
    objectUrl=URL.createObjectURL(new Blob([blob],{type:source.type}));
    const modes=[...video.textTracks].map(t=>t.mode);
    video.src=objectUrl;video.load();
    [...video.textTracks].forEach((t,i)=>{if(modes[i])t.mode=modes[i]});
   }
   try {await video.play();status.textContent='';} catch {status.textContent='Film loaded. Press play in the video player, or use Download MP4.';}
  } catch {status.textContent='Unable to load the film here. Use Download MP4.';}
  finally {pending=false;button.disabled=false;}
 });
 video.addEventListener('error',()=>{if(objectUrl){URL.revokeObjectURL(objectUrl);objectUrl=undefined;}status.textContent='Playback unavailable. Select Load full video or Download MP4.';});
 window.addEventListener('pagehide',e=>{if(!e.persisted&&objectUrl)URL.revokeObjectURL(objectUrl)});
})();
