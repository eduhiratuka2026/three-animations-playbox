export class PlayerVisual {
	constructor(scene) {
		this.loader = new THREE.TextureLoader();

		this.textures = {
			front: this.loader.load('assets/player/front/front-idle.png'),
			back: this.loader.load('assets/player/back/back-idle.png'),
			left: this.loader.load('assets/player/left/left-idle.png'),
			right: this.loader.load('assets/player/right/right-idle.png'),
		};

		const material = new THREE.SpriteMaterial({
			map: this.textures.front,
			transparent: true,
		});

		this.sprite = new THREE.Sprite(material);
		this.sprite.scale.set(1, 1.5, 1); // ajuste fino aqui

		scene.add(this.sprite);
	}

	setPosition(x, z) {
		this.sprite.position.set(x, 0.75, z);
	}

	setFacing(direction) {
		const texture = this.textures[direction];
		if (!texture) return;

		this.sprite.material.map = texture;
		this.sprite.material.needsUpdate = true;
	}
}
