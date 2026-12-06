/* Admin-only map image workflow; markers are managed by the existing editor. */
(() => {
 "use strict";
 document.addEventListener("DOMContentLoaded",()=>{
  if(!window.ArvicAccountSession?.tabInfo()?.identity?.startsWith("admin:"))return;
  const $=id=>document.getElementById(id);
  const input=$("mapImageFile"),preview=$("mapImagePreview"),details=$("mapPreviewDetails"),
    publish=$("publishMapImageBtn"),discard=$("discardMapImageBtn"),restore=$("restoreMapImageBtn"),status=$("mapLayoutStatus");
  const map=$("resortMapImage"),layer=$("mapMarkersLayer");
  const editor=$("mapEditorWrap");
  let state=null,selected=null,busy=false,sequence=0;
  function lockMarkers(lock){
   mapImageVerified=!lock;
   layer.hidden=lock;
   syncMarkerEditor();
  }
  function controls(){
   input.disabled=busy||markerSaving||!state?.ready;
   publish.disabled=busy||markerSaving||!state?.ready||!selected;
   discard.disabled=busy||markerSaving||!selected;
   restore.disabled=busy||markerSaving||!state?.ready||!state.canRestore;
  }
  window.ArvicMapImageControlsRefresh=controls;
  function clear(){
   sequence++;
   if(selected)URL.revokeObjectURL(selected.url);
   selected=null;preview.hidden=true;preview.removeAttribute("src");
   input.value="";details.textContent="";controls();
  }
  async function reload(){
   state=null;lockMarkers(true);controls();status.setAttribute("aria-busy","true");
   try{
    state=await window.ArvicMapLayout.load(map);
    status.textContent=state.ready?(state.custom?"Published custom map":"Original resort map")+" — version "+state.version+".":"Original map. Uploads are unavailable until the map storage migration is applied.";
    lockMarkers(false);
   }catch(e){status.textContent=e.message+" Refresh the page before editing markers.";state=null;}
   finally{status.removeAttribute("aria-busy");controls();}
  }
  input.addEventListener("change",async()=>{
   const file=input.files[0];
   // The native picker can be cancelled or cleared. Keep the validated draft.
   if(!file||busy||markerSaving||!state?.ready)return;
   input.value=""; // Allow the same file to be selected again.
   const generation=++sequence;
   busy=true;controls();details.setAttribute("aria-busy","true");details.textContent="Checking and optimizing image...";
   try{
    const info=await window.ArvicMapLayout.inspectFile(file);
    if(generation!==sequence){URL.revokeObjectURL(info.url);return;}
    const previous=selected;
    selected={...info,file:info.file,originalName:file.name};preview.src=info.url;preview.hidden=false;
    if(previous)URL.revokeObjectURL(previous.url);
    const sizeLabel=n=>(n/(1024*1024)).toFixed(2)+" MB";
    details.textContent=file.name+" · "+info.width+" × "+info.height+" pixels · "+(info.compressed?sizeLabel(info.originalSize)+" → "+sizeLabel(info.file.size)+" ("+info.file.type.split("/")[1].toUpperCase()+", optimized)":sizeLabel(info.file.size))+" — preview only. Not published.";
   }catch(e){
    if(generation!==sequence)return;
    details.textContent="Could not select "+file.name+": "+e.message+(selected?" Previous preview retained: "+selected.originalName+". Publish Map still publishes that image.":" No image selected.");
   }
   finally{if(generation===sequence){busy=false;details.removeAttribute("aria-busy");controls();}}
  });
  discard.addEventListener("click",()=>{if(!busy&&!markerSaving)clear();});
  async function change(rollback){
   if(busy||markerSaving||!state?.ready||rollback&&!state.canRestore||!rollback&&!selected)return;
   const version=state.version,file=selected?.file;
   busy=true;mapImageChanging=true;controls();syncMarkerEditor();
   try{
    await window.ArvicConfirm.run({
     title:rollback?"Restore previous resort map?":"Publish new resort map?",
     message:"This changes the image customers see when opening or refreshing the resort map. Existing marker positions and accommodation links are preserved. Inspect them afterward; a different layout may require repositioning. "+(rollback?"The previous image is consumed by this restore.":"The current image becomes the one available restore point."),
     confirmLabel:rollback?"Restore Map":"Publish Map",
     action:async()=>{
      const options={method:"POST",headers:{...adminMapHeaders(false),"X-Map-Version":String(version)},signal:AbortSignal.timeout(30000)};
      if(!rollback){const body=new FormData();body.append("image",file);options.body=body;}
      try{
       const response=await fetch(API_BASE+"/map-markers/layout"+(rollback?"/restore":""),options);
       const data=await response.json();
       if(!response.ok)throw new Error(data.message||"Map update failed.");
       clear();await reload();
       if(!state)throw new Error("Update was accepted, but the new image could not be displayed. Refresh to verify.");
       status.textContent+=" Review and reposition markers if needed, then Save Layout.";
      }catch(e){
       // Never retry an ambiguous write. Refresh metadata before another action.
       clear();await reload();throw e;
      }
     }
    });
   }finally{busy=false;mapImageChanging=false;controls();syncMarkerEditor();}
  }
  publish.addEventListener("click",()=>change(false));
  restore.addEventListener("click",()=>change(true));
  window.addEventListener("pagehide",()=>{if(selected)URL.revokeObjectURL(selected.url);});
  reload();
 });
})();
