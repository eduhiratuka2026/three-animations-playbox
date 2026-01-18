import { Directions } from "../../constants/Directions.js"

export class PlayerModel {
	constructor() {
		// Tile vindo do backend
		this.logicalTile = {
			x: 0,
			z: 0,
		};

		// Posição renderizada (suave)
		this.visualPosition = {
			x: 0,
			z: 0,
		};

		// Para onde o visual deve ir
		this.targetPosition = {
			x: 0,
			z: 0,
		};

		this.isMoving = false;
		this.facing = Directions.FRONT;
	}
}
