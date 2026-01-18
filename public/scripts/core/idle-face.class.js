import { Directions } from "../../constants/Directions.js";
import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.158/build/three.module.js";

export class IdleFace {
  static front;
  static back;
  static right;
  static left;

  static inicializar() {
    const loader = new THREE.TextureLoader();
    IdleFace.front = loader.load(
      `assets/player/${Directions.FRONT}/${Directions.FRONT}-idle.png`,
    );
    IdleFace.back = loader.load(
      `assets/player/${Directions.BACK}/${Directions.BACK}-idle.png`,
    );
    IdleFace.right = loader.load(
      `assets/player/${Directions.RIGHT}/${Directions.RIGHT}-idle.png`,
    );
    IdleFace.left = loader.load(
      `assets/player/${Directions.LEFT}/${Directions.LEFT}-idle.png`,
    );
  }
}
