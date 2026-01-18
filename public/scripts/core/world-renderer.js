import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.158/build/three.module.js';
import { scene } from './scene.js';
import { NetworkTranslator } from '../../network/NetworkTranslator.js';

export class WorldRenderer {
	constructor() {
		this.meshes = new Map();
		this.translator = new NetworkTranslator();
	}

	update(objects) {
		for (const obj of objects) {
			if (!this.meshes.has(obj.id)) {
				const meshes = this.createMeshesForObject(obj);
				this.meshes.set(obj.id, meshes);

				for (const mesh of meshes) {
					scene.add(mesh);
				}
			}

			const meshes = this.meshes.get(obj.id);

			obj.tiles.forEach((tile, index) => {
				const mesh = meshes[index];
				const worldPos = this.translator.convertToFlow(tile.x, tile.z);

				mesh.position.set(
					worldPos.x,
					mesh.userData.height / 2,
					worldPos.z,
				);
			});
		}
	}

	createMeshesForObject(obj) {
		const meshes = [];

		for (const tile of obj.tiles) {
			const mesh = this.createSingleTileMesh(obj);
			meshes.push(mesh);
		}

		return meshes;
	}

	createSingleTileMesh(obj) {
		let color = 0x888888;
		let height = 1;

		if (obj.type === 'tree') {
			color = 0x228833;
			height = 2;
		}

		if (obj.type === 'rock') {
			color = 0x777777;
			height = 1;
		}

		if (obj.type === 'house') {
			color = 0x8b5a2b; // marrom
			height = 2.5;
		}

		const geometry = new THREE.BoxGeometry(1, height, 1);
		const material = new THREE.MeshBasicMaterial({ color });
		const mesh = new THREE.Mesh(geometry, material);

		mesh.userData.height = height;

		return mesh;
	}
}
