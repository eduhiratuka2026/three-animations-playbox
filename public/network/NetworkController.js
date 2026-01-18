export class NetworkController {
	constructor(socket) {
		this.socket = socket;
	}

	sendMove(dx, dz, facing) {
		this.socket.emit('player:move', { dx, dz, facing });
	}

	onGameState(callback) {
		this.socket.on('game:state', callback);
	}
}
