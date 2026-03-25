/* =====================================================
   Campus Navigation System — script.js
   =====================================================

   ▶ FIREBASE SETUP (Step-by-step):
   1. Go to https://console.firebase.google.com
   2. Click "Add project" → name it "campus-nav" → Create
   3. Click the </> (Web) icon to register your app
   4. Copy the firebaseConfig object and paste it below
   5. In Firebase console → Build → Firestore Database
   6. Click "Create database" → Start in TEST MODE → Done
   7. Save & push to GitHub — data now syncs live!

   If you leave FIREBASE_CONFIG empty, the app works
   normally with localStorage (no setup needed).
===================================================== */


// ─── PASTE YOUR FIREBASE CONFIG HERE ────────────────
const FIREBASE_CONFIG = {

  apiKey: "AIzaSyDSvRvpFF3fUQW5BZHmumRxc9QmRzdlsYA",
  authDomain: "campus-nav-35369.firebaseapp.com",
  projectId: "campus-nav-35369",
  storageBucket: "campus-nav-35369.firebasestorage.app",
  messagingSenderId: "854007306381",
  appId: "1:854007306381:web:d6e85a3ec1e0d07a3baac4",
  measurementId: "G-72G55WWRHZ"

};

// ─────────────────────────────────────────────────────

/*
  ╔══════════════════════════════════════════════════╗
  ║   IMPORTANT — ADD YOUR CAMPUS COORDINATES        ║
  ║                                                  ║
  ║   Each building needs lat/lng to show on the     ║
  ║   map and enable navigation.                     ║
  ║                                                  ║
  ║   HOW TO FIND COORDINATES:                       ║
  ║   1. Open Google Maps                            ║
  ║   2. Right-click on your building                ║
  ║   3. Click the coordinates shown at the top      ║
  ║   4. Copy lat, lng into the fields below         ║
  ║                                                  ║
  ║   OR use Admin Panel → Edit Building → 🗺️ Pick   ║
  ╚══════════════════════════════════════════════════╝

  The coordinates below are APPROXIMATE for Trivandrum.
  Replace with your actual campus coordinates.
*/

// ─── CAMPUS CENTER (used for default map view) ──────
const CAMPUS_CENTER = { lat: 8.5268, lng: 76.9506 };
const CAMPUS_ZOOM   = 17;  // zoom level (15=area, 17=building level, 19=max)

// ─── DEFAULT DATA ───────────────────────────────────
const DEFAULT_DATA = {
  buildings: {
    "CSE Department": {
      category: "department", icon: "💻", color: "#3b82f6",
      description: "Computer Science & Engineering",
      image: "images/cse.jpg",
      lat: 9.527410723771863, lng: 76.82130935168065,
      rooms: [
        { id: "cse-r1", name: "A-101", type: "Lab",        floor: 1, capacity: 40, image: "" },
        { id: "cse-r2", name: "A-102", type: "Lab",        floor: 1, capacity: 40, image: "" },
        { id: "cse-r3", name: "A-203", type: "Staff Room", floor: 2, capacity: 10, image: "" },
        { id: "cse-r4", name: "A-105", type: "Classroom",  floor: 1, capacity: 60, image: "" }
      ],
      teachers: [
        { id: "cse-t1", name: "Dr. Juby Mathew",  subject: "MNC", room: "A-203", phone: "ext-201", email: "priya.menon@college.edu", image: "" },
        { id: "cse-t2", name: "Prof. Arun Kumar",  subject: "Computer Networks",           room: "A-203", phone: "ext-202", email: "arun.kumar@college.edu",  image: "" },
        { id: "cse-t3", name: "Dr. Sneha Pillai",  subject: "Database Systems",            room: "A-203", phone: "ext-203", email: "sneha.pillai@college.edu", image: "" }
      ]
    },
    "CE Department": {
      category: "department", icon: "👷", color: "#f59e0b",
      description: "Civil Engineering",
      image: "images/CE.jpeg",
      lat:  9.526831103885586, lng: 76.82166165532352,
      rooms: [
        { id: "ce-r1", name: "B-101", type: "Lab",        floor: 1, capacity: 35, image: "" },
        { id: "ce-r2", name: "B-202", type: "Staff Room", floor: 2, capacity: 8,  image: "" },
        { id: "ce-r3", name: "B-103", type: "Classroom",  floor: 1, capacity: 55, image: "" }
      ],
      teachers: [
        { id: "ce-t1", name: "Prof. Rajesh Nair",   subject: "Structural Engineering", room: "B-202", phone: "ext-211", email: "rajesh.nair@college.edu",  image: "" },
        { id: "ce-t2", name: "Dr. Anitha Krishnan", subject: "Geotechnical Engg",       room: "B-202", phone: "ext-212", email: "anitha.kr@college.edu",    image: "" }
      ]
    },
    
    "IT Department": {
      category: "department", icon: "⚙️", color: "#8b5cf6",
      description: "Information Technology",
      image: "images/IT-DEPAT.jpg",
      lat: 9.527237638514338, lng: 76.82141893844123,
      rooms: [
        { id: "it-r1", name: "IT-101", type: "Lab",       floor: 1, capacity: 25, image: "" },
        { id: "it-r2", name: "IT-102", type: "Classroom", floor: 1, capacity: 45, image: "" }
      ],
      teachers: [
        { id: "it-t1", name: "Prof. Divya George", subject: "Software Engineering", room: "IT-102", phone: "ext-231", email: "divya.george@college.edu", image: "" }
      ]
    },
    "ME Department": {
      category: "department", icon: "🔧", color: "#ef4444",
      description: "Mechanical Engineering",
      image: "images/MECH.jpeg",
      lat: 9.527978714471114, lng: 76.8215031095255,
      rooms: [
        { id: "me-r1", name: "M-101", type: "Workshop",   floor: 1, capacity: 30, image: "" },
        { id: "me-r2", name: "M-202", type: "Staff Room", floor: 2, capacity: 8,  image: "" }
      ],
      teachers: [
        { id: "me-t1", name: "Dr. Abi Varghese", subject: "Environment-science", room: "RS-602", phone: "ext-241", email: "abi.varghese@college.edu", image: "" }
      ]
    },
    
    "RB Block": {
      category: "block", icon: "🏢", color: "#64748b",
      description: "Administrative Block",
      image: "images/RB-Block.jpeg",
      lat: 9.528444001014455, lng: 76.82230619575161,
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
      lat: 9.527716020673726, lng: 76.82270690421477,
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
      lat:  9.527780859216842, lng: 76.82174158156862,
      rooms: [
        { id: "cc-r1", name: "CC-1 Computer Lab", type: "Lab",    floor: 1, capacity: 60, image: "" },
        { id: "cc-r2", name: "CC-2 Server Room",  type: "Office", floor: 1, capacity: 5,  image: "" }
      ],
      teachers: []
    },
    "Library": {
      category: "facility", icon: "📚", color: "#d97706",
      description: "Central Library & Knowledge Hub",
      image: "images/Central-Library.jpeg",
      lat: 9.527831118188436, lng: 76.82203595400465,
      rooms: [
        { id: "lib-r1", name: "Reading Hall",      type: "Hall",  floor: 1, capacity: 150, image: "" },
        { id: "lib-r2", name: "Digital Section",   type: "Lab",   floor: 1, capacity: 40,  image: "" },
        { id: "lib-r3", name: "Reference Section", type: "Other", floor: 2, capacity: 50,  image: "" }
      ],
      teachers: []
    },
    "Food Court": {
      category: "facility", icon: "🍽️", color: "#84cc16",
      description: "Campus Dining & Refreshments",
      image: "images/Food-Court.jpeg",
      lat: 9.528303767344502, lng: 76.8213695027557,
      rooms: [
        { id: "fc-r1", name: "Main Dining Hall", type: "Hall",  floor: 1, capacity: 200, image: "" },
        { id: "fc-r2", name: "Cafe Corner",      type: "Other", floor: 1, capacity: 40,  image: "" }
      ],
      teachers: []
    }
  }
};

// ─── GLOBAL STATE ────────────────────────────────────
let appData          = {};
let db               = null;        // Firestore instance
let useFirebase      = false;       // true after successful Firebase init
let currentView      = "home";
let currentDetailKey = null;
let currentDetailTab = "rooms";
let currentFilter    = "all";
let isAdminLoggedIn  = false;

// Navigation state
let navDestKey     = null;   // building key for destination
let navMap         = null;   // Leaflet map instance for nav modal
let navRouteLayer  = null;   // route polyline layer
let gpsCoords      = null;   // { lat, lng } from GPS
let gpsWatcher     = null;

// Campus map state
let campusMap      = null;
let coordPickerMap = null;
let pickedLatLng   = null;
let campusMarkers  = {};

// ─── FIREBASE INIT ───────────────────────────────────
function initFirebase() {
  const hasConfig = FIREBASE_CONFIG.apiKey;
  if (!hasConfig) {
    setDbStatus(false);
    return;
  }
  try {
    firebase.initializeApp(FIREBASE_CONFIG);
    db = firebase.firestore();
    useFirebase = true;
    setDbStatus(true);
    console.log("✅ Firebase connected");
  } catch (e) {
    console.warn("Firebase init failed, using localStorage:", e);
    useFirebase = false;
    setDbStatus(false);
  }
}

function setDbStatus(live) {
  const el = document.getElementById("firebaseStatus");
  if (!el) return;
  if (live) { el.textContent = "🔥 Firebase Live"; el.classList.add("live"); }
  else       { el.textContent = "💾 Local Storage"; el.classList.remove("live"); }
}

// ─── DATA: LOAD ──────────────────────────────────────
async function loadData() {
  if (useFirebase) {
    try {
      const snap = await db.collection("campus").doc("buildings").get();
      if (snap.exists) {
        appData = snap.data();
      } else {
        // First time: push default data to Firestore
        appData = JSON.parse(JSON.stringify(DEFAULT_DATA));
        await db.collection("campus").doc("buildings").set(appData);
        showToast("Default data pushed to Firebase!", "success");
      }
      // Subscribe to real-time updates
      db.collection("campus").doc("buildings").onSnapshot(doc => {
        if (doc.exists) { appData = doc.data(); renderHome(); updateHeroStats(); }
      });
      return;
    } catch (e) {
      console.warn("Firestore load failed, falling back:", e);
    }
  }
  // localStorage fallback
  try {
    const saved = localStorage.getItem("campusNavData");
    appData = saved ? JSON.parse(saved) : JSON.parse(JSON.stringify(DEFAULT_DATA));
  } catch {
    appData = JSON.parse(JSON.stringify(DEFAULT_DATA));
  }
}

// ─── DATA: SAVE ──────────────────────────────────────
async function saveData() {
  // Always keep localStorage in sync (offline support)
  localStorage.setItem("campusNavData", JSON.stringify(appData));

  if (useFirebase) {
    try {
      await db.collection("campus").doc("buildings").set(appData);
    } catch (e) {
      console.warn("Firestore save failed:", e);
      showToast("Saved locally (Firebase error)", "info");
    }
  }
}

async function resetData() {
  if (!confirm("Reset ALL data to defaults? This cannot be undone.")) return;
  appData = JSON.parse(JSON.stringify(DEFAULT_DATA));
  await saveData();
  renderHome(); renderAdmin(); updateHeroStats();
  showToast("Reset to defaults", "info");
}

// ─── AUTH ────────────────────────────────────────────
function getCredentials() {
  try {
    const c = localStorage.getItem("campusNavCreds");
    return c ? JSON.parse(c) : { user: "admin", pass: "campus@123" };
  } catch { return { user: "admin", pass: "campus@123" }; }
}

function requestAdmin(el) {
  if (isAdminLoggedIn) { navigate("admin", el); return; }
  document.getElementById("loginScreen").classList.remove("hidden");
  document.getElementById("loginUser").value = "";
  document.getElementById("loginPass").value = "";
  document.getElementById("loginError").classList.add("hidden");
  setTimeout(() => document.getElementById("loginUser").focus(), 100);
}

function doLogin() {
  const user  = document.getElementById("loginUser").value.trim();
  const pass  = document.getElementById("loginPass").value;
  const creds = getCredentials();
  if (user === creds.user && pass === creds.pass) {
    isAdminLoggedIn = true;
    sessionStorage.setItem("campusAdminLoggedIn", "true");
    document.getElementById("loginScreen").classList.add("hidden");
    document.getElementById("logoutBtn").style.display = "flex";
    navigate("admin", document.querySelector(".nav-item[data-view='admin']"));
    showToast("Welcome, " + user + "!", "success");
  } else {
    document.getElementById("loginError").classList.remove("hidden");
    document.getElementById("loginPass").value = "";
    document.getElementById("loginPass").focus();
  }
}

function doLogout() {
  isAdminLoggedIn = false;
  sessionStorage.removeItem("campusAdminLoggedIn");
  document.getElementById("logoutBtn").style.display = "none";
  navigate("home", document.querySelector(".nav-item[data-view='home']"));
  showToast("Logged out", "info");
}

function togglePw() {
  const inp = document.getElementById("loginPass");
  inp.type = inp.type === "password" ? "text" : "password";
}

function openChangeCreds() {
  document.getElementById("newUser").value     = "";
  document.getElementById("currentPass").value = "";
  document.getElementById("newPass").value     = "";
  document.getElementById("credsError").classList.add("hidden");
  openModal("credsModal");
}

function saveCredentials() {
  const currentPass = document.getElementById("currentPass").value;
  const creds       = getCredentials();
  if (currentPass !== creds.pass) {
    document.getElementById("credsError").classList.remove("hidden"); return;
  }
  const newUser = document.getElementById("newUser").value.trim();
  const newPass = document.getElementById("newPass").value;
  if (!newUser) { showToast("Username cannot be empty", "error"); return; }
  if (newPass.length < 6) { showToast("Password must be at least 6 characters", "error"); return; }
  localStorage.setItem("campusNavCreds", JSON.stringify({ user: newUser, pass: newPass }));
  closeModal();
  showToast("Credentials updated", "success");
}

// ─── HERO IMAGE ──────────────────────────────────────
function applyHeroImage() {
  const url  = localStorage.getItem("campusHeroImg") || "";
  const hero = document.getElementById("viewHero");
  if (!hero) return;
  hero.style.backgroundImage  = url ? `url('${url}')` : "";
  hero.style.backgroundSize   = "cover";
  hero.style.backgroundPosition = "center";
}

function openCampusImgModal() {
  const cur = localStorage.getItem("campusHeroImg") || "";
  document.getElementById("campusImgUrl").value = cur;
  previewCampusImg(cur);
  openModal("campusImgModal");
}

function previewCampusImg(url) {
  const img = document.getElementById("campusImgPreviewImg");
  if (url) { img.src = url; img.style.display = "block"; }
  else       img.style.display = "none";
}

function saveCampusImage() {
  const url = document.getElementById("campusImgUrl").value.trim();
  if (url) localStorage.setItem("campusHeroImg", url);
  else     localStorage.removeItem("campusHeroImg");
  applyHeroImage();
  closeModal();
  showToast("Hero image updated", "success");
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

  if (view === "home")   { renderHome(); }
  if (view === "search") { renderSearch(); setTimeout(() => { const i = document.getElementById("searchInput"); if(i) i.focus(); }, 80); }
  if (view === "admin")  { renderAdmin(); }
  if (view === "map")    { setTimeout(initCampusMap, 80); }

  if (window.innerWidth < 768) document.getElementById("sidebar").classList.remove("open");
}

function toggleSidebar() {
  document.getElementById("sidebar").classList.toggle("open");
}

// ─── HOME ────────────────────────────────────────────
function renderHome() {
  const grid = document.getElementById("cardsGrid");
  if (!grid) return;
  grid.innerHTML = "";

  for (const key in appData.buildings) {
    const b = appData.buildings[key];
    if (currentFilter !== "all" && b.category !== currentFilter) continue;

    const card      = document.createElement("div");
    card.className  = "building-card";
    card.style.setProperty("--card-color", b.color || "#3b82f6");
    card.setAttribute("data-category", b.category);

    const roomCount    = (b.rooms    || []).length;
    const teacherCount = (b.teachers || []).length;
    const bgAlpha = hex2rgba(b.color || "#3b82f6", 0.12);

    const coverHTML = b.image
      ? `<div class="card-image-wrap"><div class="card-image" style="background-image:url('${b.image}')"></div></div>`
      : `<div class="card-image-wrap"><div class="card-emoji-fallback" style="background:${bgAlpha}">${b.icon || "🏢"}</div></div>`;

    card.innerHTML = `
      ${coverHTML}
      <div class="card-body">
        <div class="card-name">${key}</div>
        <div class="card-desc">${b.description || ""}</div>
        <div class="card-meta">
          <span class="card-badge">${roomCount} Room${roomCount !== 1 ? "s" : ""}</span>
          ${teacherCount > 0 ? `<span class="card-badge teachers">👤 ${teacherCount} Staff</span>` : ""}
        </div>
      </div>`;

    card.onclick = () => showDetail(key);
    card.style.animationDelay = `${Object.keys(appData.buildings).indexOf(key) * 25}ms`;
    grid.appendChild(card);
  }

  if (!grid.innerHTML) {
    grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1"><span class="empty-icon">🔍</span>No buildings in this category.</div>`;
  }
}

function filterCards(cat, el) {
  currentFilter = cat;
  document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
  el.classList.add("active");
  renderHome();
}

function updateHeroStats() {
  const el = document.getElementById("heroStats");
  if (!el) return;
  const b  = appData.buildings;
  const tr = Object.values(b).reduce((a,v) => a + (v.rooms    ||[]).length, 0);
  const tt = Object.values(b).reduce((a,v) => a + (v.teachers ||[]).length, 0);
  el.innerHTML = `
    <div class="stat-pill"><span class="num">${Object.keys(b).length}</span><span class="lbl">Buildings</span></div>
    <div class="stat-pill"><span class="num">${tr}</span><span class="lbl">Rooms</span></div>
    <div class="stat-pill"><span class="num">${tt}</span><span class="lbl">Staff</span></div>`;
}

// ─── DETAIL VIEW ─────────────────────────────────────
function showDetail(key) {
  currentDetailKey = key;
  currentDetailTab = "rooms";
  const b = appData.buildings[key];
  if (!b) return;

  // Switch to home section but show detail panel
  document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
  document.getElementById("view-detail").classList.add("active");

  const bgAlpha  = hex2rgba(b.color || "#3b82f6", 0.12);
  const rooms    = b.rooms    || [];
  const teachers = b.teachers || [];
  const hasCoords = b.lat && b.lng;

  const headerMedia = b.image
    ? `<img class="detail-header-img" src="${b.image}" alt="${key}" onerror="this.style.display='none'">`
    : `<div class="detail-icon-wrap" style="background:${bgAlpha}">${b.icon || "🏢"}</div>`;

  document.getElementById("detailContent").innerHTML = `
    <button class="detail-back" onclick="backToHome()">← Back to Directory</button>
    <div class="detail-header">
      ${headerMedia}
      <div class="detail-meta" style="flex:1">
        <h2>${key}</h2>
        <p>${b.description || ""}</p>
        <span class="category-chip" style="background:${bgAlpha};color:${b.color || "#3b82f6"}">${capitalize(b.category || "building")}</span>
        <div class="detail-actions">
          ${hasCoords
            ? `<button class="btn-navigate" onclick="openNavModal('${escStr(key)}')">🧭 Navigate Here</button>`
            : `<button class="btn btn-ghost btn-sm" style="color:var(--text-3)" title="Set coordinates in Admin Panel to enable navigation">📍 No Coordinates Set</button>`}
          ${isAdminLoggedIn ? `<button class="btn btn-ghost btn-sm" onclick="openBuildingModal('${escStr(key)}')">✏️ Edit</button>` : ""}
        </div>
      </div>
    </div>

    <div class="detail-tabs">
      <button class="detail-tab active" id="tab-rooms"    onclick="switchTab('rooms')">🚪 Rooms (${rooms.length})</button>
      <button class="detail-tab"        id="tab-teachers" onclick="switchTab('teachers')">👤 Staff (${teachers.length})</button>
    </div>

    <div class="detail-panel active" id="panel-rooms">
      <div class="section-heading">
        <h3>Rooms & Labs</h3>
        ${isAdminLoggedIn ? `<button class="btn btn-primary btn-sm" onclick="openRoomModal('${escStr(key)}')">+ Add Room</button>` : ""}
      </div>
      ${renderRoomsHTML(key, rooms)}
    </div>

    <div class="detail-panel" id="panel-teachers">
      <div class="section-heading">
        <h3>Staff & Faculty</h3>
        ${isAdminLoggedIn ? `<button class="btn btn-primary btn-sm" onclick="openTeacherModal('${escStr(key)}')">+ Add Staff</button>` : ""}
      </div>
      ${renderTeachersHTML(key, teachers)}
    </div>`;
}

function renderRoomsHTML(bldKey, rooms) {
  if (!rooms.length) return `<div class="empty-state"><span class="empty-icon">🚪</span>No rooms added yet.</div>`;
  return `<div class="rooms-grid">${rooms.map(r => `
    <div class="room-card">
      ${r.image ? `<img src="${r.image}" alt="${r.name}" onerror="this.style.display='none'">` : ""}
      <div class="room-name">📍 ${r.name}</div>
      <div class="room-info">Floor ${r.floor !== undefined ? r.floor : "–"}</div>
      ${r.capacity ? `<div class="room-info">👥 ${r.capacity} seats</div>` : ""}
      <div class="room-type-badge">${r.type || "Room"}</div>
      ${isAdminLoggedIn ? `
      <div class="action-row">
        <button class="btn btn-icon btn-sm" onclick="openRoomModal('${escStr(bldKey)}','${r.id}')">✏️</button>
        <button class="btn btn-icon btn-sm del" onclick="confirmDelete('room','${escStr(bldKey)}','${r.id}')">🗑️</button>
      </div>` : ""}
    </div>`).join("")}</div>`;
}

function renderTeachersHTML(bldKey, teachers) {
  if (!teachers.length) return `<div class="empty-state"><span class="empty-icon">👤</span>No staff added yet.</div>`;
  return `<div class="teacher-list">${teachers.map(t => `
    <div class="teacher-card">
      <div class="teacher-avatar">${t.image ? `<img src="${t.image}" alt="${t.name}" onerror="this.innerHTML='👤'">` : "👤"}</div>
      <div style="flex:1">
        <div class="teacher-name">${t.name}</div>
        <div class="teacher-subject">${t.subject || ""}</div>
        <div class="teacher-detail">📍 ${t.room || "–"}</div>
        ${t.phone ? `<div class="teacher-detail">📞 ${t.phone}</div>` : ""}
        ${t.email ? `<div class="teacher-detail">✉️ ${t.email}</div>` : ""}
        ${isAdminLoggedIn ? `
        <div class="action-row">
          <button class="btn btn-icon btn-sm" onclick="openTeacherModal('${escStr(bldKey)}','${t.id}')">✏️</button>
          <button class="btn btn-icon btn-sm del" onclick="confirmDelete('teacher','${escStr(bldKey)}','${t.id}')">🗑️</button>
        </div>` : ""}
      </div>
    </div>`).join("")}</div>`;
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
function renderSearch() {}

function performSearch(q) {
  const results = document.getElementById("searchResults");
  if (!q || q.trim().length < 1) { results.innerHTML = ""; return; }

  const query      = q.toLowerCase().trim();
  const doRooms    = document.getElementById("filterRooms").checked;
  const doTeachers = document.getElementById("filterTeachers").checked;
  const doBldgs    = document.getElementById("filterBuildings").checked;
  const hits       = [];

  for (const bldKey in appData.buildings) {
    const b = appData.buildings[bldKey];

    if (doBldgs && bldKey.toLowerCase().includes(query)) {
      hits.push({ type: "building", icon: b.icon || "🏢", name: bldKey,
        sub: capitalize(b.category), loc: b.description || "", key: bldKey, hasCoords: !!(b.lat && b.lng) });
    }
    if (doRooms) {
      (b.rooms || []).forEach(r => {
        if (r.name.toLowerCase().includes(query) || (r.type||"").toLowerCase().includes(query)) {
          hits.push({ type: "room", icon: "🚪", name: r.name,
            sub: `${r.type||"Room"} · Floor ${r.floor ?? "–"}`, loc: bldKey, key: bldKey, hasCoords: !!(b.lat && b.lng) });
        }
      });
    }
    if (doTeachers) {
      (b.teachers || []).forEach(t => {
        if (t.name.toLowerCase().includes(query) || (t.subject||"").toLowerCase().includes(query) || (t.email||"").toLowerCase().includes(query)) {
          hits.push({ type: "teacher", icon: "👤", name: t.name,
            sub: t.subject || "", loc: `${bldKey} · Room ${t.room || "–"}`, key: bldKey, hasCoords: !!(b.lat && b.lng) });
        }
      });
    }
  }

  if (!hits.length) {
    results.innerHTML = `<div class="no-results"><span class="nr-icon">🔍</span><h3>No results for "${q}"</h3><p>Try a different keyword</p></div>`;
    return;
  }

  results.innerHTML = hits.slice(0, 30).map(h => `
    <div class="result-card">
      <div class="result-icon">${h.icon}</div>
      <div class="result-main" onclick="showDetail('${escStr(h.key)}')" style="cursor:pointer">
        <div class="result-name">${highlight(h.name, query)}</div>
        <div class="result-sub">${highlight(h.sub, query)}</div>
        <div class="result-loc">📍 ${h.loc}</div>
      </div>
      <div class="result-actions">
        ${h.hasCoords
          ? `<button class="btn-navigate" onclick="openNavModal('${escStr(h.key)}')" style="padding:6px 12px;font-size:12.5px">🧭 Navigate</button>`
          : `<span style="font-size:11px;color:var(--text-3);padding:4px 8px">No coords</span>`}
        <span class="sd-tag tag-${h.type}">${h.type}</span>
      </div>
    </div>`).join("");
}

function reSearch() {
  const q = document.getElementById("searchInput");
  if (q) performSearch(q.value);
}

// ─── GLOBAL TOPBAR SEARCH ────────────────────────────
function globalSearchHandler(q) {
  const dd = document.getElementById("searchDropdown");
  if (!q || q.length < 2) { dd.classList.remove("open"); return; }

  const query = q.toLowerCase();
  const hits  = [];

  for (const bldKey in appData.buildings) {
    const b = appData.buildings[bldKey];
    if (bldKey.toLowerCase().includes(query))
      hits.push({ type:"building", icon: b.icon||"🏢", name: bldKey, key: bldKey });
    (b.rooms||[]).forEach(r => {
      if (r.name.toLowerCase().includes(query))
        hits.push({ type:"room", icon:"🚪", name:`${r.name} – ${bldKey}`, key: bldKey });
    });
    (b.teachers||[]).forEach(t => {
      if (t.name.toLowerCase().includes(query) || (t.subject||"").toLowerCase().includes(query))
        hits.push({ type:"teacher", icon:"👤", name:`${t.name} – ${bldKey}`, key: bldKey });
    });
    if (hits.length >= 8) break;
  }

  if (!hits.length) { dd.classList.remove("open"); return; }

  dd.innerHTML = hits.map(h => `
    <div class="sd-item" onclick="globalResultClick('${escStr(h.key)}')">
      <span>${h.icon}</span>
      <span style="flex:1;font-size:13.5px;font-weight:500">${h.name}</span>
      <span class="sd-tag tag-${h.type}">${h.type}</span>
    </div>`).join("");
  dd.classList.add("open");
}

function globalResultClick(key) {
  document.getElementById("searchDropdown").classList.remove("open");
  document.getElementById("globalSearch").value = "";
  showDetail(key);
}

document.addEventListener("click", e => {
  if (!e.target.closest(".topbar-search"))
    document.getElementById("searchDropdown").classList.remove("open");
});

// ══════════════════════════════════════════════════════
//  CAMPUS MAP
// ══════════════════════════════════════════════════════
function initCampusMap() {
  const el = document.getElementById("campusFullMap");
  if (!el) return;

  if (!campusMap) {
    campusMap = L.map("campusFullMap").setView([CAMPUS_CENTER.lat, CAMPUS_CENTER.lng], CAMPUS_ZOOM);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '© <a href="https://openstreetmap.org">OpenStreetMap</a>',
      maxZoom: 19
    }).addTo(campusMap);
  }

  // Clear old markers
  Object.values(campusMarkers).forEach(m => m.remove());
  campusMarkers = {};

  const mapBldList = document.getElementById("mapBuildingList");
  if (mapBldList) mapBldList.innerHTML = "";

  let hasBounds = false;
  const bounds  = [];

  for (const key in appData.buildings) {
    const b = appData.buildings[key];
    if (!b.lat || !b.lng) continue;

    hasBounds = true;
    bounds.push([b.lat, b.lng]);

    const marker = L.circleMarker([b.lat, b.lng], {
      radius: 10, color: "#fff", weight: 2,
      fillColor: b.color || "#2563eb", fillOpacity: 0.95
    }).addTo(campusMap);

    marker.bindPopup(`
      <div style="min-width:160px">
        <div class="map-popup-title">${b.icon || "🏢"} ${key}</div>
        <div class="map-popup-sub">${b.description || capitalize(b.category)}</div>
        <button class="map-popup-btn" onclick="openNavModal('${escStr(key)}')">🧭 Navigate Here</button>
      </div>`);

    campusMarkers[key] = marker;

    // Side list chips
    if (mapBldList) {
      const chip = document.createElement("div");
      chip.className = "map-bld-chip";
      chip.innerHTML = `<span>${b.icon || "🏢"}</span><span>${key}</span>`;
      chip.onclick = () => {
        campusMap.setView([b.lat, b.lng], 19);
        marker.openPopup();
      };
      mapBldList.appendChild(chip);
    }
  }

  if (hasBounds) {
    campusMap.fitBounds(bounds, { padding: [30, 30] });
  }

  setTimeout(() => campusMap.invalidateSize(), 200);
}

// ══════════════════════════════════════════════════════
//  NAVIGATE MODAL
// ══════════════════════════════════════════════════════
function openNavModal(destKey) {
  navDestKey = destKey;
  const b    = appData.buildings[destKey];

  // Fill destination field
  document.getElementById("navTo").value = `${b.icon || "🏢"} ${destKey}`;

  // Populate "From" dropdown with all buildings that have coords
  const fromSel = document.getElementById("navFrom");
  fromSel.innerHTML = `<option value="gps">📡 Use My GPS Location</option>`;
  for (const key in appData.buildings) {
    if (key === destKey) continue;
    const bld = appData.buildings[key];
    if (bld.lat && bld.lng) {
      const opt = document.createElement("option");
      opt.value = key;
      opt.textContent = `${bld.icon || "🏢"} ${key}`;
      fromSel.appendChild(opt);
    }
  }

  // Reset state
  document.getElementById("navInfo").classList.add("hidden");
  document.getElementById("gpsStatus").textContent = "";
  document.getElementById("gpsStatus").className   = "gps-status";
  gpsCoords = null;

  openModal("navModal");

  // Init the nav map
  setTimeout(() => {
    if (!navMap) {
      navMap = L.map("navMap").setView([b.lat, b.lng], CAMPUS_ZOOM);
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: '© OpenStreetMap', maxZoom: 19
      }).addTo(navMap);
    } else {
      navMap.setView([b.lat, b.lng], CAMPUS_ZOOM);
    }
    if (navRouteLayer) { navRouteLayer.remove(); navRouteLayer = null; }
    navMap.invalidateSize();

    // Show destination marker
    L.circleMarker([b.lat, b.lng], { radius:10, color:"#fff", weight:2, fillColor: b.color || "#2563eb", fillOpacity:0.95 })
     .addTo(navMap)
     .bindPopup(`<b>${b.icon||"🏢"} ${destKey}</b><br>Destination`)
     .openPopup();

    // Auto-request GPS
    refreshGPS();
  }, 200);
}

function onFromChange() {
  const val = document.getElementById("navFrom").value;
  if (val !== "gps") {
    gpsCoords = null;
    document.getElementById("gpsStatus").textContent = "";
  } else {
    refreshGPS();
  }
}

function refreshGPS() {
  const fromVal = document.getElementById("navFrom").value;
  if (fromVal !== "gps") return;

  const statusEl = document.getElementById("gpsStatus");
  statusEl.textContent = "⏳ Getting your location…";
  statusEl.className   = "gps-status wait";

  if (!navigator.geolocation) {
    statusEl.textContent = "❌ GPS not supported. Select a building instead.";
    statusEl.className   = "gps-status fail";
    return;
  }

  navigator.geolocation.getCurrentPosition(
    pos => {
      gpsCoords = { lat: pos.coords.latitude, lng: pos.coords.longitude };
      statusEl.textContent = `✅ Location found (±${Math.round(pos.coords.accuracy)}m)`;
      statusEl.className   = "gps-status ok";

      if (navMap) {
        L.circleMarker([gpsCoords.lat, gpsCoords.lng], {
          radius: 8, color:"#fff", weight:2, fillColor:"#10b981", fillOpacity:0.9
        }).addTo(navMap).bindPopup("📍 You are here");
        navMap.setView([gpsCoords.lat, gpsCoords.lng], CAMPUS_ZOOM - 1);
      }
    },
    err => {
      statusEl.textContent = "❌ GPS denied — select a building as start point";
      statusEl.className   = "gps-status fail";
      console.warn("GPS error:", err.message);
    },
    { enableHighAccuracy: true, timeout: 10000 }
  );
}

async function startNavigation() {
  const fromVal = document.getElementById("navFrom").value;
  const destB   = appData.buildings[navDestKey];

  let fromCoords = null;

  if (fromVal === "gps") {
    if (!gpsCoords) {
      showToast("Waiting for GPS — or select a building as start", "error"); return;
    }
    fromCoords = gpsCoords;
  } else {
    const fromB = appData.buildings[fromVal];
    if (!fromB || !fromB.lat) { showToast("Selected building has no coordinates", "error"); return; }
    fromCoords = { lat: fromB.lat, lng: fromB.lng };
  }

  if (!destB.lat || !destB.lng) { showToast("Destination has no coordinates set", "error"); return; }

  document.getElementById("startNavBtn").textContent = "⏳ Fetching route…";
  document.getElementById("startNavBtn").disabled    = true;

  try {
    // OSRM walking route — free, no API key needed
    const url = `https://router.project-osrm.org/route/v1/foot/${fromCoords.lng},${fromCoords.lat};${destB.lng},${destB.lat}?overview=full&geometries=geojson`;
    const res  = await fetch(url);
    const data = await res.json();

    if (data.code !== "Ok" || !data.routes.length) throw new Error("No route found");

    const route    = data.routes[0];
    const coords   = route.geometry.coordinates.map(c => [c[1], c[0]]);
    const distM    = route.distance;
    const durSec   = route.duration;
    const distTxt  = distM < 1000 ? `${Math.round(distM)} m` : `${(distM/1000).toFixed(1)} km`;
    const timeTxt  = durSec < 60 ? `${Math.round(durSec)} sec` : `${Math.round(durSec/60)} min`;

    // Draw route on map
    if (navRouteLayer) navRouteLayer.remove();
    navRouteLayer = L.polyline(coords, { color:"#2563eb", weight:5, opacity:0.8, lineJoin:"round" }).addTo(navMap);
    navMap.fitBounds(navRouteLayer.getBounds(), { padding:[30,30] });

    // Show info
    document.getElementById("navTime").textContent = `${timeTxt} walk`;
    document.getElementById("navDist").textContent = distTxt;
    document.getElementById("navInfo").classList.remove("hidden");

    showToast("Route loaded!", "success");

  } catch (e) {
    console.error("Route error:", e);
    // Fallback: draw straight line
    const fromLL = [fromCoords.lat, fromCoords.lng];
    const toLL   = [destB.lat, destB.lng];
    if (navRouteLayer) navRouteLayer.remove();
    navRouteLayer = L.polyline([fromLL, toLL], { color:"#f59e0b", weight:4, opacity:0.7, dashArray:"10,8" }).addTo(navMap);
    navMap.fitBounds(navRouteLayer.getBounds(), { padding:[40,40] });
    showToast("Offline mode — showing straight line (no internet route)", "info");
  }

  document.getElementById("startNavBtn").textContent = "🗺️ Get Directions";
  document.getElementById("startNavBtn").disabled    = false;
}

// ─── COORD PICKER ────────────────────────────────────
function openCoordPicker() {
  closeModal();
  pickedLatLng = null;
  document.getElementById("pickedCoords").textContent = "No location selected yet.";

  // Pre-fill from existing values
  const existLat = parseFloat(document.getElementById("bldLat").value);
  const existLng = parseFloat(document.getElementById("bldLng").value);
  const center   = (existLat && existLng) ? [existLat, existLng] : [CAMPUS_CENTER.lat, CAMPUS_CENTER.lng];

  // Open modal then init map
  document.getElementById("coordPickerModal").classList.add("open");
  document.getElementById("modalOverlay").classList.add("open");

  setTimeout(() => {
    if (!coordPickerMap) {
      coordPickerMap = L.map("coordPickerMap").setView(center, CAMPUS_ZOOM);
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution:"© OpenStreetMap", maxZoom:19
      }).addTo(coordPickerMap);
      coordPickerMap.on("click", e => {
        pickedLatLng = e.latlng;
        document.getElementById("pickedCoords").textContent =
          `📍 Lat: ${e.latlng.lat.toFixed(6)}, Lng: ${e.latlng.lng.toFixed(6)}`;
        // Show marker
        if (coordPickerMap._pickerMarker) coordPickerMap._pickerMarker.remove();
        coordPickerMap._pickerMarker = L.marker(e.latlng).addTo(coordPickerMap);
      });
    } else {
      coordPickerMap.setView(center, CAMPUS_ZOOM);
    }
    coordPickerMap.invalidateSize();
  }, 200);
}

function closeCoordPicker() {
  document.getElementById("coordPickerModal").classList.remove("open");
  document.getElementById("modalOverlay").classList.remove("open");
  // Re-open building modal
  document.getElementById("buildingModal").classList.add("open");
  document.getElementById("modalOverlay").classList.add("open");
}

function confirmPickedCoord() {
  if (!pickedLatLng) { showToast("Please click on the map first", "error"); return; }
  document.getElementById("bldLat").value = pickedLatLng.lat.toFixed(6);
  document.getElementById("bldLng").value = pickedLatLng.lng.toFixed(6);
  closeCoordPicker();
}

// ─── ADMIN PANEL ─────────────────────────────────────
function renderAdmin() {
  const container = document.getElementById("adminContent");
  if (!container) return;

  container.innerHTML = `
    <div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:16px">
      <button class="btn btn-ghost btn-sm" onclick="openCampusImgModal()">🖼️ Set Hero Image</button>
      <button class="btn btn-ghost btn-sm" onclick="openChangeCreds()">🔑 Change Login</button>
      <button class="btn btn-ghost btn-sm" onclick="resetData()" style="color:#ef4444;border-color:#fca5a5">🔄 Reset Data</button>
    </div>
    ${Object.keys(appData.buildings).map(key => {
      const b       = appData.buildings[key];
      const bgAlpha = hex2rgba(b.color || "#3b82f6", 0.12);
      const hasCoord = b.lat && b.lng;
      return `
      <div class="admin-building">
        <div class="admin-bld-header">
          <div class="admin-bld-icon" style="background:${bgAlpha}">${b.icon || "🏢"}</div>
          <div style="flex:1">
            <div class="admin-bld-name">${key}</div>
            <div class="admin-bld-cat">${capitalize(b.category||"building")} · ${(b.rooms||[]).length} rooms · ${(b.teachers||[]).length} staff
              ${hasCoord ? " · 📍 mapped" : " · <span style='color:#f59e0b'>⚠️ no coords</span>"}
            </div>
          </div>
          <div class="admin-bld-actions">
            <button class="btn btn-icon btn-sm" onclick="openBuildingModal('${escStr(key)}')">✏️</button>
            <button class="btn btn-icon btn-sm del" onclick="confirmDelete('building','${escStr(key)}')">🗑️</button>
          </div>
        </div>
        <div class="admin-bld-body">
          <div class="admin-section-title">Rooms</div>
          ${(b.rooms||[]).map(r => `
            <div class="admin-item">
              <span>🚪</span>
              <div style="flex:1"><div class="admin-item-name">${r.name}</div>
                <div class="admin-item-sub">${r.type||""} · Floor ${r.floor ?? "–"} · Cap ${r.capacity||"–"}</div></div>
              <div class="admin-item-actions">
                <button class="btn btn-icon btn-sm" onclick="openRoomModal('${escStr(key)}','${r.id}')">✏️</button>
                <button class="btn btn-icon btn-sm del" onclick="confirmDelete('room','${escStr(key)}','${r.id}')">🗑️</button>
              </div>
            </div>`).join("") || `<p style="font-size:13px;color:var(--text-3);padding:4px 0">No rooms</p>`}
          <button class="btn btn-ghost btn-sm" style="margin-top:8px" onclick="openRoomModal('${escStr(key)}')">+ Room</button>

          <div class="admin-section-title" style="margin-top:14px">Staff</div>
          ${(b.teachers||[]).map(t => `
            <div class="admin-item">
              <span>👤</span>
              <div style="flex:1"><div class="admin-item-name">${t.name}</div>
                <div class="admin-item-sub">${t.subject||""} · ${t.room||""}</div></div>
              <div class="admin-item-actions">
                <button class="btn btn-icon btn-sm" onclick="openTeacherModal('${escStr(key)}','${t.id}')">✏️</button>
                <button class="btn btn-icon btn-sm del" onclick="confirmDelete('teacher','${escStr(key)}','${t.id}')">🗑️</button>
              </div>
            </div>`).join("") || `<p style="font-size:13px;color:var(--text-3);padding:4px 0">No staff</p>`}
          <button class="btn btn-ghost btn-sm" style="margin-top:8px" onclick="openTeacherModal('${escStr(key)}')">+ Staff</button>
        </div>
      </div>`;
    }).join("")}
    ${!Object.keys(appData.buildings).length ? `<div class="empty-state"><span class="empty-icon">🏢</span>No buildings yet.</div>` : ""}`;
}

// ─── BUILDING MODAL ──────────────────────────────────
function openBuildingModal(editKey = null) {
  document.getElementById("editBuildingKey").value    = editKey || "";
  document.getElementById("modalTitle").textContent   = editKey ? "Edit Building" : "Add Building";

  if (editKey) {
    const b = appData.buildings[editKey];
    document.getElementById("bldName").value     = editKey;
    document.getElementById("bldCategory").value = b.category || "department";
    document.getElementById("bldIcon").value     = b.icon     || "";
    document.getElementById("bldDesc").value     = b.description || "";
    document.getElementById("bldColor").value    = b.color    || "#3b82f6";
    document.getElementById("bldImage").value    = b.image    || "";
    document.getElementById("bldLat").value      = b.lat      || "";
    document.getElementById("bldLng").value      = b.lng      || "";
    document.getElementById("bldName").disabled  = true;
  } else {
    ["bldName","bldIcon","bldDesc","bldImage","bldLat","bldLng"].forEach(id => {
      document.getElementById(id).value = "";
    });
    document.getElementById("bldCategory").value = "department";
    document.getElementById("bldColor").value    = "#3b82f6";
    document.getElementById("bldName").disabled  = false;
  }
  openModal("buildingModal");
}

async function saveBuildingModal() {
  const editKey  = document.getElementById("editBuildingKey").value;
  const name     = document.getElementById("bldName").value.trim();
  const category = document.getElementById("bldCategory").value;
  const icon     = document.getElementById("bldIcon").value.trim() || "🏢";
  const desc     = document.getElementById("bldDesc").value.trim();
  const color    = document.getElementById("bldColor").value;
  const image    = document.getElementById("bldImage").value.trim();
  const lat      = parseFloat(document.getElementById("bldLat").value) || null;
  const lng      = parseFloat(document.getElementById("bldLng").value) || null;

  if (!name) { showToast("Building name is required", "error"); return; }

  if (editKey) {
    const b = appData.buildings[editKey];
    Object.assign(b, { category, icon, description: desc, color, image, lat, lng });
  } else {
    if (appData.buildings[name]) { showToast("Building name already exists", "error"); return; }
    appData.buildings[name] = { category, icon, description: desc, color, image, lat, lng, rooms:[], teachers:[] };
  }

  await saveData();
  closeModal();
  renderHome(); renderAdmin(); updateHeroStats();
  showToast(editKey ? "Building updated" : "Building added", "success");
}

// ─── ROOM MODAL ──────────────────────────────────────
function openRoomModal(bldKey, roomId = null) {
  document.getElementById("editRoomBuilding").value     = bldKey;
  document.getElementById("editRoomId").value           = roomId || "";
  document.getElementById("roomModalTitle").textContent = roomId ? "Edit Room" : "Add Room";

  if (roomId) {
    const r = (appData.buildings[bldKey].rooms||[]).find(x => x.id === roomId);
    if (r) {
      document.getElementById("roomName").value     = r.name;
      document.getElementById("roomType").value     = r.type     || "Lab";
      document.getElementById("roomFloor").value    = r.floor    ?? "";
      document.getElementById("roomCapacity").value = r.capacity || "";
      document.getElementById("roomImage").value    = r.image    || "";
    }
  } else {
    ["roomName","roomFloor","roomCapacity","roomImage"].forEach(id => document.getElementById(id).value = "");
    document.getElementById("roomType").value = "Lab";
  }
  openModal("roomModal");
}

async function saveRoomModal() {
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

  await saveData();
  closeModal();
  updateHeroStats();
  if (currentDetailKey === bldKey) showDetail(bldKey); else renderAdmin();
  showToast(roomId ? "Room updated" : "Room added", "success");
}

// ─── TEACHER MODAL ───────────────────────────────────
function openTeacherModal(bldKey, teacherId = null) {
  document.getElementById("editTeacherBuilding").value     = bldKey;
  document.getElementById("editTeacherId").value           = teacherId || "";
  document.getElementById("teacherModalTitle").textContent = teacherId ? "Edit Staff" : "Add Staff";

  if (teacherId) {
    const t = (appData.buildings[bldKey].teachers||[]).find(x => x.id === teacherId);
    if (t) {
      document.getElementById("teacherName").value    = t.name;
      document.getElementById("teacherSubject").value = t.subject || "";
      document.getElementById("teacherRoom").value    = t.room    || "";
      document.getElementById("teacherPhone").value   = t.phone   || "";
      document.getElementById("teacherEmail").value   = t.email   || "";
      document.getElementById("teacherImage").value   = t.image   || "";
    }
  } else {
    ["teacherName","teacherSubject","teacherRoom","teacherPhone","teacherEmail","teacherImage"]
      .forEach(id => document.getElementById(id).value = "");
  }
  openModal("teacherModal");
}

async function saveTeacherModal() {
  const bldKey    = document.getElementById("editTeacherBuilding").value;
  const teacherId = document.getElementById("editTeacherId").value;
  const name      = document.getElementById("teacherName").value.trim();
  const subject   = document.getElementById("teacherSubject").value.trim();
  const room      = document.getElementById("teacherRoom").value.trim();
  const phone     = document.getElementById("teacherPhone").value.trim();
  const email     = document.getElementById("teacherEmail").value.trim();
  const image     = document.getElementById("teacherImage").value.trim();

  if (!name) { showToast("Staff name is required", "error"); return; }

  const b = appData.buildings[bldKey];
  if (!b.teachers) b.teachers = [];

  if (teacherId) {
    const idx = b.teachers.findIndex(t => t.id === teacherId);
    if (idx !== -1) b.teachers[idx] = { id: teacherId, name, subject, room, phone, email, image };
  } else {
    b.teachers.push({ id: uid(), name, subject, room, phone, email, image });
  }

  await saveData();
  closeModal();
  updateHeroStats();
  if (currentDetailKey === bldKey) showDetail(bldKey); else renderAdmin();
  showToast(teacherId ? "Staff updated" : "Staff added", "success");
}

// ─── DELETE ──────────────────────────────────────────
function confirmDelete(type, bldKey, itemId = null) {
  document.getElementById("confirmMessage").textContent = {
    building: `Delete "${bldKey}" and all its data?`,
    room:     "Delete this room?",
    teacher:  "Delete this staff member?"
  }[type] || "Are you sure?";

  document.getElementById("confirmDeleteBtn").onclick = () => {
    if (type === "building") deleteBuilding(bldKey);
    if (type === "room")     deleteRoom(bldKey, itemId);
    if (type === "teacher")  deleteTeacher(bldKey, itemId);
    closeModal();
  };
  openModal("confirmModal");
}

async function deleteBuilding(key) {
  delete appData.buildings[key];
  await saveData();
  renderHome(); renderAdmin(); updateHeroStats();
  if (currentDetailKey === key) backToHome();
  showToast(`"${key}" deleted`, "info");
}

async function deleteRoom(bldKey, roomId) {
  appData.buildings[bldKey].rooms = (appData.buildings[bldKey].rooms||[]).filter(r => r.id !== roomId);
  await saveData();
  updateHeroStats();
  if (currentDetailKey === bldKey) showDetail(bldKey); else renderAdmin();
  showToast("Room deleted", "info");
}

async function deleteTeacher(bldKey, teacherId) {
  appData.buildings[bldKey].teachers = (appData.buildings[bldKey].teachers||[]).filter(t => t.id !== teacherId);
  await saveData();
  updateHeroStats();
  if (currentDetailKey === bldKey) showDetail(bldKey); else renderAdmin();
  showToast("Staff member deleted", "info");
}

// ─── MODAL HELPERS ───────────────────────────────────
function openModal(id) {
  closeModal();
  document.getElementById(id).classList.add("open");
  document.getElementById("modalOverlay").classList.add("open");
  if (id === "navModal") setTimeout(() => { if(navMap) navMap.invalidateSize(); }, 250);
}

function closeModal() {
  document.querySelectorAll(".modal").forEach(m => m.classList.remove("open"));
  document.getElementById("modalOverlay").classList.remove("open");
}

// ─── TOAST ───────────────────────────────────────────
let toastTimer = null;
function showToast(msg, type = "info") {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.className   = `toast show ${type}`;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 3200);
}

// ─── UTILITIES ───────────────────────────────────────
function uid()        { return "id-" + Math.random().toString(36).slice(2,9); }
function capitalize(s){ return s ? s.charAt(0).toUpperCase() + s.slice(1) : ""; }
function escStr(s)    { return s.replace(/'/g,"\\'").replace(/"/g,"&quot;"); }
function highlight(text, query) {
  if (!text||!query) return text||"";
  const esc = query.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");
  return text.replace(new RegExp(`(${esc})`,"gi"),"<mark style='background:#fef08a;border-radius:2px;padding:0 1px'>$1</mark>");
}
function hex2rgba(hex, alpha) {
  try {
    const r = parseInt(hex.slice(1,3),16);
    const g = parseInt(hex.slice(3,5),16);
    const b = parseInt(hex.slice(5,7),16);
    return `rgba(${r},${g},${b},${alpha})`;
  } catch { return `rgba(37,99,235,${alpha})`; }
}

// ─── INIT ────────────────────────────────────────────
async function init() {
  initFirebase();
  await loadData();

  // Restore admin session
  if (sessionStorage.getItem("campusAdminLoggedIn") === "true") {
    isAdminLoggedIn = true;
    document.getElementById("logoutBtn").style.display = "flex";
  }

  renderHome();
  updateHeroStats();
  applyHeroImage();
}

init();
