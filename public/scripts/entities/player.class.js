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
import { sendPlayerUpdate, fetchGameState } from '../../src/api/game-api.js';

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
		console.log(x);
		console.log(z);
		console.log(facing);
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

	async syncFromServer() {
		const state = await fetchGameState();
		if (!state) return;

		this.player.position.x = state.player.x;
		this.player.position.z = state.player.z;
		this.updateFacing(state.player.facing);
	}

	updatePlayer(delta) {
		this.moving = false;
		console.log(this.facing);

		input.isDown(() => {
			this.player.position.z += PLAYER_SPEED;
			this.updateFacing(Directions.FRONT);
			sendPlayerUpdate(this);
			this.moving = true;
		});

		input.isUp(() => {
			this.player.position.z -= PLAYER_SPEED;
			this.updateFacing(Directions.BACK);
			sendPlayerUpdate(this);
			this.moving = true;
		});

		input.isLeft(() => {
			this.player.position.x -= PLAYER_SPEED;
			this.updateFacing(Directions.LEFT);
			sendPlayerUpdate(this);
			this.moving = true;
		});

		input.isRight(() => {
			this.player.position.x += PLAYER_SPEED;
			this.updateFacing(Directions.RIGHT);
			sendPlayerUpdate(this);
			this.moving = true;
		});

		const limit = HALF_MAP - HALF_PLAYER;
		this.player.position.x = Math.max(
			-MAP_LIMIT,
			Math.min(MAP_LIMIT, this.player.position.x),
		);
		this.player.position.z = Math.max(
			-MAP_LIMIT,
			Math.min(MAP_LIMIT, this.player.position.z),
		);

		moveAnimation.update(delta, this);
		frontSleepAnimation.update(delta, this);
	}
}
