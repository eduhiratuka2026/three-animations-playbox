export const PLAYER_SIZE = 1.6;
export const HALF_PLAYER = PLAYER_SIZE / 2;

export const MAP_SIZE = 20;
export const HALF_MAP = MAP_SIZE / 2;

export class NetworkTranslator {
	convertToGrid(x, z) {
		const worldX = 20 / 2 + x;
		const worldZ = 20 / 2 + z;

		return {
			x: worldX,
			z: worldZ,
		};
	}

	convertToFlow(x, z) {
		const flowX = x - HALF_MAP;
		const flowZ = z - HALF_MAP;
		return {
			x: flowX,
			z: flowZ,
		};
	}
}
