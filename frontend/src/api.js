export async function fetchGates() {
  const res = await fetch('/api/gates');
  if (!res.ok) throw new Error('Failed to load gates');
  return res.json();
}

export async function sendChatMessage(message) {
  const res = await fetch('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message }),
  });
  if (!res.ok) throw new Error('Assistant request failed');
  return res.json();
}
