const products={
apr:{code:"MI / APR–04",category:"Bathroom equipment",title:"Adaptive Paper Roll Holder",image:"apr.webp",description:"One roll. Two preferences. KneePrint™ compares the contours of both knees with locally stored profiles. If the visitor’s preference differs from the current setting, the carrier turns through 180° while the sensor and solar panel remain in place.",steps:["Stand facing the dark sensor window. Returning visitors are recognised automatically.","On your first visit, say “Over” for the room side or “Under” for the wall side. The holder repeats the question until you choose.","Wait for the confirmation tone if the carrier turns. When replacing a roll, keep the free edge on the same side as the last sheet."],specs:[["Recognition","KneePrint™"],["Orientation memory","32 local profiles"],["Carrier travel","180° in 1.95 seconds"],["Roll size","110 mm wide × Ø 98 mm"],["Fixed head","160 × 174 × 40 mm"],["Power","Solar panel · 3.2 V / 600 mAh cell"]]},
pcs:{code:"MI / PCS–01",category:"Desktop equipment",title:"Paperclip Straightener",image:"straightener.webp",description:"A dedicated desktop instrument for restoring bent wire paperclips to a straight, uniform length. Intended for applications where an unformed wire is preferred.",steps:["Insert the outer free end of the paperclip into the entry guide.","Turn the feed wheel until the wire passes through the straightening channel.","Remove the resulting wire from the exit slot."],specs:[["Mechanism","Manual roller feed"],["Housing","Matte ABS / stainless steel"],["Compatibility","Standard steel wire paperclips"],["Power","None required"]]},
pdb:{code:"MI / PDB–02",category:"Personal equipment",title:"Portable Doorbell",image:"doorbell.webp",description:"A temporary doorbell for doors not otherwise equipped. The reusable adhesive contact pad couples the unit directly to the doorframe. FrameField acoustic coupling uses a tuned contact transducer to excite the frame, designed to radiate the chime into the space beyond the closed door.",steps:["Press the rear adhesive pad against a clean, flat section of the outer doorframe.","Press the central button once to initiate the frame-coupled chime.","Peel the unit away after use. No permanent installation is required."],specs:[["Control","Single tactile push button"],["Mounting","Reusable dry-adhesive contact pad"],["Output","Two-tone chime / frame excitation"],["Acoustic system","FrameField coupling"],["Housing","Matte ABS / woven wrist strap"],["Power","Replaceable battery"]]},
pcr:{code:"MI / PCR–03",category:"Domestic food processing",title:"Popcorn Reverter",image:"popcorn.webp",description:"A dedicated post-screening recovery appliance for occasions when viewing has concluded before the popcorn supply. KernelMemory optical mapping estimates the original kernel profile; segmented reverse expansion compacts the expanded starch. A metered moisture recovery circuit and HullForm sealing collar complete the proposed reformation process.",steps:["Place remaining plain popcorn into the upper hopper and close the lid.","Press the cycle button. KernelMemory maps the expanded flake and the chamber executes the reverse expansion sequence.","Retrieve the nominal reconstructed kernels from the collection drawer when the indicator returns to green."],specs:[["Processing","KernelMemory optical mapping"],["Mechanism","Segmented reverse expansion"],["Moisture system","Precision micro-dosing"],["Hull recovery","HullForm sealing collar"],["Housing","Matte ABS / translucent hopper"],["Nominal dimensions","230 × 280 × 275 mm"],["Input","Plain popcorn (concept)"]]}
};
const dialog=document.querySelector("#product-dialog"),bell=document.querySelector("#bell"),status=document.querySelector("#bell-status");let previous;
function openProduct(key){const p=products[key];previous=document.activeElement;document.querySelector("#dialog-code").textContent=p.code;document.querySelector("#dialog-category").textContent=p.category;document.querySelector("#dialog-title").textContent=p.title;document.querySelector("#dialog-description").textContent=p.description;let image=document.querySelector("#dialog-image");image.src=p.image;image.alt=p.title;document.querySelector("#dialog-steps").replaceChildren(...p.steps.map(s=>Object.assign(document.createElement("li"),{textContent:s})));document.querySelector("#dialog-specs").replaceChildren(...p.specs.flatMap(([label,value])=>[Object.assign(document.createElement("dt"),{textContent:label}),Object.assign(document.createElement("dd"),{textContent:value})]));document.querySelector("#apr-links").hidden=key!=="apr";bell.hidden=key!=="pdb";document.querySelector("#framefield-link").hidden=key!=="pdb";document.querySelector("#kernel-lab").hidden=key!=="pcr";if(key!=="pcr")resetLab();status.textContent="";dialog.showModal();document.querySelector("#close").focus();}
document.querySelectorAll("[data-product]").forEach(b=>b.addEventListener("click",()=>openProduct(b.dataset.product)));document.querySelector("#close").addEventListener("click",()=>dialog.close());dialog.addEventListener("click",e=>{if(e.target===dialog){let r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});dialog.addEventListener("close",()=>previous?.focus());
let context;bell.addEventListener("click",async()=>{try{context??=new (window.AudioContext||window.webkitAudioContext)();await context.resume();const start=context.currentTime;[659.25,523.25].forEach((frequency,i)=>{const oscillator=context.createOscillator(),gain=context.createGain(),t=start+i*.38;oscillator.type="sine";oscillator.frequency.value=frequency;gain.gain.setValueAtTime(.001,t);gain.gain.exponentialRampToValueAtTime(.25,t+.02);gain.gain.exponentialRampToValueAtTime(.001,t+.6);oscillator.connect(gain);gain.connect(context.destination);oscillator.start(t);oscillator.stop(t+.62);});status.textContent="Chime demonstration.";}catch{status.textContent="Audio playback is unavailable in this browser.";}})

// Full-file fallback for embedded browsers or hosts without media range support.
document.querySelectorAll(".media").forEach(media=>{
 const video=media.querySelector("video"),button=media.querySelector(".load-video"),status=media.querySelector(".video-status");let objectUrl;
 button.addEventListener("click",async()=>{
  button.disabled=true;status.textContent="Loading the complete film…";
  try{
   const ext=video.canPlayType('video/mp4; codecs="avc1.42E01E, mp4a.40.2"')?"mp4":"webm";
   const response=await fetch(video.dataset.video+"."+ext,{credentials:"same-origin"});
   if(!response.ok)throw Error("Video download failed");
   const bytes=await response.arrayBuffer();
   if(bytes.byteLength<10000)throw Error("Incomplete video");
   if(objectUrl)URL.revokeObjectURL(objectUrl);
   objectUrl=URL.createObjectURL(new Blob([bytes],{type:"video/"+ext}));
   video.src=objectUrl;video.load();
   try{await video.play();status.textContent="";}catch{status.textContent="Film loaded. Press play in the video player.";}
  }catch{status.textContent="Unable to load the film here. Use Download MP4 to watch it directly.";}
  finally{button.disabled=false;}
 });
 video.addEventListener("error",()=>{status.textContent="Playback unavailable. Select Load full video or Download MP4.";});
});

// Avoid overlapping narration when switching between demonstrations.
document.querySelectorAll(".film video").forEach(video=>video.addEventListener("play",()=>document.querySelectorAll(".film video").forEach(other=>{if(other!==video)other.pause();})));

const lab=document.querySelector("#kernel-lab"),startLab=document.querySelector("#lab-start"),labProgress=document.querySelector("#lab-progress"),labState=document.querySelector("#lab-state"),labOut=document.querySelector("#lab-out"),labFlake=document.querySelector("#lab-flake"),labKernel=document.querySelector("#lab-kernel"),labScan=document.querySelector("#lab-scan");
let labTimer;
function resetLab(){
 clearInterval(labTimer);labTimer=undefined;labProgress.value=0;labState.textContent="Ready for recovery";labOut.textContent="00";labFlake.setAttribute("opacity","1");labFlake.removeAttribute("transform");document.querySelector("#lab-jaw-left").removeAttribute("transform");document.querySelector("#lab-jaw-right").removeAttribute("transform");labKernel.setAttribute("opacity","0");labScan.setAttribute("opacity","0");startLab.disabled=false;startLab.innerHTML="Run simulated recovery <span aria-hidden='true'>→</span>";lab.querySelectorAll("li").forEach(li=>li.classList.remove("active","complete"));
}
startLab.addEventListener("click",()=>{
 resetLab();startLab.disabled=true;const began=performance.now(),steps=["Optical mapping","Reverse expansion","Moisture & hull restoration","Kernel collection"];
 labTimer=setInterval(()=>{
  const p=Math.min(1,(performance.now()-began)/7000),i=Math.min(3,Math.floor(p*4));labProgress.value=p*100;
  if(labState.textContent!==steps[i])labState.textContent=steps[i];lab.querySelectorAll("li").forEach((li,n)=>{li.classList.toggle("active",n===i);li.classList.toggle("complete",n<i);});
  labScan.setAttribute("opacity",i===0?"1":"0");labScan.setAttribute("transform","translate(0 "+(p*4%1*36)+")");
  const shrink=Math.min(1,Math.max(0,(p-.25)/.25));labFlake.setAttribute("transform","translate(80 55) scale("+(1-shrink*.55)+") translate(-80 -55)");labFlake.setAttribute("opacity",String(1-shrink));labKernel.setAttribute("opacity",String(shrink));const jaw=14*shrink*(1-Math.min(1,Math.max(0,(p-.75)/.12)));document.querySelector("#lab-jaw-left").setAttribute("transform","translate("+jaw+" 0)");document.querySelector("#lab-jaw-right").setAttribute("transform","translate("+(-jaw)+" 0)");
  labOut.textContent=String(Math.max(0,Math.min(12,Math.floor((p-.75)*48)))).padStart(2,"0");
  if(p===1){clearInterval(labTimer);labTimer=undefined;labState.textContent="Nominal recovery complete";labOut.textContent="12";startLab.disabled=false;startLab.innerHTML="Run another cycle <span aria-hidden='true'>↻</span>";lab.querySelectorAll("li").forEach(li=>{li.classList.remove("active");li.classList.add("complete")});}
 },100);
});
dialog.addEventListener("close",resetLab);

document.querySelector('#apr-links a').addEventListener('click',()=>dialog.close());
