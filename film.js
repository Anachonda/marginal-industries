/* Fallback for environments where direct media streaming fails. */
const video=document.querySelector('video'), button=document.querySelector('#fallback'), status=document.querySelector('#status');
let objectUrl;
button.addEventListener('click',async()=>{
  button.disabled=true; status.textContent='Loading the complete film…';
  try {
    const source=[...video.querySelectorAll('source')].find(s=>video.canPlayType(s.type))||video.querySelector('source');
    const response=await fetch(source.src,{credentials:'same-origin'});
    if(!response.ok)throw Error('Film unavailable');
    const blob=await response.blob();
    if(blob.size<10000)throw Error('Incomplete film');
    if(objectUrl)URL.revokeObjectURL(objectUrl);
    objectUrl=URL.createObjectURL(new Blob([blob],{type:source.type}));
    video.src=objectUrl;video.load();
    try {await video.play();status.textContent='';} catch {status.textContent='Film loaded. Press play in the video player.';}
  } catch {status.textContent='Unable to load the film here. Use Download MP4.';}
  finally {button.disabled=false;}
});
video.addEventListener('error',()=>{status.textContent='Playback unavailable. Select Load full video or Download MP4.';});
