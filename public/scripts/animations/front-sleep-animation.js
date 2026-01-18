import { AnimationSystem } from "../systems/AnimationSystem.class.js";
import { SleepAnimation } from "./class/SleepAnimation.class.js";

import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.158/build/three.module.js";
const loader = new THREE.TextureLoader();

const frontSleepFrames = [
  loader.load("assets/player/front/front-sleep-01.png"),
  loader.load("assets/player/front/front-sleep-02.png"),
  loader.load("assets/player/front/front-sleep-01.png"),
];

frontSleepFrames.forEach((t) => {
  t.magFilter = THREE.NearestFilter;
  t.minFilter = THREE.NearestFilter;
});

export const frontSleepAnimation = new AnimationSystem([
  new SleepAnimation(frontSleepFrames),
]);
