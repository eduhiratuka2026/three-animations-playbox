import { AnimationSystem } from "../systems/AnimationSystem.class.js";
import { WalkAnimation } from "./class/WalkAnimation.class.js";
import { Directions } from "../core/directions.class.js";

import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.158/build/three.module.js";
const loader = new THREE.TextureLoader();

export const textures = {};
for (const dir of Directions.getList()) {
  const idle = loader.load(`assets/player/${dir}/${dir}-idle.png`);
  const right01 = loader.load(`assets/player/${dir}/${dir}-step-right-01.png`);
  const right02 = loader.load(`assets/player/${dir}/${dir}-step-right-02.png`);
  const left01 = loader.load(`assets/player/${dir}/${dir}-step-left-01.png`);
  const left02 = loader.load(`assets/player/${dir}/${dir}-step-left-02.png`);

  let frames = [];
  if (dir == Directions.FRONT || dir == Directions.BACK) {
    const tempFrames = [
      right01,
      right02,
      right01,
      idle,
      left01,
      left02,
      left01,
      idle,
    ];
    frames = frames.concat(...tempFrames);
  } else if (dir == Directions.RIGHT || dir == Directions.LEFT) {
    const tempFrames = [right01, right02, idle, left01, left02, idle];
    frames = frames.concat(...tempFrames);
  }

  textures[dir] = {
    idle,
    frames,
  };
}

export const moveAnimation = new AnimationSystem([
  new WalkAnimation({
    direction: Directions.FRONT,
    frames: textures[Directions.FRONT]["frames"],
    idle: textures[Directions.FRONT]["idle"],
  }),
  new WalkAnimation({
    direction: Directions.BACK,
    frames: textures[Directions.BACK]["frames"],
    idle: textures[Directions.BACK]["idle"],
  }),
  new WalkAnimation({
    direction: Directions.RIGHT,
    frames: textures[Directions.RIGHT]["frames"],
    idle: textures[Directions.RIGHT]["idle"],
  }),
  new WalkAnimation({
    direction: Directions.LEFT,
    frames: textures[Directions.LEFT]["frames"],
    idle: textures[Directions.LEFT]["idle"],
  }),
]);
