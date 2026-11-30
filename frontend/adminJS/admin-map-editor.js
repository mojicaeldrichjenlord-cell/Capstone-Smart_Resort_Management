// ============================================================
// ARVICSEASIDE ADMIN MAP EDITOR SCRIPT
// Purpose:
// - Check admin access
// - Load accommodations for marker linking
// - Load, add, move, edit, save, and delete map markers
// - Works from frontend/adminHTML/admin-map-editor.html
// ============================================================


let markers = [];
let accommodations = [];
let selectedMarkerId = null;
let isAddMode = false;
let draggedMarkerId = null;
let movingMarkerId = null;
let markerDataReady=false,markerSaving=false,mapImageVerified=false,mapImageChanging=false;
function syncMarkerEditor(){
  const locked=!markerDataReady||markerSaving||!mapImageVerified||mapImageChanging;
  const wrap=document.getElementById("mapEditorWrap");
  if(wrap){wrap.inert=locked;wrap.setAttribute("aria-busy",String(markerSaving||!markerDataReady||mapImageChanging));}
  const list=document.getElementById("markerList");if(list)list.inert=locked;
  if(locked){draggedMarkerId=null;setMarkerMoveMode(null);}
  for(const id of ["addMarkerBtn","saveLayoutBtn","loadDefaultBtn","clearMarkersBtn","updateMarkerBtn","deleteMarkerBtn","linkedAccommodation","markerName","markerType","markerColor","markerInfo"]){
   const el=document.getElementById(id);if(el)el.disabled=locked;
  }
  syncMarkerMoveButton();
  window.ArvicMapImageControlsRefresh?.();
}
function markerEditorLocked(){return !markerDataReady||markerSaving||!mapImageVerified||mapImageChanging;}


// The signed Admin token stays in tab-scoped sessionStorage.
function adminMapHeaders(includeJson = true) {
  const token = sessionStorage.getItem("adminToken");
  if (!token) throw new Error("Admin session expired. Please log in again.");
  return {
    ...(includeJson ? { "Content-Type": "application/json" } : {}),
    Authorization: "Bearer " + token,
  };
}

const DEFAULT_MARKERS = [
  { name: "Family Room-B", type: "room", color: "#0ea5e9", info: "Family room area.", x: 31, y: 7, room_id: null },
  { name: "Single Room (Pool Side)", type: "room", color: "#0ea5e9", info: "Room near the pool side.", x: 32, y: 21, room_id: null },
  { name: "Standard Room", type: "room", color: "#0ea5e9", info: "Standard room area.", x: 26, y: 35, room_id: null },
  { name: "Family Room-A", type: "room", color: "#0ea5e9", info: "Family room area.", x: 23, y: 43, room_id: null },
  { name: "Double Room", type: "room", color: "#0ea5e9", info: "Double room area.", x: 14, y: 55, room_id: null },
  { name: "Single Room", type: "room", color: "#0ea5e9", info: "Single room area.", x: 8, y: 78, room_id: null },
  { name: "Pool Pavilion", type: "pavilion", color: "#a855f7", info: "Pavilion near the swimming pool.", x: 62, y: 20, room_id: null },
  { name: "Beach Pavilion", type: "pavilion", color: "#a855f7", info: "Pavilion near the beach area.", x: 42, y: 69, room_id: null },
  { name: "Pool Shade", type: "shade", color: "#22c55e", info: "Shade near the pool.", x: 48, y: 28, room_id: null },
  { name: "Big Shade", type: "shade", color: "#22c55e", info: "Big shade area.", x: 58, y: 46, room_id: null },
  { name: "Small Shade", type: "shade", color: "#22c55e", info: "Small shade area.", x: 58, y: 58, room_id: null },
  { name: "Kubo", type: "kubo", color: "#ef4444", info: "Kubo / nipa hut area.", x: 83, y: 10, room_id: null },
  { name: "Small Nipa Hut", type: "kubo", color: "#ef4444", info: "Small nipa hut near beach side.", x: 72, y: 84, room_id: null },
];

// ============================================================
// SECTION 1: Page startup
// Checks admin access, connects events, and initializes editor.
// ============================================================

document.addEventListener("DOMContentLoaded", () => {
  if (!checkAdminAccess()) return;
  setupLogout();
  setupEvents();
  initMapEditor();
});

// ============================================================
// SECTION 2: Admin access checker
// Redirects unauthenticated or non-admin users.
// ============================================================

function checkAdminAccess() {
  let user = null;
  try {
    user = JSON.parse(localStorage.getItem("user") || "null");
  } catch (error) {
    console.error("Invalid stored account data:", error);
  }

  if (!user) {
    alert("Please login first.");
    window.location.href = "../authHTML/login.html";
    return false;
  }

  const role = String(user.role || "").trim().toLowerCase();
  if (role !== "admin") {
    const destinations = {
      customer: "../customerHTML/index.html",
      frontdesk: "../frontdeskHTML/frontdeskDashboard.html",
      staff: "../frontdeskHTML/frontdeskDashboard.html",
      manager: "../managerHTML/managerDashboard.html",
      housekeeping: "../housekeepingHTML/housekeepingDashboard.html",
    };
    alert("Access denied. Administrator account required.");
    window.location.href = destinations[role] || "../authHTML/login.html";
    return false;
  }

  return true;
}

// ============================================================
// SECTION 3: Logout
// Clears current user and returns to login page.
// ============================================================

function setupLogout() {
  const logoutBtn = document.getElementById("logoutBtn");

  if (!logoutBtn) return;

  logoutBtn.addEventListener("click", (e) => {
    e.preventDefault();

    localStorage.removeItem("user");
    sessionStorage.removeItem("adminToken");

    if (typeof showToast === "function") {
      showToast("Logged out successfully.", "success");
    }

    setTimeout(() => {
      window.location.href = "../authHTML/login.html";
    }, 700);
  });
}

// ============================================================
// SECTION 4: Setup events
// Connects map editor buttons and form controls.
// ============================================================

function setupEvents() {
  document.getElementById("addMarkerBtn").addEventListener("click", () => {
    if(markerEditorLocked())return;
    setMarkerMoveMode(null);
    isAddMode = true;
    alert("Click on the map where you want to add the marker.");
  });

  document
    .getElementById("saveLayoutBtn")
    .addEventListener("click", saveMarkersToDB);

  document.getElementById("loadDefaultBtn").addEventListener("click", async () => {
    if(markerEditorLocked())return;
    await window.ArvicConfirm.run({
      title: "Load default markers?",
      message: "This will replace the current unsaved markers on screen. Saved markers are not deleted by this action.",
      confirmLabel: "Load Defaults",
      action: () => {
        markers = DEFAULT_MARKERS.map((marker) => ({
          ...marker,
          id: createTempId(),
          isNew: true,
        }));
        selectedMarkerId = markers[0]?.id || null;
        renderMarkers();
        fillFormFromSelectedMarker();
      }
    });
  });

  document
    .getElementById("clearMarkersBtn")
    .addEventListener("click", async () => {
      if(markerEditorLocked())return;
      await window.ArvicConfirm.run({
        title: "Clear all map markers?",
        message: "This removes the current markers, including saved markers, from the resort map. This cannot be undone.",
        confirmLabel: "Clear Markers",
        danger: true,
        action: async () => {
          try {
            await deleteAllMarkers();
          } catch (error) {
            throw new Error((error.message || "Failed to clear map markers.") + " Some markers may already have been removed. Refresh the page before trying again.");
          }
          markers = [];
          selectedMarkerId = null;
          renderMarkers();
          clearForm();
          showToast("All markers cleared.", "success");
        }
      });
    });

  document
    .getElementById("updateMarkerBtn")
    .addEventListener("click", updateSelectedMarker);

  document
    .getElementById("deleteMarkerBtn")
    .addEventListener("click", deleteSelectedMarker);

  document.getElementById("markerType").addEventListener("change", updateColorByType);

  const moveButton = document.getElementById("moveMarkerBtn");
  moveButton.addEventListener("click", () => {
    if (markerEditorLocked() || !getSelectedMarker()) return;
    isAddMode = false;
    setMarkerMoveMode(movingMarkerId === null ? selectedMarkerId : null);
  });
  moveButton.addEventListener("keydown", (event) => {
    const offsets = {ArrowLeft: [-1,0], ArrowRight: [1,0], ArrowUp: [0,-1], ArrowDown: [0,1]};
    const offset = offsets[event.key];
    const marker = getSelectedMarker();
    if (!offset || !marker || markerEditorLocked()) return;
    event.preventDefault();
    setMarkerMoveMode(null);
    const step = event.shiftKey ? 1 : 0.1;
    moveMarkerTo(marker, {x:Number(marker.x)+offset[0]*step,y:Number(marker.y)+offset[1]*step});
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && movingMarkerId !== null) setMarkerMoveMode(null);
  });

  document
    .getElementById("linkedAccommodation")
    .addEventListener("change", handleLinkedAccommodationChange);

  const mapWrap = document.getElementById("mapEditorWrap");

  mapWrap.addEventListener("click", (e) => {
    if (markerEditorLocked()) return;
    if (movingMarkerId !== null) {
      const marker = markers.find(item => String(item.id) === String(movingMarkerId));
      setMarkerMoveMode(null);
      if (marker) moveMarkerTo(marker, getPercentPosition(e, mapWrap));
      return;
    }
    if (!isAddMode) return;

    const position = getPercentPosition(e, mapWrap);

    const newMarker = {
      id: createTempId(),
      isNew: true,
      name: "New Marker",
      type: "room",
      color: "#0ea5e9",
      info: "",
      x: position.x,
      y: position.y,
      room_id: null,
    };

    markers.push(newMarker);
    selectedMarkerId = newMarker.id;
    isAddMode = false;

    renderMarkers();
    fillFormFromSelectedMarker();
  });

  document.addEventListener("mousemove", handleDragMove);

  document.addEventListener("mouseup", () => {
    draggedMarkerId = null;
  });
}

// ============================================================
// SECTION 5: Initialize editor
// Loads accommodation list and saved markers.
// ============================================================

async function initMapEditor() {
  const status=document.getElementById("markerEditorLoading");
  status.hidden=false;status.setAttribute("aria-busy","true");
  syncMarkerEditor();
  try{
    const accommodationsReady=await loadAccommodations();
    const markersReady=await loadMarkersFromDB();
    markerDataReady=accommodationsReady&&markersReady;
    status.textContent=markerDataReady?"":"Unable to verify marker data. Refresh before editing.";
  }finally{
    status.removeAttribute("aria-busy");status.hidden=markerDataReady;syncMarkerEditor();
  }
}

// ============================================================
// SECTION 6: Load accommodations
// Used for linked accommodation dropdown.
// ============================================================

async function loadAccommodations() {
  try {
    const response = await fetch(`${API_BASE}/rooms`);
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to load accommodations.");
    }

    accommodations = Array.isArray(data) ? data : data.rooms || [];
    renderAccommodationDropdown();
    return true;
  } catch (error) {
    console.error("loadAccommodations error:", error);

    accommodations = [];
    renderAccommodationDropdown();

    alert("Failed to load accommodations for map linking.");
    return false;
  }
}

// ============================================================
// SECTION 7: Render accommodation dropdown
// Sorts accommodations alphabetically.
// ============================================================

function renderAccommodationDropdown() {
  const select = document.getElementById("linkedAccommodation");
  if (!select) return;

  const sorted = [...accommodations].sort((a, b) => {
    const aName = String(a.name || a.room_name || "").toLowerCase();
    const bName = String(b.name || b.room_name || "").toLowerCase();

    return aName.localeCompare(bName);
  });

  select.innerHTML = `
    <option value="">No linked accommodation</option>

    ${sorted
      .map((room) => {
        const name = room.name || room.room_name || `Accommodation #${room.id}`;
        const category = room.category_name || "Accommodation";

        return `
          <option value="${Number(room.id)}">
            ${escapeHtml(name)} (${escapeHtml(category)})
          </option>
        `;
      })
      .join("")}
  `;
}

// ============================================================
// SECTION 8: Load markers from database
// Gets saved resort map markers.
// ============================================================

async function loadMarkersFromDB() {
  try {
    const response = await fetch(`${API_BASE}/map-markers`);
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to load map markers.");
    }

    markers = Array.isArray(data) ? data : data.markers || [];
    selectedMarkerId = markers[0]?.id || null;

    renderMarkers();
    fillFormFromSelectedMarker();
    return true;
  } catch (error) {
    console.error("loadMarkersFromDB error:", error);
    alert("Failed to load map markers from database.");
    return false;
  }
}

// ============================================================
// SECTION 9: Save markers to database
// Creates new markers or updates existing markers.
// ============================================================

async function saveMarkersToDB() {
  if(markerEditorLocked())return;
  markerSaving=true;
  const button=document.getElementById("saveLayoutBtn"),original=button.textContent;
  button.textContent="Saving Layout...";button.setAttribute("aria-busy","true");
  syncMarkerEditor();
  try {
    for (const marker of markers) {
      const payload = buildMarkerPayload(marker);

      if (marker.isNew || String(marker.id).startsWith("temp_")) {
        const response = await fetch(`${API_BASE}/map-markers`, {
          method: "POST",
          headers: adminMapHeaders(),
          body: JSON.stringify(payload),
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to create marker.");
        }
      } else {
        const response = await fetch(`${API_BASE}/map-markers/${marker.id}`, {
          method: "PUT",
          headers: adminMapHeaders(),
          body: JSON.stringify(payload),
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to update marker.");
        }
      }
    }

    markerDataReady=await loadMarkersFromDB();
    if(!markerDataReady)throw new Error("Layout saved, but its current state could not be reloaded.");
    showToast("Map markers saved to database.","success");
  } catch (error) {
    console.error("saveMarkersToDB error:", error);
    // A sequential save may already have committed some markers. Never replay stale temp IDs.
    markerDataReady=await loadMarkersFromDB();
    showToast((error.message || "Failed to save markers.")+" Review the reloaded layout before trying again.","error");
  } finally {markerSaving=false;button.textContent=original;button.removeAttribute("aria-busy");syncMarkerEditor();}
}

// ============================================================
// SECTION 10: Build marker payload
// Converts marker object to backend payload.
// ============================================================

function buildMarkerPayload(marker) {
  return {
    name: marker.name || "Unnamed Marker",
    type: marker.type || "room",
    color: marker.color || "#14b8a6",
    info: marker.info || "",
    x: Number(marker.x || 0),
    y: Number(marker.y || 0),
    room_id: marker.room_id ? Number(marker.room_id) : null,
  };
}

// ============================================================
// SECTION 11: Delete all markers
// Removes saved markers from backend.
// ============================================================

async function deleteAllMarkers() {
  for (const marker of markers) {
    if (!marker.isNew && !String(marker.id).startsWith("temp_")) {
      const response = await fetch(`${API_BASE}/map-markers/${marker.id}`, {
        method: "DELETE",
        headers: adminMapHeaders(false),
      });
      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        throw new Error(data.message || "Failed to delete saved marker.");
      }
    }
  }
}

// ============================================================
// SECTION 12: Render markers and marker list
// Draws marker buttons over map and side list.
// ============================================================

function renderMarkers() {
  const layer = document.getElementById("mapMarkersLayer");
  const list = document.getElementById("markerList");

  if (!layer || !list) return;
  if (movingMarkerId !== null && (String(movingMarkerId) !== String(selectedMarkerId) || !getSelectedMarker())) setMarkerMoveMode(null);
  syncMarkerMoveButton();

  layer.innerHTML = markers
    .map((marker) => {
      const activeClass =
        String(marker.id) === String(selectedMarkerId) ? "active" : "";

      return `
        <button
          type="button"
          class="admin-map-marker ${activeClass}"
          style="left:${Number(marker.x)}%; top:${Number(marker.y)}%; background:${escapeHtml(
            marker.color || "#14b8a6"
          )};"
          onmousedown="startMarkerDrag(event, '${escapeForInline(marker.id)}')"
          onclick="selectMarker(event, '${escapeForInline(marker.id)}')"
          title="${escapeHtml(marker.name || "Map Marker")}"
        >
          <span class="marker-name-tag">
            ${escapeHtml(marker.name || "Map Marker")}
          </span>
        </button>
      `;
    })
    .join("");

  list.innerHTML = markers.length
    ? markers
        .map((marker) => {
          const activeClass =
            String(marker.id) === String(selectedMarkerId) ? "active" : "";

          const linkedRoom = getAccommodationById(marker.room_id);

          const linkedText = linkedRoom
            ? `${linkedRoom.name || linkedRoom.room_name} (${
                linkedRoom.category_name || "Accommodation"
              })`
            : "No linked accommodation";

          return `
            <div
              class="marker-list-item ${activeClass}"
              onclick="selectMarkerFromList('${escapeForInline(marker.id)}')"
            >
              <strong>${escapeHtml(marker.name || "Map Marker")}</strong>

              <span>
                ${escapeHtml(marker.type || "marker")}
              </span>

              <span class="linked-pill">${escapeHtml(linkedText)}</span>
            </div>
          `;
        })
        .join("")
    : `
      <div class="marker-list-item">
        <strong>No markers yet</strong>
        <span>Add a marker to start editing the map.</span>
      </div>
    `;
}

// ============================================================
// SECTION 13: Marker selection and dragging
// Selects, drags, and updates marker coordinates.
// ============================================================

function syncMarkerMoveButton() {
  const button = document.getElementById("moveMarkerBtn");
  if (button) button.disabled = markerEditorLocked() || !getSelectedMarker();
}

function setMarkerMoveMode(id) {
  movingMarkerId = id;
  const active = id !== null;
  const button = document.getElementById("moveMarkerBtn");
  const hint = document.getElementById("markerMoveHint");
  const map = document.getElementById("mapEditorWrap");
  if (button) {
    button.setAttribute("aria-pressed", String(active));
    button.textContent = active ? "Cancel Move" : "Move Marker";
  }
  if (hint) hint.textContent = active
    ? "Click or tap the new location on the map. Escape cancels."
    : "Drag a marker, or choose Move Marker and tap the map. Arrow keys work on this button.";
  if (map) map.classList.toggle("marker-move-mode", active);
}

function moveMarkerTo(marker, position) {
  if (markerEditorLocked()) return;
  marker.x = clamp(position.x, 0, 100);
  marker.y = clamp(position.y, 0, 100);
  renderMarkers();
}

function startMarkerDrag(event, id) {
  if (markerEditorLocked() || event.button !== 0 || movingMarkerId !== null) return;
  event.preventDefault();
  event.stopPropagation();

  draggedMarkerId = id;
  selectedMarkerId = id;

  renderMarkers();
  fillFormFromSelectedMarker();
}

function handleDragMove(e) {
  if (!draggedMarkerId || markerEditorLocked()) return;

  const mapWrap = document.getElementById("mapEditorWrap");

  const marker = markers.find(
    (item) => String(item.id) === String(draggedMarkerId)
  );

  if (!mapWrap || !marker) return;

  const position = getPercentPosition(e, mapWrap);

  moveMarkerTo(marker, position);
}

function selectMarker(event, id) {
  event.preventDefault();
  event.stopPropagation();
  if (markerEditorLocked()) return;
  if (movingMarkerId !== null) {
    const marker = markers.find(item => String(item.id) === String(movingMarkerId));
    setMarkerMoveMode(null);
    if (marker) moveMarkerTo(marker, getPercentPosition(event, document.getElementById("mapEditorWrap")));
    return;
  }

  selectedMarkerId = id;

  renderMarkers();
  fillFormFromSelectedMarker();
}

function selectMarkerFromList(id) {
  if (markerEditorLocked()) return;
  setMarkerMoveMode(null);
  selectedMarkerId = id;

  renderMarkers();
  fillFormFromSelectedMarker();
}

// ============================================================
// SECTION 14: Form fill and clear
// Syncs selected marker data with panel fields.
// ============================================================

function fillFormFromSelectedMarker() {
  const marker = getSelectedMarker();

  if (!marker) {
    clearForm();
    return;
  }

  document.getElementById("linkedAccommodation").value = marker.room_id || "";
  document.getElementById("markerName").value = marker.name || "";
  document.getElementById("markerType").value = marker.type || "room";
  document.getElementById("markerColor").value = marker.color || "#14b8a6";
  document.getElementById("markerInfo").value = marker.info || "";
}

function clearForm() {
  document.getElementById("linkedAccommodation").value = "";
  document.getElementById("markerName").value = "";
  document.getElementById("markerType").value = "room";
  document.getElementById("markerColor").value = "#14b8a6";
  document.getElementById("markerInfo").value = "";
}

// ============================================================
// SECTION 15: Update selected marker
// Applies form values to selected marker.
// ============================================================

function updateSelectedMarker() {
  const marker = getSelectedMarker();

  if (!marker) {
    alert("Select a marker first.");
    return;
  }

  marker.room_id = getSelectedLinkedAccommodationId();
  marker.name = document.getElementById("markerName").value.trim() || "Unnamed Marker";
  marker.type = document.getElementById("markerType").value;
  marker.color = document.getElementById("markerColor").value;
  marker.info = document.getElementById("markerInfo").value.trim();

  renderMarkers();
  fillFormFromSelectedMarker();
}

// ============================================================
// SECTION 16: Linked accommodation change
// Auto-fills marker name, info, type, and color from accommodation.
// ============================================================

function handleLinkedAccommodationChange() {
  const marker = getSelectedMarker();

  if (!marker) return;

  const linkedId = getSelectedLinkedAccommodationId();
  marker.room_id = linkedId;

  const linkedRoom = getAccommodationById(linkedId);

  if (linkedRoom) {
    marker.name = linkedRoom.name || linkedRoom.room_name || marker.name;
    marker.info = linkedRoom.description || linkedRoom.map_label || marker.info;
    marker.type = guessMarkerTypeFromAccommodation(linkedRoom);
    marker.color = getColorForType(marker.type);

    document.getElementById("markerName").value = marker.name;
    document.getElementById("markerInfo").value = marker.info || "";
    document.getElementById("markerType").value = marker.type;
    document.getElementById("markerColor").value = marker.color;
  }

  renderMarkers();
}

// ============================================================
// SECTION 17: Delete selected marker
// Deletes selected marker from DB if saved.
// ============================================================

async function deleteSelectedMarker() {
  if(markerEditorLocked())return;
  const marker = getSelectedMarker();

  if (!marker) {
    alert("Select a marker first.");
    return;
  }

  await window.ArvicConfirm.run({
    title: "Delete selected marker?",
    message: "This removes the selected marker from the resort map. This cannot be undone.",
    confirmLabel: "Delete Marker",
    danger: true,
    action: async () => {
    if (!marker.isNew && !String(marker.id).startsWith("temp_")) {
      const response = await fetch(`${API_BASE}/map-markers/${marker.id}`, {
        method: "DELETE",
        headers: adminMapHeaders(false),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to delete marker.");
      }
    }

    markers = markers.filter((item) => String(item.id) !== String(marker.id));
    selectedMarkerId = markers[0]?.id || null;

    renderMarkers();
    fillFormFromSelectedMarker();
    showToast("Marker deleted.", "success");
    }
  });
}

// ============================================================
// SECTION 18: Type and color updates
// Updates marker color from the selected type.
// ============================================================

function updateColorByType() {
  const type = document.getElementById("markerType").value;
  const colorInput = document.getElementById("markerColor");

  colorInput.value = getColorForType(type);
}

// ============================================================
// SECTION 19: Selection helpers
// Gets selected marker and linked accommodation.
// ============================================================

function getSelectedMarker() {
  return markers.find((marker) => String(marker.id) === String(selectedMarkerId));
}

function getSelectedLinkedAccommodationId() {
  const value = document.getElementById("linkedAccommodation").value;
  return value ? Number(value) : null;
}

function getAccommodationById(id) {
  if (!id) return null;

  return accommodations.find((room) => String(room.id) === String(id));
}

// ============================================================
// SECTION 20: Marker type helpers
// Guesses type and color based on accommodation text.
// ============================================================

function guessMarkerTypeFromAccommodation(room) {
  const text = `${room.name || ""} ${room.room_name || ""} ${
    room.category_name || ""
  }`.toLowerCase();

  if (text.includes("pavilion") || text.includes("function")) return "pavilion";
  if (text.includes("room") || text.includes("villa")) return "room";
  if (text.includes("kubo") || text.includes("nipa") || text.includes("hut")) {
    return "kubo";
  }
  if (text.includes("shade") || text.includes("cottage")) return "shade";

  return "room";
}

function getColorForType(type) {
  const colors = {
    room: "#0ea5e9",
    shade: "#22c55e",
    pavilion: "#a855f7",
    kubo: "#ef4444",
    service: "#64748b",
  };

  return colors[type] || "#14b8a6";
}

// ============================================================
// SECTION 21: Map position helpers
// Converts mouse position into percentage x/y.
// ============================================================

function getPercentPosition(event, container) {
  const rect = container.getBoundingClientRect();

  return {
    x: ((event.clientX - rect.left) / rect.width) * 100,
    y: ((event.clientY - rect.top) / rect.height) * 100,
  };
}

function createTempId() {
  return `temp_${Date.now()}_${Math.floor(Math.random() * 99999)}`;
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

// ============================================================
// SECTION 22: Escape helpers
// Prevents unsafe text from breaking HTML / inline events.
// ============================================================

function escapeForInline(value) {
  return String(value || "")
    .replace(/\\/g, "\\\\")
    .replace(/'/g, "\\'")
    .replace(/"/g, "&quot;")
    .replace(/\n/g, " ");
}

function escapeHtml(value) {
  return String(value || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}