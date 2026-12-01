const rawBase = (import.meta.env.VITE_API_URL || "https://proyecto-sdd.onrender.com/api/v1").replace(/\/+$/, "");
const API_BASE = rawBase.endsWith("/api/v1") ? rawBase : `${rawBase}/api/v1`;

export async function fetchModelInfo() {
  const res = await fetch(`${API_BASE}/model-info`);
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.detail || `Error HTTP ${res.status} al cargar el modelo.`);
  }
  return res.json();
}

export async function predictPerformance(payload) {
  const res = await fetch(`${API_BASE}/predict`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    const msg = Array.isArray(err.detail) ? err.detail[0]?.msg : err.detail;
    throw new Error(msg || `Error HTTP ${res.status} al procesar la predicción.`);
  }
  return res.json();
}