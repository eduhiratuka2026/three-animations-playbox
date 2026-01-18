import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.158/build/three.module.js";

const clock = new THREE.Clock();

export function startLoop(update) {
  function animate() {
    requestAnimationFrame(animate);
    update(clock.getDelta() * 1000);
  }
  animate();
}
