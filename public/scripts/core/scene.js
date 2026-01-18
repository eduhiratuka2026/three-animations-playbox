import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.158/build/three.module.js";

export const scene = new THREE.Scene();
scene.background = new THREE.Color(0x87ceeb);

const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
directionalLight.position.set(10, 20, 10);
scene.add(directionalLight);

const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
scene.add(ambientLight);
