/* UI-148 presentation only: the published image and marker state remain authoritative. */
(() => {
 "use strict";
 document.addEventListener("DOMContentLoaded", () => {
  const map = document.getElementById("resortMapImage");
  const viewport = document.querySelector(".map-editor-viewport");
  const search = document.getElementById("mapMarkerSearch");
  const list = document.getElementById("markerList");
  const status = document.getElementById("mapMarkerSearchStatus");
  if (!map || !viewport || !search || !list || !status) return;
  function fitImage() {
   if (map.naturalWidth > 0 && map.naturalHeight > 0) {
    viewport.style.setProperty("--map-ratio", String(map.naturalWidth / map.naturalHeight));
   }
  }
  map.addEventListener("load", fitImage);
  fitImage();
  function filterMarkers() {
   const query = search.value.trim().toLowerCase();
   const items = Array.from(list.querySelectorAll(".marker-list-item[onclick]"));
   let visible = 0;
   for (const item of items) {
    item.hidden = !item.textContent.toLowerCase().includes(query);
    if (!item.hidden) visible++;
   }
   status.textContent = items.length ? (visible === items.length ? String(visible) + " markers" : visible + " of " + items.length + " markers") : "";
   if (query && items.length && !visible) status.textContent = "No matching markers";
  }
  search.addEventListener("input", filterMarkers);
  // Existing marker rendering replaces list children; keep the active search without touching the map layer.
  new MutationObserver(filterMarkers).observe(list, {childList:true});
  filterMarkers();
 });
})();
