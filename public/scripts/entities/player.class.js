import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.158/build/three.module.js';
import { scene } from '../core/scene.js';
import {
	MAP_LIMIT,
	HALF_MAP,
	HALF_PLAYER,
	PLAYER_SPEED,
} from '../systems/const.js';
import { frontSleepAnimation } from '../animations/front-sleep-animation.js';
import { moveAnimation } from '../animations/move-animation.js';
import { IdleFace } from '../core/idle-face.class.js';
import { Directions } from '../../constants/Directions.js';

export class Player {
	constructor(movementSystem) {
		this.movementSystem = movementSystem;
		this.facing = Directions.FRONT;
		this.moving = this.movementSystem.isPlayerMoving();

		IdleFace.inicializar();
		this.loadScene();
	}

	loadScene() {
		this.player = new THREE.Sprite(
			new THREE.SpriteMaterial({
				map: IdleFace[Directions.FRONT],
				transparent: true,
			}),
		);
		this.player.scale.set(2, 3, 1);
		this.player.position.set(0, 0.75, 0);
		scene.add(this.player);
	}

	applyState(player) {
		this.player.position.x = player.x;
		this.player.position.z = player.z;
		this.updateFacing(player.facing);
	}

	getPosition() {
		return this.player.position;
	}

	updateFacing(direction) {
		if (this.facing != direction) {
			this.player.material.map = IdleFace[direction];
			this.player.material.needsUpdate = true;
			this.facing = direction;
		}
	}

	updateAnimations(delta) {
		this.moving = this.movementSystem.isPlayerMoving();
		moveAnimation.update(delta, this);
		frontSleepAnimation.update(delta, this);
	}
}
