const API_BASE = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000/api/v1";

export async function fetchModelInfo() {
  const res = await fetch(`${API_BASE}/model-info`);
  if (!res.ok) throw new Error("No se pudo cargar la información del modelo.");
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
    throw new Error(err.detail?.[0]?.msg || "Error al procesar la predicción.");
  }
  return res.json();
}