import { Camera } from './scripts/core/camera.class.js';
import { Renderer } from './scripts/core/renderer.class.js';
import { Tiles } from './scripts/entities/tiles.class.js';
import { Player } from './scripts/entities/player.class.js';
import { startLoop } from './scripts/core/loop.js';
import {
	ASSETS_TILE_GRASS,
	ASSETS_TILE_SAND,
} from './scripts/systems/const.js';


import { InputController } from './input/InputController.js';
import { NetworkController } from './network/NetworkController.js';
import { socket } from './network/socket.js';
import { MovementSystem } from './systems/MovementSystem.js';

const input = new InputController();
const network = new NetworkController(socket);
const movementSystem = new MovementSystem(input, network);

const tiles = new Tiles({
	grass: ASSETS_TILE_GRASS,
	sand: ASSETS_TILE_SAND,
});
const player = new Player(movementSystem);
const camera = new Camera();
const renderer = new Renderer();

network.onGameState((state) => {
	player.applyState(state.player);
});

startLoop((delta) => {
	player.updateAnimations(delta);
	movementSystem.update(delta);
	camera.updateCamera(player);
	renderer.renderizar(camera);
});
