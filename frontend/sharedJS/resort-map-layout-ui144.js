/* UI-144: shared image loader. No persistence in browser storage. */
(() => {
 "use strict";
 const defaultSrc="../images/resort-map-layout.jpg";
 const maxBytes=3*1024*1024;
 function preflight(src){
  return new Promise((resolve,reject)=>{
   const img=new Image();
   const timer=setTimeout(()=>reject(new Error("Map image loading timed out.")),15000);
   img.onload=()=>{clearTimeout(timer);resolve(img);};
   img.onerror=()=>{clearTimeout(timer);reject(new Error("Map image cannot be displayed."));};
   img.src=src;
  });
 }
 async function inspectFile(file){
  if(!file||file.size<100||file.size>maxBytes)throw new Error("Choose a JPG, PNG or WebP map up to 3 MB.");
  const url=URL.createObjectURL(file);
  try{
   const image=await preflight(url),w=image.naturalWidth,h=image.naturalHeight;
   if(w<100||h<100||w>6000||h>6000||w*h>18000000)throw new Error("Use an image from 100 to 6000 pixels per side, up to 18 megapixels.");
   return {url,width:w,height:h};
  }catch(error){URL.revokeObjectURL(url);throw error;}
 }
 async function load(image){
  if(!image)throw new Error("Map element unavailable.");
  const response=await fetch(API_BASE+"/map-markers/layout",{cache:"no-store",signal:AbortSignal.timeout(15000)});
  if(!response.ok)throw new Error("Could not load the current map layout.");
  const data=await response.json();
  if(typeof data.ready!=="boolean"||typeof data.custom!=="boolean"||typeof data.canRestore!=="boolean"||!Number.isSafeInteger(data.version)||data.version<0)throw new Error("Invalid map layout response.");
  const src=data.custom?API_BASE+"/map-markers/layout/image/"+data.version:defaultSrc;
  // Decode before replacing the visible image. A failed current image must not
  // silently put newer pins on the old bundled map.
  await preflight(src);
  image.src=src;
  return data;
 }
 window.ArvicMapLayout=Object.freeze({load,inspectFile,maxBytes,defaultSrc});
})();
