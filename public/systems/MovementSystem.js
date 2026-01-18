import { Directions } from '../constants/Directions.js';

export class MovementSystem {
	constructor(inputController, networkController) {
		this.input = inputController;
		this.network = networkController;

		this.timer = 0;
		this.NETWORK_TICK = 0.1;

		this.isMoving = false;
	}

	update(delta) {
		this.timer += delta;
		if (this.timer < this.NETWORK_TICK) return;

		const input = this.input.getState();

		let dx = 0;
		let dz = 0;
		let facing = null;

		if (input.up) {
			dz = -1;
			facing = Directions.BACK;
		} else if (input.down) {
			dz = 1;
			facing = Directions.FRONT;
		} else if (input.left) {
			dx = -1;
			facing = Directions.LEFT;
		} else if (input.right) {
			dx = 1;
			facing = Directions.RIGHT;
		}

		this.isMoving = dx !== 0 || dz !== 0;

		if (dx !== 0 || dz !== 0) {
			this.network.sendMove(dx, dz, facing);
		}

		this.timer = 0;
	}

	isPlayerMoving() {
		return this.isMoving;
	}
}
