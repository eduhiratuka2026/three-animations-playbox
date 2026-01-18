import { NetworkTranslator } from "./NetworkTranslator.js";

export class NetworkController {
	constructor(socket) {
		this.socket = socket;
		this.translator = new NetworkTranslator();
	}

	sendMove(dx, dz, facing) {
		this.socket.emit('player:move', { dx, dz, facing})
	}

	onGameState(callback) {
		this.socket.on('game:state', (state) => {
			const flow = this.translator.convertToFlow(state.player.position.x, state.player.position.z);
			state.player.position = flow;
			callback(state);
		});
	}
}
