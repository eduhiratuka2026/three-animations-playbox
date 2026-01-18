export class InputController {
	constructor() {
		this.state = {
			up: false,
			down: false,
			left: false,
			right: false,
		};

		window.addEventListener('keydown', (e) => this.onKeyDown(e));
		window.addEventListener('keyup', (e) => this.onKeyUp(e));
	}

	onKeyDown(e) {
		if (e.key === 'w' || e.key === "ArrowUp") this.state.up = true;
		if (e.key === 's' || e.key === "ArrowDown") this.state.down = true;
		if (e.key === 'a' || e.key === "ArrowLeft") this.state.left = true;
		if (e.key === 'd' || e.key === "ArrowRight") this.state.right = true;
	}

	onKeyUp(e) {
		if (e.key === 'w' || e.key === "ArrowUp") this.state.up = false;
		if (e.key === 's' || e.key === "ArrowDown") this.state.down = false;
		if (e.key === 'a' || e.key === "ArrowLeft") this.state.left = false;
		if (e.key === 'd' || e.key === "ArrowRight") this.state.right = false;
	}

	getState() {
		return this.state;
	}
}
