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
 // Local selection limit; the upload limit remains 3 MiB.
 const maxSourceBytes=25*1024*1024;
 function validDimensions(w,h){return w>=100&&h>=100&&w<=6000&&h<=6000&&w*h<=18000000;}
 async function sourceMime(file){
  const bytes=new Uint8Array(await file.arrayBuffer());
  const ascii=(p,n)=>String.fromCharCode(...bytes.subarray(p,p+n));
  const view=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength);
  if(bytes[0]===255&&bytes[1]===216&&bytes[2]===255)return "image/jpeg";
  if(bytes[0]===137&&ascii(1,3)==="PNG"&&bytes[4]===13&&bytes[5]===10&&bytes[6]===26&&bytes[7]===10){
   for(let p=8;p+12<=bytes.length;){
    const size=view.getUint32(p),type=ascii(p+4,4);
    if(p+12+size>bytes.length)throw new Error("The PNG file is incomplete.");
    if(type==="acTL")throw new Error("Animated maps are not supported. Choose a static image.");
    if(type==="IEND")break;
    p+=12+size;
   }
   return "image/png";
  }
  if(ascii(0,4)==="RIFF"&&ascii(8,4)==="WEBP"){
   for(let p=12;p+8<=bytes.length;){
    const size=view.getUint32(p+4,true),type=ascii(p,4);
    if(p+8+size>bytes.length)throw new Error("The WebP file is incomplete.");
    if(type==="ANIM"||type==="ANMF"||(type==="VP8X"&&size>0&&(bytes[p+8]&2)))throw new Error("Animated maps are not supported. Choose a static image.");
    p+=8+size+(size%2);
   }
   return "image/webp";
  }
  throw new Error("Choose a valid JPG, PNG or WebP image.");
 }
 function encode(canvas,quality){
  return new Promise((resolve,reject)=>{
   try{canvas.toBlob(blob=>blob?resolve(blob):reject(new Error("The browser could not compress this image.")),"image/webp",quality);}
   catch(error){reject(error);}
  });
 }
 async function compressMap(image,w,h,name){
  let scale=Math.min(1,6000/w,6000/h,Math.sqrt(18000000/(w*h)));
  const canvas=document.createElement("canvas");
  try{
   for(let attempt=0;attempt<6;attempt++){
    const width=Math.floor(w*scale),height=Math.floor(h*scale);
    if(!validDimensions(width,height))break;
    canvas.width=width;canvas.height=height;
    const ctx=canvas.getContext("2d");
    if(!ctx)throw new Error("Image compression is unavailable in this browser.");
    ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality="high";
    ctx.drawImage(image,0,0,width,height);
    for(const quality of [.94,.86,.76]){
     const blob=await encode(canvas,quality);
     if(blob.size>=100&&blob.size<=maxBytes&&["image/webp","image/png"].includes(blob.type)){
      const extension=blob.type==="image/png"?".png":".webp";
      return new File([blob],name.replace(/\.[^.]+$/,"")+extension,{type:blob.type});
     }
    }
    scale*=.82;
   }
   throw new Error("Could not fit this image within 3 MB without exceeding map limits. Choose a smaller image.");
  }finally{canvas.width=0;canvas.height=0;}
 }
 async function inspectFile(file){
  if(!file||file.size<100)throw new Error("Choose a valid JPG, PNG or WebP image.");
  if(file.size>maxSourceBytes)throw new Error("Original image exceeds the 25 MB selection limit.");
  await sourceMime(file);
  let url=URL.createObjectURL(file);
  try{
   const image=await preflight(url),w=image.naturalWidth,h=image.naturalHeight;
   if(w<100||h<100)throw new Error("Use an image at least 100 pixels on each side.");
   if(w>10000||h>10000||w*h>40000000)throw new Error("Choose an image up to 10,000 pixels per side and 40 megapixels before compression.");
   if(file.size<=maxBytes&&validDimensions(w,h))return {url,width:w,height:h,file,compressed:false,originalSize:file.size};
   const output=await compressMap(image,w,h,file.name);
   await sourceMime(output);
   URL.revokeObjectURL(url);url=URL.createObjectURL(output);
   const decoded=await preflight(url);
   if(!validDimensions(decoded.naturalWidth,decoded.naturalHeight))throw new Error("Compressed image dimensions are invalid.");
   return {url,width:decoded.naturalWidth,height:decoded.naturalHeight,file:output,compressed:true,originalSize:file.size};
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
