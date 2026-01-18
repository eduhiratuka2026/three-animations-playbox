export const socket = io("http://localhost:3000");

export function sendMoveIntent(dx, dz, facing) {
	socket.emit('player:move', { dx, dz, facing });
}
