import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.158/build/three.module.js";
import { scene } from "../core/scene.js";

export class Renderer {
  constructor() {
    this.renderer = new THREE.WebGLRenderer({ antialias: false });
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setPixelRatio(window.devicePixelRatio);
    document.body.appendChild(this.renderer.domElement);
  }

  renderizar(camera) {
    this.renderer.render(scene, camera.getCamera());
  }
}
