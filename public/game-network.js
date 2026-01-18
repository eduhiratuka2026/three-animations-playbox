import { socket } from '../server';

export function sendMoveIntent(dx, dz, facing) {
	socket.emit('player:move', { dx, dz, facing });
}
