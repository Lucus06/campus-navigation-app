/* =====================================================
   Campus Navigation System — script.js
   ===================================================== */

// ─── DEFAULT DATA ───────────────────────────────────


const DEFAULT_DATA = {
  buildings: {
    "CSE Department": {
      category: "department", icon: "💻", color: "#3b82f6",
      description: "Computer Science & Engineering",
      image: "",
      rooms: [
        { id: "cse-r1", name: "A-101", type: "Lab",        floor: 1, capacity: 40, image: "" },
        { id: "cse-r2", name: "A-102", type: "Lab",        floor: 1, capacity: 40, image: "" },
        { id: "cse-r3", name: "A-203", type: "Staff Room", floor: 2, capacity: 10, image: "" },
        { id: "cse-r4", name: "A-105", type: "Classroom",  floor: 1, capacity: 60, image: "" }
      ],
      teachers: [
        { id: "cse-t1", name: "Dr. Priya Menon",  subject: "Data Structures & Algorithms", room: "A-203", phone: "ext-201", email: "priya.menon@college.edu", image: "" },
        { id: "cse-t2", name: "Prof. Arun Kumar",  subject: "Computer Networks",           room: "A-203", phone: "ext-202", email: "arun.kumar@college.edu",  image: "" },
        { id: "cse-t3", name: "Dr. Sneha Pillai",  subject: "Database Systems",            room: "A-203", phone: "ext-203", email: "sneha.pillai@college.edu", image: "" }
      ]
    },
    "CE Department": {
      category: "department", icon: "👷‍♂️", color: "#f59e0b",
      description: " Civil Engineering",
      image: "images/CE.jpeg",
      rooms: [
        { id: "ce-r1", name: "B-101", type: "Lab",        floor: 1, capacity: 35, image: "" },
        { id: "ce-r2", name: "B-202", type: "Staff Room", floor: 2, capacity: 8,  image: "" },
        { id: "ce-r3", name: "B-103", type: "Classroom",  floor: 1, capacity: 55, image: "" }
      ],
      teachers: [
        { id: "ce-t1", name: "Prof. Rajesh Nair",    subject: "VLSI Design",        room: "B-202", phone: "ext-211", email: "rajesh.nair@college.edu",   image: "" },
        { id: "ce-t2", name: "Dr. Anitha Krishnan",  subject: "Signal Processing",  room: "B-202", phone: "ext-212", email: "anitha.kr@college.edu",     image: "" }
      ]
    },
    "CH Department": {
      category: "department", icon: "⚡", color: "#f59e0b",
      description: "Chemical Engineering",
      image: "images/CH-Block.jpeg",
      rooms: [
        { id: "ch-r1", name: "B-101", type: "Lab",        floor: 1, capacity: 35, image: "" },
        { id: "ch-r2", name: "B-202", type: "Staff Room", floor: 2, capacity: 8,  image: "" },
        { id: "ch-r3", name: "B-103", type: "Classroom",  floor: 1, capacity: 55, image: "" }
      ],
      teachers: [
        { id: "ch-t1", name: "Prof. Rajesh Nair",    subject: "VLSI Design",        room: "B-202", phone: "ext-211", email: "rajesh.nair@college.edu",   image: "" },
        { id: "ch-t2", name: "Dr. Anitha Krishnan",  subject: "Signal Processing",  room: "B-202", phone: "ext-212", email: "anitha.kr@college.edu",     image: "" }
      ]
    },
    "IT Department": {
      category: "department", icon: "⚙️", color: "#8b5cf6",
      description: "Information Technology",
      image: "images/IT-DEPAT.jpg",
      rooms: [
        { id: "it-r1", name: "IT-101", type: "Lab",       floor: 1, capacity: 25, image: "" },
        { id: "it-r2", name: "IT-102", type: "Classroom", floor: 1, capacity: 45, image: "" }
      ],
      teachers: [
        { id: "it-t1", name: "Prof. Divya George", subject: "Food Chemistry", room: "F-102", phone: "ext-231", email: "divya.george@college.edu", image: "" }
      ]
    },
    "ME Department": {
      category: "department", icon: "🔧", color: "#ef4444",
      description: "Mechanical Engineering",
      image: "images/MECH.jpeg",
      rooms: [
        { id: "me-r1", name: "M-101", type: "Workshop",  floor: 1, capacity: 30, image: "" },
        { id: "me-r2", name: "M-202", type: "Staff Room", floor: 2, capacity: 8, image: "" }
      ],
      teachers: [
        { id: "me-t1", name: "Dr. Suresh Babu", subject: "Thermodynamics", room: "M-202", phone: "ext-241", email: "suresh.babu@college.edu", image: "" }
      ]
    }, 
    "FT Department": {
      category: "department", icon: "🔧", color: "#ef4444",
      description: "Mechanical Engineering",
      image: "images/FT-BLock.jpeg",
      rooms: [
        { id: "ft-r1", name: "CC-101", type: "Workshop",  floor: 1, capacity: 30, image: "" },
        { id: "ft-r2", name: "CC-202", type: "Staff Room", floor: 2, capacity: 8, image: "" }
      ],
      teachers: [
        { id: "ft-t1", name: "Dr. Suresh Babu", subject: "Thermodynamics", room: "CC-202", phone: "ext-241", email: "suresh.babu@college.edu", image: "" }
      ]
    }, 
    "RB Block": {
      category: "block", icon: "🏢", color: "#64748b",
      description: "Administrative Block",
      image: "images/RB-Block.jpeg",
      rooms: [
        { id: "rb-r1", name: "RB-101", type: "Office", floor: 1, capacity: 10, image: "" },
        { id: "rb-r2", name: "RB-102", type: "Office", floor: 1, capacity: 10, image: "" },
        { id: "rb-r3", name: "RB-201", type: "Hall",   floor: 2, capacity: 80, image: "" }
      ],
      teachers: []
    },
    "RS Block": {
      category: "block", icon: "🏗️", color: "#78716c",
      description: "Research & Seminar Block",
      image: "images/RS-Block.jpeg",
      rooms: [
        { id: "rs-r1", name: "RS-201", type: "Seminar Hall", floor: 2, capacity: 100, image: "" },
        { id: "rs-r2", name: "RS-202", type: "Lab",          floor: 2, capacity: 30,  image: "" }
      ],
      teachers: []
    },
    "CC": {
      category: "block", icon: "🖱️", color: "#0ea5e9",
      description: "Central Computing Center",
      image: "images/CC-BLock.jpeg",
      rooms: [
        { id: "cc-r1", name: "CC-1 Computer Lab", type: "Lab",      floor: 1, capacity: 60, image: "" },
        { id: "cc-r2", name: "CC-2 Server Room",  type: "Office",   floor: 1, capacity: 5,  image: "" }
      ],
      teachers: []
    },
    "Library": {
      category: "facility", icon: "📚", color: "#d97706",
      description: "Central Library & Knowledge Hub",
      image: "images/Central-Library.jpeg",
      rooms: [
        { id: "lib-r1", name: "Reading Hall",     type: "Hall",  floor: 1, capacity: 150, image: "" },
        { id: "lib-r2", name: "Digital Section",  type: "Lab",   floor: 1, capacity: 40,  image: "" },
        { id: "lib-r3", name: "Reference Section",type: "Other", floor: 2, capacity: 50,  image: "" }
      ],
      teachers: []
    },
    "Food Court": {
      category: "facility", icon: "🍽️", color: "#84cc16",
      description: "Campus Dining & Refreshments",
      image: "images/Food-Court.jpeg",
      rooms: [
        { id: "fc-r1", name: "Main Dining Hall", type: "Hall",  floor: 1, capacity: 200, image: "" },
        { id: "fc-r2", name: "Cafe Corner",      type: "Other", floor: 1, capacity: 40,  image: "" }
      ],
      teachers: []
    }
  }
};

// ─── STATE ──────────────────────────────────────────
let appData = {};
let currentView = "home";
let currentDetailKey = null;
let currentDetailTab = "rooms";
let currentFilter = "all";
let pendingDeleteFn = null;

// ─── INIT ────────────────────────────────────────────
function init() {
  loadData();
  isAdminLoggedIn = sessionStorage.getItem("campusAdminLoggedIn") === "true";
  renderHome();
  updateHeroStats();
}
// ─── LOCALSTORAGE ────────────────────────────────────
function loadData() {
  try {
    const saved = localStorage.getItem("campusNavData");
    appData = saved ? JSON.parse(saved) : JSON.parse(JSON.stringify(DEFAULT_DATA));
  } catch {
    appData = JSON.parse(JSON.stringify(DEFAULT_DATA));
  }
}

function saveData() {
  localStorage.setItem("campusNavData", JSON.stringify(appData));
}

function resetData() {
  if (!confirm("Reset all data to defaults? This cannot be undone.")) return;
  localStorage.removeItem("campusNavData");
  appData = JSON.parse(JSON.stringify(DEFAULT_DATA));
  renderHome();
  renderAdmin();
  updateHeroStats();
  showToast("Data reset to defaults", "info");
}

// ─── NAVIGATION ──────────────────────────────────────
function navigate(view, el) {
  if (el) {
    document.querySelectorAll(".nav-item").forEach(n => n.classList.remove("active"));
    el.classList.add("active");
  }

  currentView = view;

  document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
  document.getElementById("view-" + view).classList.add("active");

  if (view === "home") renderHome();

  if (view === "search") {
    renderSearch();
    setTimeout(() => {
      const input = document.getElementById("searchInput");
      if (input) input.focus();
    }, 100);
  }

  if (view === "admin") {
  renderAdmin();
}

  if (window.innerWidth < 768) {
    document.getElementById("sidebar").classList.remove("open");
  }
}

function toggleSidebar() {
  document.getElementById("sidebar").classList.toggle("open");
}

// ─── HOME ────────────────────────────────────────────
function renderHome() {
  const grid = document.getElementById("cardsGrid");
  if (!grid) return;
  grid.innerHTML = "";

  const buildings = appData.buildings;

  for (const key in buildings) {
    const b = buildings[key];
    if (currentFilter !== "all" && b.category !== currentFilter) continue;

    const card = document.createElement("div");
    card.className = "building-card";
    card.style.setProperty("--card-color", b.color || "#3b82f6");
    card.setAttribute("data-category", b.category);

    const roomCount    = (b.rooms    || []).length;
    const teacherCount = (b.teachers || []).length;

    card.innerHTML = `

      <div class="card-image" style="background-image: url('${b.image || ""}')"></div>
      <div class="card-name">${key}</div>
      <div class="card-desc">${b.description || ""}</div>
      <div class="card-meta">
        <span class="card-badge">${roomCount} Room${roomCount !== 1 ? "s" : ""}</span>
        ${teacherCount > 0 ? `<span class="card-badge teachers">👤 ${teacherCount} Staff</span>` : ""}
      </div>
    `;

    card.onclick = () => showDetail(key);
    card.style.animationDelay = `${Object.keys(buildings).indexOf(key) * 30}ms`;

    grid.appendChild(card);
  }

  if (grid.innerHTML === "") {
    grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1"><span class="empty-icon">🔍</span>No buildings found in this category.</div>`;
  }
}

function filterCards(cat, el) {
  currentFilter = cat;
  document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
  el.classList.add("active");
  renderHome();
}

function updateHeroStats() {
  const container = document.getElementById("heroStats");
  if (!container) return;

  const b = appData.buildings;
  const totalRooms    = Object.values(b).reduce((a, v) => a + (v.rooms    || []).length, 0);
  const totalTeachers = Object.values(b).reduce((a, v) => a + (v.teachers || []).length, 0);
  const totalBuildings = Object.keys(b).length;

  container.innerHTML = `
    <div class="stat-pill"><span class="num">${totalBuildings}</span><span class="lbl">Buildings</span></div>
    <div class="stat-pill"><span class="num">${totalRooms}</span><span class="lbl">Rooms</span></div>
    <div class="stat-pill"><span class="num">${totalTeachers}</span><span class="lbl">Staff</span></div>
  `;
}

// ─── DETAIL VIEW ─────────────────────────────────────
function showDetail(key) {
  currentDetailKey = key;
  currentDetailTab = "rooms";

  const b = appData.buildings[key];
  if (!b) return;

  navigate("home");
  document.getElementById("view-home").classList.remove("active");
  document.getElementById("view-detail").classList.add("active");

  const bgAlpha = hex2rgba(b.color || "#3b82f6", 0.12);
  const rooms    = b.rooms    || [];
  const teachers = b.teachers || [];

  const roomsHTML    = renderRoomsHTML(key, rooms);
  const teachersHTML = renderTeachersHTML(key, teachers);

  document.getElementById("detailContent").innerHTML = `
    <button class="detail-back" onclick="backToHome()">← Back to Directory</button>

    <div class="detail-header">
      <div class="detail-icon-wrap" style="background:${bgAlpha}; font-size:28px">
        ${b.icon || "🏢"}
      </div>
      <div class="detail-meta">
        <h2>${key}</h2>
        <p>${b.description || ""}</p>
        <span class="category-chip" style="background:${bgAlpha}; color:${b.color || "#3b82f6"}">
          ${capitalize(b.category || "building")}
        </span>
      </div>
    </div>

    <div class="detail-tabs">
      <button class="detail-tab active" id="tab-rooms"    onclick="switchTab('rooms')">🚪 Rooms (${rooms.length})</button>
      <button class="detail-tab"        id="tab-teachers" onclick="switchTab('teachers')">👤 Staff (${teachers.length})</button>
    </div>

    <div class="detail-panel active" id="panel-rooms">
      <div class="section-heading">
        <h3>Rooms & Labs</h3>
        <button class="btn btn-primary btn-sm" onclick="openRoomModal('${escStr(key)}')">+ Add Room</button>
      </div>
      ${roomsHTML}
    </div>

    <div class="detail-panel" id="panel-teachers">
      <div class="section-heading">
        <h3>Staff & Faculty</h3>
        <button class="btn btn-primary btn-sm" onclick="openTeacherModal('${escStr(key)}')">+ Add Staff</button>
      </div>
      ${teachersHTML}
    </div>
  `;
}

function renderRoomsHTML(bldKey, rooms) {
  if (!rooms.length) return `<div class="empty-state"><span class="empty-icon">🚪</span>No rooms added yet.</div>`;

  return `<div class="rooms-grid">${rooms.map(r => `
    <div class="room-card">
      ${r.image ? `<img src="${r.image}" alt="${r.name}" onerror="this.style.display='none'">` : ""}
      <div class="room-name">📍 ${r.name}</div>
      <div class="room-info">Floor ${r.floor !== undefined ? r.floor : "–"}</div>
      ${r.capacity ? `<div class="room-info">👥 Capacity: ${r.capacity}</div>` : ""}
      <div class="room-type-badge">${r.type || "Room"}</div>
      <div class="action-row">
        <button class="btn btn-icon btn-sm" onclick="openRoomModal('${escStr(bldKey)}','${r.id}')">✏️</button>
        <button class="btn btn-icon btn-sm del" onclick="confirmDelete('room','${escStr(bldKey)}','${r.id}')">🗑️</button>
      </div>
    </div>
  `).join("")}</div>`;
}

function renderTeachersHTML(bldKey, teachers) {
  if (!teachers.length) return `<div class="empty-state"><span class="empty-icon">👤</span>No staff added yet.</div>`;

  return `<div class="teacher-list">${teachers.map(t => `
    <div class="teacher-card">
      <div class="teacher-avatar">
        ${t.image ? `<img src="${t.image}" alt="${t.name}" onerror="this.innerHTML='👤'">` : "👤"}
      </div>
      <div style="flex:1">
        <div class="teacher-name">${t.name}</div>
        <div class="teacher-subject">${t.subject || ""}</div>
        <div class="teacher-detail">📍 ${t.room || "–"}</div>
        ${t.phone ? `<div class="teacher-detail">📞 ${t.phone}</div>` : ""}
        ${t.email ? `<div class="teacher-detail">✉️ ${t.email}</div>` : ""}
        <div class="action-row">
          <button class="btn btn-icon btn-sm" onclick="openTeacherModal('${escStr(bldKey)}','${t.id}')">✏️</button>
          <button class="btn btn-icon btn-sm del" onclick="confirmDelete('teacher','${escStr(bldKey)}','${t.id}')">🗑️</button>
        </div>
      </div>
    </div>
  `).join("")}</div>`;
}

function switchTab(tab) {
  currentDetailTab = tab;
  document.querySelectorAll(".detail-tab").forEach(t => t.classList.remove("active"));
  document.querySelectorAll(".detail-panel").forEach(p => p.classList.remove("active"));
  document.getElementById("tab-"   + tab).classList.add("active");
  document.getElementById("panel-" + tab).classList.add("active");
}

function backToHome() {
  document.getElementById("view-detail").classList.remove("active");
  document.getElementById("view-home").classList.add("active");
  currentDetailKey = null;
}

// ─── SEARCH ──────────────────────────────────────────
function renderSearch() {
  const input = document.getElementById("searchInput");
  if (input && input.value) performSearch(input.value);
}

function performSearch(q) {
  const results = document.getElementById("searchResults");
  if (!q || q.trim().length < 1) { results.innerHTML = ""; return; }

  const query  = q.toLowerCase().trim();
  const doRooms    = document.getElementById("filterRooms").checked;
  const doTeachers = document.getElementById("filterTeachers").checked;
  const doBuildings = document.getElementById("filterBuildings").checked;

  const hits = [];

  for (const bldKey in appData.buildings) {
    const b = appData.buildings[bldKey];

    // Building match
    if (doBuildings && bldKey.toLowerCase().includes(query)) {
      hits.push({ type: "building", icon: b.icon || "🏢", name: bldKey, sub: capitalize(b.category), loc: b.description || "", key: bldKey });
    }

    // Room match
    if (doRooms) {
      (b.rooms || []).forEach(r => {
        if (r.name.toLowerCase().includes(query) || (r.type || "").toLowerCase().includes(query)) {
          hits.push({ type: "room", icon: "🚪", name: r.name, sub: `${r.type || "Room"} · Floor ${r.floor !== undefined ? r.floor : "–"}`, loc: bldKey, key: bldKey, roomId: r.id });
        }
      });
    }

    // Teacher match
    if (doTeachers) {
      (b.teachers || []).forEach(t => {
        if (t.name.toLowerCase().includes(query) || (t.subject || "").toLowerCase().includes(query) || (t.email || "").toLowerCase().includes(query)) {
          hits.push({ type: "teacher", icon: "👤", name: t.name, sub: t.subject || "", loc: `${bldKey} · Room ${t.room || "–"}`, key: bldKey });
        }
      });
    }
  }

  if (!hits.length) {
    results.innerHTML = `<div class="no-results"><span class="nr-icon">🔍</span><h3>No results for "${q}"</h3><p>Try a different keyword or check your filters</p></div>`;
    return;
  }

  results.innerHTML = hits.slice(0, 30).map(h => `
    <div class="result-card" onclick="showDetail('${escStr(h.key)}')">
      <div class="result-icon">${h.icon}</div>
      <div class="result-main">
        <div class="result-name">${highlight(h.name, query)}</div>
        <div class="result-sub">${highlight(h.sub, query)}</div>
        <div class="result-loc">📍 ${h.loc}</div>
      </div>
      <span class="sd-tag tag-${h.type}">${h.type}</span>
    </div>
  `).join("");
}

function reSearch() {
  const q = document.getElementById("searchInput").value;
  performSearch(q);
}

// ─── GLOBAL TOPBAR SEARCH ─────────────────────────────
function globalSearchHandler(q) {
  const dropdown = document.getElementById("searchDropdown");

  if (!q || q.length < 2) { dropdown.classList.remove("open"); return; }

  const query = q.toLowerCase();
  const hits = [];

  for (const bldKey in appData.buildings) {
    const b = appData.buildings[bldKey];

    if (bldKey.toLowerCase().includes(query)) {
      hits.push({ type: "building", icon: b.icon || "🏢", name: bldKey, key: bldKey });
    }

    (b.rooms || []).forEach(r => {
      if (r.name.toLowerCase().includes(query)) {
        hits.push({ type: "room", icon: "🚪", name: `${r.name} – ${bldKey}`, key: bldKey });
      }
    });

    (b.teachers || []).forEach(t => {
      if (t.name.toLowerCase().includes(query) || (t.subject || "").toLowerCase().includes(query)) {
        hits.push({ type: "teacher", icon: "👤", name: `${t.name} – ${bldKey}`, key: bldKey });
      }
    });

    if (hits.length >= 8) break;
  }

  if (!hits.length) { dropdown.classList.remove("open"); return; }

  dropdown.innerHTML = hits.map(h => `
    <div class="sd-item" onclick="globalResultClick('${escStr(h.key)}')">
      <span>${h.icon}</span>
      <span style="flex:1;font-size:13.5px;font-weight:500">${h.name}</span>
      <span class="sd-tag tag-${h.type}">${h.type}</span>
    </div>
  `).join("");

  dropdown.classList.add("open");
}

function globalResultClick(key) {
  document.getElementById("searchDropdown").classList.remove("open");
  document.getElementById("globalSearch").value = "";
  showDetail(key);
}

// Close dropdown on outside click
document.addEventListener("click", e => {
  if (!e.target.closest(".topbar-search")) {
    document.getElementById("searchDropdown").classList.remove("open");
  }
});

// ─── ADMIN PANEL ─────────────────────────────────────
function renderAdmin() {
  const container = document.getElementById("adminContent");
  if (!container) return;

  const buildings = appData.buildings;

  if (!Object.keys(buildings).length) {
    container.innerHTML = `<div class="empty-state"><span class="empty-icon">🏢</span>No buildings yet. Add one above.</div>`;
    return;
  }

  container.innerHTML = `
    <div style="text-align:right; margin-bottom:12px">
      <button class="btn btn-ghost btn-sm" onclick="resetData()" style="color:#ef4444;border-color:#fca5a5">🔄 Reset to Defaults</button>
    </div>
    ${Object.keys(buildings).map(key => {
      const b = buildings[key];
      const bgAlpha = hex2rgba(b.color || "#3b82f6", 0.12);
      return `
      <div class="admin-building">
        <div class="admin-bld-header">
          <div class="admin-bld-icon" style="background:${bgAlpha}">${b.icon || "🏢"}</div>
          <div style="flex:1">
            <div class="admin-bld-name">${key}</div>
            <div class="admin-bld-cat">${capitalize(b.category || "building")} · ${(b.rooms||[]).length} rooms · ${(b.teachers||[]).length} staff</div>
          </div>
          <div class="admin-bld-actions">
            <button class="btn btn-icon btn-sm" onclick="openBuildingModal('${escStr(key)}')">✏️ Edit</button>
            <button class="btn btn-icon btn-sm del" onclick="confirmDelete('building','${escStr(key)}')">🗑️</button>
          </div>
        </div>
        <div class="admin-bld-body">
          <div class="admin-section-title">Rooms</div>
          ${(b.rooms || []).map(r => `
            <div class="admin-item">
              <span>🚪</span>
              <div style="flex:1">
                <div class="admin-item-name">${r.name}</div>
                <div class="admin-item-sub">${r.type || ""} · Floor ${r.floor !== undefined ? r.floor : "–"} · Capacity ${r.capacity || "–"}</div>
              </div>
              <div class="admin-item-actions">
                <button class="btn btn-icon btn-sm" onclick="openRoomModal('${escStr(key)}','${r.id}')">✏️</button>
                <button class="btn btn-icon btn-sm del" onclick="confirmDelete('room','${escStr(key)}','${r.id}')">🗑️</button>
              </div>
            </div>
          `).join("") || `<div style="font-size:13px;color:var(--text-3);padding:6px 0">No rooms</div>`}
          <button class="btn btn-ghost btn-sm" style="margin-top:8px" onclick="openRoomModal('${escStr(key)}')">+ Add Room</button>

          <div class="admin-section-title" style="margin-top:16px">Staff</div>
          ${(b.teachers || []).map(t => `
            <div class="admin-item">
              <span>👤</span>
              <div style="flex:1">
                <div class="admin-item-name">${t.name}</div>
                <div class="admin-item-sub">${t.subject || ""} · ${t.room || ""}</div>
              </div>
              <div class="admin-item-actions">
                <button class="btn btn-icon btn-sm" onclick="openTeacherModal('${escStr(key)}','${t.id}')">✏️</button>
                <button class="btn btn-icon btn-sm del" onclick="confirmDelete('teacher','${escStr(key)}','${t.id}')">🗑️</button>
              </div>
            </div>
          `).join("") || `<div style="font-size:13px;color:var(--text-3);padding:6px 0">No staff</div>`}
          <button class="btn btn-ghost btn-sm" style="margin-top:8px" onclick="openTeacherModal('${escStr(key)}')">+ Add Staff</button>
        </div><br>
       
      </div>`;
    }).join("")}
  `;
}

// ─── BUILDING MODAL ──────────────────────────────────
function openBuildingModal(editKey = null) {
  document.getElementById("editBuildingKey").value = editKey || "";
  document.getElementById("modalTitle").textContent  = editKey ? "Edit Building" : "Add Building";

  if (editKey) {
    const b = appData.buildings[editKey];
    document.getElementById("bldName").value     = editKey;
    document.getElementById("bldCategory").value = b.category || "department";
    document.getElementById("bldIcon").value     = b.icon     || "";
    document.getElementById("bldDesc").value     = b.description || "";
    document.getElementById("bldColor").value    = b.color    || "#3b82f6";
    document.getElementById("bldName").disabled  = true;
  } else {
    document.getElementById("bldName").value     = "";
    document.getElementById("bldCategory").value = "department";
    document.getElementById("bldIcon").value     = "";
    document.getElementById("bldDesc").value     = "";
    document.getElementById("bldColor").value    = "#3b82f6";
    document.getElementById("bldName").disabled  = false;
  }

  openModal("buildingModal");
}

function saveBuildingModal() {
  const editKey  = document.getElementById("editBuildingKey").value;
  const name     = document.getElementById("bldName").value.trim();
  const category = document.getElementById("bldCategory").value;
  const icon     = document.getElementById("bldIcon").value.trim() || "🏢";
  const desc     = document.getElementById("bldDesc").value.trim();
  const color    = document.getElementById("bldColor").value;

  if (!name) { showToast("Building name is required", "error"); return; }

  if (editKey) {
    const b = appData.buildings[editKey];
    b.category    = category;
    b.icon        = icon;
    b.description = desc;
    b.color       = color;
  } else {
    if (appData.buildings[name]) { showToast("A building with that name already exists", "error"); return; }
    appData.buildings[name] = { category, icon, description: desc, color, rooms: [], teachers: [] };
  }

  saveData();
  closeModal();
  renderHome();
  renderAdmin();
  updateHeroStats();
  showToast(editKey ? "Building updated" : "Building added", "success");
}

// ─── ROOM MODAL ──────────────────────────────────────
function openRoomModal(bldKey, roomId = null) {
  document.getElementById("editRoomBuilding").value = bldKey;
  document.getElementById("editRoomId").value       = roomId || "";
  document.getElementById("roomModalTitle").textContent = roomId ? "Edit Room" : "Add Room";

  if (roomId) {
    const r = (appData.buildings[bldKey].rooms || []).find(x => x.id === roomId);
    if (r) {
      document.getElementById("roomName").value     = r.name;
      document.getElementById("roomType").value     = r.type    || "Lab";
      document.getElementById("roomFloor").value    = r.floor   !== undefined ? r.floor : "";
      document.getElementById("roomCapacity").value = r.capacity || "";
      document.getElementById("roomImage").value    = r.image   || "";
    }
  } else {
    document.getElementById("roomName").value     = "";
    document.getElementById("roomType").value     = "Lab";
    document.getElementById("roomFloor").value    = "";
    document.getElementById("roomCapacity").value = "";
    document.getElementById("roomImage").value    = "";
  }

  openModal("roomModal");
}

function saveRoomModal() {
  const bldKey   = document.getElementById("editRoomBuilding").value;
  const roomId   = document.getElementById("editRoomId").value;
  const name     = document.getElementById("roomName").value.trim();
  const type     = document.getElementById("roomType").value;
  const floor    = parseInt(document.getElementById("roomFloor").value) || 0;
  const capacity = parseInt(document.getElementById("roomCapacity").value) || 0;
  const image    = document.getElementById("roomImage").value.trim();

  if (!name) { showToast("Room name is required", "error"); return; }

  const b = appData.buildings[bldKey];
  if (!b.rooms) b.rooms = [];

  if (roomId) {
    const idx = b.rooms.findIndex(r => r.id === roomId);
    if (idx !== -1) b.rooms[idx] = { id: roomId, name, type, floor, capacity, image };
  } else {
    b.rooms.push({ id: uid(), name, type, floor, capacity, image });
  }

  saveData();
  closeModal();
  updateHeroStats();

  if (currentDetailKey === bldKey) showDetail(bldKey);
  else renderAdmin();

  showToast(roomId ? "Room updated" : "Room added", "success");
}

// ─── TEACHER MODAL ───────────────────────────────────
function openTeacherModal(bldKey, teacherId = null) {
  document.getElementById("editTeacherBuilding").value = bldKey;
  document.getElementById("editTeacherId").value       = teacherId || "";
  document.getElementById("teacherModalTitle").textContent = teacherId ? "Edit Staff" : "Add Staff";

  if (teacherId) {
    const t = (appData.buildings[bldKey].teachers || []).find(x => x.id === teacherId);
    if (t) {
      document.getElementById("teacherName").value    = t.name;
      document.getElementById("teacherSubject").value = t.subject  || "";
      document.getElementById("teacherRoom").value    = t.room     || "";
      document.getElementById("teacherPhone").value   = t.phone    || "";
      document.getElementById("teacherEmail").value   = t.email    || "";
      document.getElementById("teacherImage").value   = t.image    || "";
    }
  } else {
    ["teacherName","teacherSubject","teacherRoom","teacherPhone","teacherEmail","teacherImage"].forEach(id => {
      document.getElementById(id).value = "";
    });
  }

  openModal("teacherModal");
}

function saveTeacherModal() {
  const bldKey   = document.getElementById("editTeacherBuilding").value;
  const teacherId = document.getElementById("editTeacherId").value;
  const name     = document.getElementById("teacherName").value.trim();
  const subject  = document.getElementById("teacherSubject").value.trim();
  const room     = document.getElementById("teacherRoom").value.trim();
  const phone    = document.getElementById("teacherPhone").value.trim();
  const email    = document.getElementById("teacherEmail").value.trim();
  const image    = document.getElementById("teacherImage").value.trim();

  if (!name) { showToast("Staff name is required", "error"); return; }

  const b = appData.buildings[bldKey];
  if (!b.teachers) b.teachers = [];

  if (teacherId) {
    const idx = b.teachers.findIndex(t => t.id === teacherId);
    if (idx !== -1) b.teachers[idx] = { id: teacherId, name, subject, room, phone, email, image };
  } else {
    b.teachers.push({ id: uid(), name, subject, room, phone, email, image });
  }

  saveData();
  closeModal();
  updateHeroStats();

  if (currentDetailKey === bldKey) showDetail(bldKey);
  else renderAdmin();

  showToast(teacherId ? "Staff updated" : "Staff added", "success");
}

// ─── DELETE ──────────────────────────────────────────
function confirmDelete(type, bldKey, itemId = null) {
  const messages = {
    building: `Delete "${bldKey}" and all its rooms and staff?`,
    room:     `Delete this room?`,
    teacher:  `Delete this staff member?`
  };

  document.getElementById("confirmMessage").textContent = messages[type] || "Are you sure?";

  document.getElementById("confirmDeleteBtn").onclick = () => {
    if (type === "building") deleteBuilding(bldKey);
    if (type === "room")     deleteRoom(bldKey, itemId);
    if (type === "teacher")  deleteTeacher(bldKey, itemId);
    closeModal();
  };

  openModal("confirmModal");
}

function deleteBuilding(key) {
  delete appData.buildings[key];
  saveData();
  renderHome();
  renderAdmin();
  updateHeroStats();
  if (currentDetailKey === key) backToHome();
  showToast(`"${key}" deleted`, "info");
}

function deleteRoom(bldKey, roomId) {
  const b = appData.buildings[bldKey];
  b.rooms = (b.rooms || []).filter(r => r.id !== roomId);
  saveData();
  updateHeroStats();
  if (currentDetailKey === bldKey) showDetail(bldKey);
  else renderAdmin();
  showToast("Room deleted", "info");
}

function deleteTeacher(bldKey, teacherId) {
  const b = appData.buildings[bldKey];
  b.teachers = (b.teachers || []).filter(t => t.id !== teacherId);
  saveData();
  updateHeroStats();
  if (currentDetailKey === bldKey) showDetail(bldKey);
  else renderAdmin();
  showToast("Staff member deleted", "info");
}

// ─── MODAL HELPERS ───────────────────────────────────
function openModal(id) {
  closeModal();
  document.getElementById(id).classList.add("open");
  document.getElementById("modalOverlay").classList.add("open");
}

function closeModal() {
  document.querySelectorAll(".modal").forEach(m => m.classList.remove("open"));
  document.getElementById("modalOverlay").classList.remove("open");
}

// ─── TOAST ───────────────────────────────────────────
let toastTimer = null;
function showToast(msg, type = "info") {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.className = `toast show ${type}`;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 3000);
}

// ─── UTILITIES ───────────────────────────────────────
function uid() {
  return "id-" + Math.random().toString(36).slice(2, 9);
}

function capitalize(s) {
  return s ? s.charAt(0).toUpperCase() + s.slice(1) : "";
}

function escStr(s) {
  return s.replace(/'/g, "\\'").replace(/"/g, "&quot;");
}

function highlight(text, query) {
  if (!text || !query) return text || "";
  const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return text.replace(new RegExp(`(${escaped})`, "gi"), "<mark style='background:#fef08a;border-radius:2px;padding:0 1px'>$1</mark>");
}

function hex2rgba(hex, alpha) {
  const r = parseInt(hex.slice(1,3), 16);
  const g = parseInt(hex.slice(3,5), 16);
  const b = parseInt(hex.slice(5,7), 16);
  return `rgba(${r},${g},${b},${alpha})`;
}

// ─── KICK OFF ─────────────────────────────────────────
init();
