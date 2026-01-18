import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.158/build/three.module.js";
import { scene } from "../core/scene.js";
import {
  TILE_SIZE,
  HALF_MAP,
  MAP_SIZE,
  SAND_START,
  SAND_END,
} from "../systems/const.js";

export class Tiles {
  constructor(assets) {
    this.assets = assets;
    this.textures = this.loadTextures();

    this.loadScene();
  }

  /**
   * Carrega o mapa dos tiles
   */
  loadTextures() {
    const loader = new THREE.TextureLoader();
    const grassTexture = loader.load(this.assets.grass);
    const sandTexture = loader.load(this.assets.sand);
    [grassTexture, sandTexture].forEach((texture) => {
      texture.magFilter = THREE.NearestFilter;
      texture.minFilter = THREE.NearestFilter;
      texture.wrapS = THREE.ClampToEdgeWrapping;
      texture.wrapT = THREE.ClampToEdgeWrapping;
    });
    const grassMaterial = new THREE.MeshStandardMaterial({ map: grassTexture });
    const sandMaterial = new THREE.MeshStandardMaterial({ map: sandTexture });

    return {
      grass: grassMaterial,
      sand: sandMaterial,
    };
  }

  /**
   * Adiciona o mapa no cenário
   */
  loadScene() {
    const tileGeometry = new THREE.PlaneGeometry(TILE_SIZE, TILE_SIZE);
    const mapGroup = new THREE.Group();
    for (let z = 0; z < MAP_SIZE; z++) {
      for (let x = 0; x < MAP_SIZE; x++) {
        const isSand =
          x >= SAND_START && x < SAND_END && z >= SAND_START && z < SAND_END;

        const tile = new THREE.Mesh(
          tileGeometry,
          isSand ? this.textures.sand : this.textures.grass,
        );

        tile.rotation.x = -Math.PI / 2;
        tile.position.set(
          x * TILE_SIZE - HALF_MAP + TILE_SIZE / 2,
          0,
          z * TILE_SIZE - HALF_MAP + TILE_SIZE / 2,
        );

        mapGroup.add(tile);
      }
    }

    scene.add(mapGroup);
  }
}
