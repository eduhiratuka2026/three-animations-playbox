import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.158/build/three.module.js";

export class Camera {
  constructor() {
    this.camera = new THREE.PerspectiveCamera(
      45,
      window.innerWidth / window.innerHeight,
      0.1,
      1000,
    );

    this.camera.position.set(0, 15, 10);
  }

  updateCamera(player) {
    this.camera.position.x = player.model.visualPosition.x;
    this.camera.position.z = player.model.visualPosition.z + 10;
    this.camera.position.y = 15;

    this.camera.lookAt(player.model.visualPosition.x, 0, player.model.visualPosition.z);
  }

  getCamera() {
    return this.camera;
  }
}
