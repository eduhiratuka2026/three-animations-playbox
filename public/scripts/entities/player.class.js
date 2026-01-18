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
import { Directions } from '../core/directions.class.js';
import { sendMoveIntent } from '../../network/game-network.js'

/**
 * @TODO O input não deveria vir de main e sim de um lugar mais especifico para ele assim como animations tem seu proprio lugar
 */
import { input } from '../../main.js';

export class Player {
	constructor() {
		this.facing = Directions.FRONT;
		this.moving = false;

		IdleFace.inicializar();
		this.loadScene();
	}

	updatePosition(x, z, facing) {
		this.player.position.x = x;
		this.player.position.z = z;
		this.updateFacing(facing)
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

	updatePlayer(delta) {
		this.moving = false;

		input.isDown(() => {
			sendMoveIntent(0, 1, Directions.FRONT);
			this.moving = true;
		});

		input.isUp(() => {
			sendMoveIntent(0, -1, Directions.BACK);
			this.moving = true;
		});

		input.isLeft(() => {
			sendMoveIntent(-1, 0, Directions.LEFT);
			this.moving = true;
		});

		input.isRight(() => {
			sendMoveIntent(1, 0, Directions.RIGHT);
			this.moving = true;
		});

		moveAnimation.update(delta, this);
		frontSleepAnimation.update(delta, this);
	}
}
