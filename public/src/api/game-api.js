const API_URL = 'http://localhost:3000/game';

let lastSent = 0;
const SEND_INTERVAL = 100; // ms

export async function fetchGameState() {
  try {
    const res = await fetch(`${API_URL}/state`);
    return await res.json();
  } catch (e) {
    console.warn('Failed to fetch game state');
    return null;
  }
}

export async function sendPlayerUpdate(player) {
	console.log("Atualizando");
	const now = performance.now();
	if (now - lastSent < SEND_INTERVAL) return;

	lastSent = now;

	try {
		await fetch(`${API_URL}/player`, {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({
				x: player.player.position.x,
				z: player.player.position.z,
				facing: player.facing,
			}),
		});
	} catch (err) {
		console.warn('Backend offline');
	}
}
