export class PlayerController {
	constructor(socket, model) {
		this.socket = socket;
		this.model = model;
		this.inputLocked = false;
	}

	move(dx, dz) {
		console.log("move");
		if (this.inputLocked) return;

		this.inputLocked = true;

		if (dx === 1) this.model.facing = 'right';
		else if (dx === -1) this.model.facing = 'left';
		else if (dz === 1) this.model.facing = 'front';
		else if (dz === -1) this.model.facing = 'back';

		this.socket.emit('player:move', { dx, dz });
	}

	unlock() {
		this.inputLocked = false;
	}
}
