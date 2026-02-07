/* =========================================================
   Eye-Tracking (WebGazer) + Heatmap (heatmap.js)
   - Captura puntos de mirada 30–60s (por defecto 60s)
   - Si WebGazer no entrega puntos, usa fallback con mouse
   - Genera mapa de calor superpuesto
   - Descarga JSON de puntos
   ========================================================= */

let gazePoints = []; // {x, y, value}
let isRecording = false;
let startedAt = 0;
let timerId = null;
let kpiTickId = null;

// Fallback
let mouseFallbackOn = false;

const statusEl = document.getElementById("status");
const kpiTimeEl = document.getElementById("kpiTime");
const kpiPointsEl = document.getElementById("kpiPoints");

const btnStart = document.getElementById("btnStart");
const btnStop = document.getElementById("btnStop");
const btnHeatmap = document.getElementById("btnHeatmap");
const btnDownload = document.getElementById("btnDownload");
const btnClear = document.getElementById("btnClear");

const btnRegister = document.getElementById("btnRegister");

const heatmapContainer = document.getElementById("heatmapContainer");
const heatmapInstance = h337.create({
  container: heatmapContainer,
  radius: 40,
  blur: 0.85
});

// ----- Helpers -----
function setStatus(msg) {
  statusEl.textContent = msg;
}
function updateKPIs() {
  const elapsed = isRecording ? Math.round((performance.now() - startedAt) / 1000) : 0;
  kpiTimeEl.textContent = `${elapsed}s`;
  kpiPointsEl.textContent = `${gazePoints.length}`;
}
function clamp(n, min, max) {
  return Math.max(min, Math.min(max, n));
}

function addGazePoint(x, y) {
  // Evita datos fuera de pantalla y reduce ruido básico
  const cx = clamp(Math.round(x), 0, window.innerWidth);
  const cy = clamp(Math.round(y), 0, window.innerHeight);
  gazePoints.push({ x: cx, y: cy, value: 1 });
}

// ----- WebGazer setup -----
function initWebGazer() {
  if (typeof webgazer === "undefined") {
    setStatus("WebGazer no cargó. Revisa tu conexión/ CDN.");
    return;
  }

  webgazer.setGazeListener((data) => {
    if (!data) return;
    if (isRecording) addGazePoint(data.x, data.y);
  });

  // Mostrar preview/puntos para que veas que está funcionando
  webgazer.showVideoPreview(true);
  webgazer.showPredictionPoints(true);
  webgazer.applyKalmanFilter(true);

  webgazer.begin();

  window.addEventListener("beforeunload", () => {
    try { webgazer.end(); } catch (e) {}
  });

  setStatus("Permite la cámara y calibra mirando la pantalla.");
}

function enableMouseFallback() {
  if (mouseFallbackOn) return;
  mouseFallbackOn = true;

  window.addEventListener("mousemove", (e) => {
    if (!isRecording) return;
    addGazePoint(e.clientX, e.clientY);
  });

  setStatus("WebGazer no entrega puntos. Usando fallback con mouse para el heatmap.");
}

function startRecording(durationSeconds = 60) {
  if (isRecording) return;
  isRecording = true;
  startedAt = performance.now();
  setStatus(`Capturando (${durationSeconds}s)... realiza la tarea.`);
  btnStart.disabled = true;
  btnStop.disabled = false;
  btnHeatmap.disabled = true;
  btnDownload.disabled = true;

  // KPIs
  if (kpiTickId) clearInterval(kpiTickId);
  kpiTickId = setInterval(updateKPIs, 500);

  // Si en 4s no hay puntos, activa fallback con mouse
  setTimeout(() => {
    if (isRecording && gazePoints.length === 0) enableMouseFallback();
  }, 4000);

  // Auto-stop
  if (timerId) clearTimeout(timerId);
  timerId = setTimeout(() => stopRecording(true), durationSeconds * 1000);
}

function stopRecording(auto = false) {
  if (!isRecording) return;
  isRecording = false;

  if (timerId) clearTimeout(timerId);
  timerId = null;

  if (kpiTickId) clearInterval(kpiTickId);
  kpiTickId = null;

  updateKPIs();

  btnStart.disabled = false;
  btnStop.disabled = true;

  // Habilitar heatmap con cualquier cantidad de datos
  btnHeatmap.disabled = gazePoints.length === 0;
  btnDownload.disabled = gazePoints.length === 0;

  setStatus(auto ? "Captura finalizada. Genera el mapa." : "Captura detenida. Genera el mapa.");
}

function generateHeatmap() {
  if (gazePoints.length === 0) return;

  heatmapInstance.setData({
    max: 6,
    data: gazePoints
  });

  setStatus("Mapa de calor generado (superpuesto).");
}

function downloadJSON() {
  const payload = {
    task: "Encuentra y haz clic en el botón Registrarse",
    capturedAt: new Date().toISOString(),
    points: gazePoints
  };

  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "gaze_points.json";
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);

  setStatus("JSON descargado.");
}

function clearAll() {
  gazePoints = [];
  heatmapInstance.setData({ max: 1, data: [] });
  updateKPIs();

  btnHeatmap.disabled = true;
  btnDownload.disabled = true;

  setStatus("Datos limpiados.");
}

// ----- UX: registrar clic en CTA -----
btnRegister.addEventListener("click", () => {
  setStatus("CTA clickeado: 'Registrarse'. Puedes detener y generar el mapa.");
});

// ----- Buttons -----
btnStart.addEventListener("click", () => startRecording(60));
btnStop.addEventListener("click", () => stopRecording(false));
btnHeatmap.addEventListener("click", generateHeatmap);
btnDownload.addEventListener("click", downloadJSON);
btnClear.addEventListener("click", clearAll);

// Init on load
window.addEventListener("load", () => {
  initWebGazer();
  updateKPIs();
});
