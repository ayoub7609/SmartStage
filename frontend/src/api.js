const BASE = import.meta.env.VITE_API_URL ?? 'http://localhost:3000';

async function request(path, options = {}) {
  const res = await fetch(`${BASE}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });

  if (!res.ok) {
    let message = 'Le serveur a renvoyé une erreur.';
    try {
      const body = await res.json();
      message = Array.isArray(body.message) ? body.message.join(', ') : body.message || message;
    } catch {
      /* corps non JSON */
    }
    throw new Error(message);
  }
  return res.json();
}

// Étape 1 du workflow : GET /stages
export const getStages = () => request('/stages');
export const createStage = (data) => request('/stages', { method: 'POST', body: JSON.stringify(data) });
export const updateStage = (id, data) => request(`/stages/${id}`, { method: 'PATCH', body: JSON.stringify(data) });
export const deleteStage = (id) => request(`/stages/${id}`, { method: 'DELETE' });
