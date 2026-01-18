import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.158/build/three.module.js';
import { scene } from '../../scripts/core/scene.js';

export class PlayerRenderer {
	constructor() {
		const loader = new THREE.TextureLoader();

		this.textures = {
			front: loader.load('assets/player/front/front-idle.png'),
			back: loader.load('assets/player/back/back-idle.png'),
			left: loader.load('assets/player/left/left-idle.png'),
			right: loader.load('assets/player/right/right-idle.png'),
		};

		this.material = new THREE.SpriteMaterial({
			map: this.textures.front,
			transparent: true,
		});

		this.sprite = new THREE.Sprite(this.material);
		this.sprite.scale.set(1, 1.5, 1); // ajuste fino aqui
		this.sprite.position.y = 0.75;
		scene.add(this.sprite);
	}

	update(model) {
		// posição suave
		this.sprite.position.x = model.visualPosition.x;
		this.sprite.position.z = model.visualPosition.z;

		// direção
		const tex = this.textures[model.facing];
		if (tex && this.material.map !== tex) {
			this.material.map = tex;
			this.material.needsUpdate = true;
		}
	}
}
