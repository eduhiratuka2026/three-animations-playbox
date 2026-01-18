import { Camera } from './scripts/core/camera.class.js';
import { Renderer } from './scripts/core/renderer.class.js';
import { Tiles } from './scripts/entities/tiles.class.js';
import { Player } from './scripts/entities/player.class.js';
import { startLoop } from './scripts/core/loop.js';
import {
	ASSETS_TILE_GRASS,
	ASSETS_TILE_SAND,
} from './scripts/systems/const.js';
import { scene } from './scripts/core/scene.js';

import { InputController } from './input/InputController.js';
import { NetworkController } from './network/NetworkController.js';
import { socket } from './network/socket.js';
import { MovementSystem } from './systems/MovementSystem.js';
import { WorldRenderer } from './scripts/core/world-renderer.js';

const input = new InputController();
const network = new NetworkController(socket);
const movementSystem = new MovementSystem(input, network);
const worldRenderer = new WorldRenderer();

import { PlayerModel } from './src/Player/PlayerModel.js';
import { PlayerMovement } from './src/Player/PlayerMovement.js';
import { PlayerRenderer } from './src/Player/PlayerRenderer.js';
import { PlayerController } from './src/Player/PlayerController.js';

const tiles = new Tiles({
	grass: ASSETS_TILE_GRASS,
	sand: ASSETS_TILE_SAND,
});
// const player = new Player(movementSystem);
const camera = new Camera();
const renderer = new Renderer();

const pModel = new PlayerModel();
const pMovement = new PlayerMovement(pModel, 1, 0.05);
const pRenderer = new PlayerRenderer();
const pController = new PlayerController(socket, pModel);

network.onGameState((state) => {
	pMovement.setLogicalTile(state.player.position.x, state.player.position.z);
	// pController.move(state.player.position.x, state.player.position.z);
	pController.unlock();

	// player.applyState(state.player);
	worldRenderer.update(state.objects);
});

startLoop((delta) => {
	console.log(pModel.facing);
	// player.updateAnimations(delta);

	pMovement.update(delta);
	pRenderer.update(pModel);

	movementSystem.update(delta);
	camera.updateCamera(pMovement);
	renderer.renderizar(camera);
});
