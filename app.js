/*
 * app.js
 * Interactive logic and AI Playlist Simulator for Spotify SWOT Dashboard
 */

// Track Database
const mockSongs = [
  // Focus tracks
  { title: "Deep Focus Ambient", artist: "Holographic Vibe", mood: "focused", activity: "study", weather: "rainy", time: "night", energy: 20, tempo: "72 BPM", acoustic: 95, duration: "3:42" },
  { title: "Acoustic Concentration", artist: "Luna Trails", mood: "focused", activity: "study", weather: "sunny", time: "morning", energy: 35, tempo: "88 BPM", acoustic: 88, duration: "2:58" },
  { title: "Neo-Classical Study", artist: "Oliver Vance", mood: "focused", activity: "study", weather: "cloudy", time: "afternoon", energy: 25, tempo: "80 BPM", acoustic: 92, duration: "4:15" },
  { title: "Lo-Fi Focus Beat", artist: "Chill Hop Collective", mood: "focused", activity: "study", weather: "rainy", time: "evening", energy: 30, tempo: "85 BPM", acoustic: 78, duration: "3:10" },
  { title: "Synaptic Circuits", artist: "System Node", mood: "focused", activity: "study", weather: "sunny", time: "afternoon", energy: 45, tempo: "96 BPM", acoustic: 25, duration: "5:04" },
  
  // Energetic tracks
  { title: "Neon Grid Runner", artist: "Hyperion Drive", mood: "energetic", activity: "workout", weather: "sunny", time: "afternoon", energy: 90, tempo: "128 BPM", acoustic: 5, duration: "3:55" },
  { title: "Power Surge", artist: "Apex Hunter", mood: "energetic", activity: "workout", weather: "sunny", time: "morning", energy: 95, tempo: "135 BPM", acoustic: 2, duration: "3:12" },
  { title: "Metropolis Chase", artist: "Vector Glide", mood: "energetic", activity: "commute", weather: "cloudy", time: "evening", energy: 85, tempo: "124 BPM", acoustic: 12, duration: "4:20" },
  { title: "Bassline Ignition", artist: "Sub Zero Project", mood: "energetic", activity: "workout", weather: "snowy", time: "night", energy: 98, tempo: "142 BPM", acoustic: 1, duration: "3:38" },
  { title: "Cybernetic Pulse", artist: "Terminal Velocity", mood: "energetic", activity: "workout", weather: "rainy", time: "evening", energy: 88, tempo: "130 BPM", acoustic: 8, duration: "4:01" },

  // Chill tracks
  { title: "Morning Dew", artist: "Cedar & Pine", mood: "chill", activity: "relax", weather: "sunny", time: "morning", energy: 30, tempo: "78 BPM", acoustic: 85, duration: "3:24" },
  { title: "Velvet Horizons", artist: "Solitude", mood: "chill", activity: "relax", weather: "cloudy", time: "evening", energy: 25, tempo: "72 BPM", acoustic: 90, duration: "4:32" },
  { title: "Raindrops on Glass", artist: "Lumiere", mood: "chill", activity: "relax", weather: "rainy", time: "night", energy: 15, tempo: "64 BPM", acoustic: 96, duration: "3:50" },
  { title: "Soft Breeze", artist: "Aero", mood: "chill", activity: "commute", weather: "sunny", time: "afternoon", energy: 45, tempo: "92 BPM", acoustic: 60, duration: "3:15" },
  { title: "Cabin Logs", artist: "North Woods", mood: "chill", activity: "relax", weather: "snowy", time: "night", energy: 20, tempo: "70 BPM", acoustic: 92, duration: "4:08" },

  // Happy tracks
  { title: "Sunlight Rays", artist: "The Brightside", mood: "happy", activity: "commute", weather: "sunny", time: "morning", energy: 75, tempo: "115 BPM", acoustic: 45, duration: "2:54" },
  { title: "High-Five!", artist: "Pop Vibes", mood: "happy", activity: "workout", weather: "sunny", time: "afternoon", energy: 80, tempo: "120 BPM", acoustic: 15, duration: "3:05" },
  { title: "Golden Coast Walk", artist: "Pacific Sands", mood: "happy", activity: "relax", weather: "sunny", time: "afternoon", energy: 60, tempo: "105 BPM", acoustic: 35, duration: "3:40" },
  { title: "Summer Bounce", artist: "Club Tropicana", mood: "happy", activity: "commute", weather: "cloudy", time: "afternoon", energy: 78, tempo: "118 BPM", acoustic: 10, duration: "3:18" },
  { title: "Midnight Festival", artist: "Electric Parade", mood: "happy", activity: "commute", weather: "sunny", time: "night", energy: 85, tempo: "125 BPM", acoustic: 5, duration: "4:45" },

  // Melancholic / Rainy tracks
  { title: "Drowning Shadows", artist: "Echo Chambers", mood: "rainy", activity: "relax", weather: "rainy", time: "night", energy: 15, tempo: "60 BPM", acoustic: 90, duration: "4:12" },
  { title: "Echoes of You", artist: "Autumn Winds", mood: "rainy", activity: "relax", weather: "cloudy", time: "evening", energy: 20, tempo: "68 BPM", acoustic: 85, duration: "3:35" },
  { title: "Frozen Lake", artist: "Siberia", mood: "rainy", activity: "study", weather: "snowy", time: "morning", energy: 18, tempo: "70 BPM", acoustic: 93, duration: "4:02" },
  { title: "Behind Closed Doors", artist: "Nostalgia", mood: "rainy", activity: "relax", weather: "rainy", time: "afternoon", energy: 22, tempo: "72 BPM", acoustic: 82, duration: "3:18" },
  { title: "Midnight Soliloquy", artist: "Clara Laurent", mood: "rainy", activity: "study", weather: "rainy", time: "night", energy: 12, tempo: "58 BPM", acoustic: 98, duration: "4:50" }
];

// Simulator State variables
const simState = {
  mood: "focused",
  activity: "study",
  weather: "sunny",
  time: "morning",
  energy: 40
};

// Currently playing track index in simulator output
let currentPlayingTrackIndex = null;

// Initialize on DOM load
document.addEventListener("DOMContentLoaded", () => {
  setupNavigation();
  initSimulator();
});

/* ==========================================================================
   NAVIGATION
   ========================================================================== */
function setupNavigation() {
  const navItems = document.querySelectorAll(".nav-item");
  const pages = document.querySelectorAll(".page");

  navItems.forEach(item => {
    item.addEventListener("click", () => {
      // Deactivate all nav items
      navItems.forEach(nav => nav.classList.remove("active"));
      
      // Activate clicked nav item
      item.classList.add("active");
      
      // Hide all pages
      pages.forEach(page => page.classList.remove("active"));
      
      // Show targeted page
      const targetTab = item.getAttribute("data-tab");
      const targetPage = document.getElementById(targetTab);
      if (targetPage) {
        targetPage.classList.add("active");
      }
      
      // Scroll to top
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });
}

// Support links from other pages
function showSimulatorTab() {
  const simNav = document.getElementById("nav-simulator");
  if (simNav) simNav.click();
}

/* ==========================================================================
   SPOTIFY SWOT ACCORDION INTERACTION
   ========================================================================== */
function toggleSwotItem(element) {
  const isExpanded = element.classList.contains("expanded");
  
  // Collapse sibling items in the same quadrant
  const parentQuadrant = element.closest(".swot-quadrant");
  const siblingItems = parentQuadrant.querySelectorAll(".swot-item");
  siblingItems.forEach(item => item.classList.remove("expanded"));
  
  // Toggle current item
  if (!isExpanded) {
    element.classList.add("expanded");
  }
}

/* ==========================================================================
   COMPETITOR PROFILE TAB ACTION
   ========================================================================== */
function switchCompetitorTab(competitor) {
  const tabs = document.querySelectorAll(".comp-tab");
  const panes = document.querySelectorAll(".comp-content-pane");
  
  // Deactivate tabs
  tabs.forEach(tab => {
    tab.classList.remove("active-apple", "active-youtube");
  });
  
  // Hide all panels
  panes.forEach(pane => pane.classList.remove("active"));
  
  if (competitor === 'apple') {
    tabs[0].classList.add("active-apple");
    document.getElementById("comp-pane-apple").classList.add("active");
  } else if (competitor === 'youtube') {
    tabs[1].classList.add("active-youtube");
    document.getElementById("comp-pane-youtube").classList.add("active");
  }
}

/* ==========================================================================
   FEATURE COMPARISON SEARCH & FILTER
   ========================================================================== */
function filterFeatures() {
  const query = document.getElementById("feature-search").value.toLowerCase();
  const rows = document.querySelectorAll("#feature-matrix-table tbody tr");
  
  rows.forEach(row => {
    const featureName = row.querySelector(".feature-name").textContent.toLowerCase();
    const featureDesc = row.querySelector(".feature-desc").textContent.toLowerCase();
    
    if (featureName.includes(query) || featureDesc.includes(query)) {
      row.style.display = "";
    } else {
      row.style.display = "none";
    }
  });
}

function filterCategory(category) {
  const pills = document.querySelectorAll(".filter-pill");
  pills.forEach(pill => pill.classList.remove("active"));
  
  // Find the clicked pill
  const clickedPill = Array.from(pills).find(pill => 
    category === 'all' ? pill.textContent.includes("All") : pill.textContent.includes("Strategic")
  );
  if (clickedPill) clickedPill.classList.add("active");
  
  const rows = document.querySelectorAll("#feature-matrix-table tbody tr");
  rows.forEach(row => {
    const rowCategory = row.getAttribute("data-category");
    if (category === 'all' || (category === 'gaps' && rowCategory === 'gap')) {
      row.style.display = "";
    } else {
      row.style.display = "none";
    }
  });
}

/* ==========================================================================
   SMART AI PLAYLIST COMPANION SIMULATOR
   ========================================================================== */
function initSimulator() {
  // Read baseline variables from UI (if any)
  updateSliderValue(document.getElementById("energy-slider").value);
  generatePlaylist();
}

function updateSliderValue(value) {
  simState.energy = parseInt(value);
  document.getElementById("energy-slider-val").textContent = value + "%";
  
  // Trigger real-time calculation and playlist scoring adjustment
  generatePlaylist();
}

function updateSimulator(type, value) {
  // Update state variables
  simState[type] = value;
  
  // Update control button visuals
  if (type === 'mood') {
    const buttons = document.querySelectorAll(".mood-btn");
    buttons.forEach(btn => btn.classList.remove("active"));
    const activeBtn = Array.from(buttons).find(btn => btn.getAttribute("data-mood") === value);
    if (activeBtn) activeBtn.classList.add("active");
  } else {
    // Activity, Weather, or Time pills
    const pillGroup = document.getElementById(`${type}-pills`);
    if (pillGroup) {
      const pills = pillGroup.querySelectorAll(".pill-btn");
      pills.forEach(pill => pill.classList.remove("active"));
      const activePill = Array.from(pills).find(pill => pill.getAttribute(`data-${type}`) === value);
      if (activePill) activePill.classList.add("active");
    }
  }
  
  // Recalculate and generate matching playlist
  generatePlaylist();
}

function simTriggerRegen() {
  // Simple rotation effect on BPM indicators to simulate fresh calculations
  const bpmVal = document.getElementById("val-bpm");
  bpmVal.textContent = "Analyzing...";
  
  setTimeout(() => {
    generatePlaylist();
  }, 400);
}

// Scopes and scores songs matching simulator variables
function generatePlaylist() {
  const scoredSongs = mockSongs.map(song => {
    let score = 0;
    
    // 1. Mood matches (+3)
    if (song.mood === simState.mood) score += 3;
    
    // 2. Activity matches (+2)
    if (song.activity === simState.activity) score += 2;
    
    // 3. Weather matches (+1)
    if (song.weather === simState.weather) score += 1;
    
    // 4. Time matches (+1)
    if (song.time === simState.time) score += 1;
    
    // 5. Energy score: Closer energy values score higher (up to +2)
    const energyDiff = Math.abs(song.energy - simState.energy);
    if (energyDiff <= 15) {
      score += 2;
    } else if (energyDiff <= 30) {
      score += 1;
    }
    
    return { song, score };
  });
  
  // Sort by highest score first, fallback to original order
  scoredSongs.sort((a, b) => b.score - a.score);
  
  // Pick top 5 tracks
  const selectedSongs = scoredSongs.slice(0, 5).map(item => item.song);
  
  // Calculate dynamic average metrics for selected songs
  let totalBpm = 0;
  let totalAcoustic = 0;
  
  selectedSongs.forEach(s => {
    totalBpm += parseInt(s.tempo);
    totalAcoustic += s.acoustic;
  });
  
  const avgBpm = Math.round(totalBpm / selectedSongs.length);
  const avgAcoustic = Math.round(totalAcoustic / selectedSongs.length);
  
  // Update playlist title, descriptions based on context combo
  const capitalizedMood = simState.mood.charAt(0).toUpperCase() + simState.mood.slice(1);
  const capitalizedActivity = simState.activity === 'study' ? 'Deep Work' : 
                              simState.activity === 'workout' ? 'Training' :
                              simState.activity === 'commute' ? 'Transit' : 'Rest';
                              
  document.getElementById("sim-playlist-title").textContent = `Adaptive ${capitalizedMood} Space`;
  document.getElementById("sim-playlist-meta").textContent = `Dynamic curation • 5 tracks matching your ${capitalizedActivity} vibe`;
  
  // Update vibe bars
  document.getElementById("val-bpm").textContent = `${avgBpm} BPM`;
  document.getElementById("bar-bpm").style.width = `${Math.min(100, Math.max(10, (avgBpm - 50) * 1.1))}%`;
  
  document.getElementById("val-acoustic").textContent = `${avgAcoustic}%`;
  document.getElementById("bar-acoustic").style.width = `${avgAcoustic}%`;
  
  // Reset active playback on regen
  currentPlayingTrackIndex = null;
  
  // Render playlist UI
  renderPlaylistUI(selectedSongs);
}

function renderPlaylistUI(songs) {
  const container = document.getElementById("playlist-tracks");
  container.innerHTML = "";
  
  songs.forEach((song, idx) => {
    // Determine custom tag based on track metrics
    let songTag = "Smooth";
    if (song.energy > 80) songTag = "High Vibe";
    else if (song.acoustic > 80) songTag = "Organic";
    else if (song.tempo.includes("9") || song.tempo.includes("8")) songTag = "Steady Flow";
    
    const trackRow = document.createElement("div");
    trackRow.className = `track-row ${currentPlayingTrackIndex === idx ? 'playing' : ''}`;
    trackRow.onclick = () => selectPlayTrack(trackRow, idx);
    
    // Get artist abbreviation
    const artistLetter = song.title.charAt(0);
    
    trackRow.innerHTML = `
      <span class="track-number">${idx + 1}</span>
      <div class="track-art-placeholder" style="border-left: 2px solid ${song.energy > 60 ? 'var(--primary)' : 'var(--swot-o)'}">
        ${artistLetter}
      </div>
      <div class="track-info">
        <span class="track-title">${song.title}</span>
        <span class="track-artist">${song.artist}</span>
      </div>
      <div class="track-details">
        <span class="track-tag">${songTag}</span>
        <span class="track-duration">${song.duration}</span>
      </div>
    `;
    
    container.appendChild(trackRow);
  });
}

function selectPlayTrack(rowElement, idx) {
  const tracks = document.querySelectorAll(".track-row");
  tracks.forEach(track => track.classList.remove("playing"));
  
  if (currentPlayingTrackIndex === idx) {
    // If clicking already playing track, toggle off
    currentPlayingTrackIndex = null;
  } else {
    currentPlayingTrackIndex = idx;
    rowElement.classList.add("playing");
  }
}
