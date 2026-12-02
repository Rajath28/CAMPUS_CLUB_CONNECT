const base = import.meta.env.VITE_API_URL || '';
async function request(path, options = {}) {
  const response = await fetch(`${base}/api${path}`, {
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.message || 'Request failed');
  return data;
}
export const getClubs = () => request('/clubs');
export const getEvents = () => request('/events');
export const createEvent = data => request('/events', { method: 'POST', body: JSON.stringify(data) });
export const sendCollaboration = data => request('/collaborations', { method: 'POST', body: JSON.stringify(data) });
