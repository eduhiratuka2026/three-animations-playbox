import { Camera } from './scripts/core/camera.class.js';
import { Renderer } from './scripts/core/renderer.class.js';
import { Tiles } from './scripts/entities/tiles.class.js';
import { Player } from './scripts/entities/player.class.js';
import { Input } from './scripts/core/input.class.js';
import { startLoop } from './scripts/core/loop.js';
import {
	ASSETS_TILE_GRASS,
	ASSETS_TILE_SAND,
} from './scripts/systems/const.js';

export const input = new Input();
const tiles = new Tiles({
	grass: ASSETS_TILE_GRASS,
	sand: ASSETS_TILE_SAND,
});
const player = new Player();
const camera = new Camera();
const renderer = new Renderer();

let syncTimer = 0;

import { socket } from './network/socket.js';

socket.on('game:state', (state) => player.updatePosition(state.player.x, state.player.z, state.player.facing));

startLoop((delta) => {
	syncTimer += delta;

	player.updatePlayer(delta);
	if (syncTimer > 0.3) {
		player.syncFromServer();
		syncTimer = 0;
	}

	camera.updateCamera(player);
	renderer.renderizar(camera);
});
