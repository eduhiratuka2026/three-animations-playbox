export class PlayerMovement {
	constructor(model, tileSize, speed) {
		this.model = model;
		this.tileSize = tileSize; // ex: 1
		this.speed = speed; // unidades por segundo
	}

	setLogicalTile(tileX, tileZ) {
		this.model.logicalTile.x = tileX;
		this.model.logicalTile.z = tileZ;

		this.model.targetPosition.x = tileX * this.tileSize;
		this.model.targetPosition.z = tileZ * this.tileSize;

		this.model.isMoving = true;
	}

	update(delta) {
		if (!this.model.isMoving) return;

		const step = this.speed * delta;
		if (this.model.visualPosition.x !== this.model.targetPosition.x) {
			const dir =
				this.model.targetPosition.x > this.model.visualPosition.x
					? 1
					: -1;

			this.model.visualPosition.x += dir * step;

			// Evita passar do alvo
			if (
				(dir > 0 &&
					this.model.visualPosition.x >=
						this.model.targetPosition.x) ||
				(dir < 0 &&
					this.model.visualPosition.x <= this.model.targetPosition.x)
			) {
				this.model.visualPosition.x = this.model.targetPosition.x;
			}

			return;
		}

		if (this.model.visualPosition.z !== this.model.targetPosition.z) {
			const dir =
				this.model.targetPosition.z > this.model.visualPosition.z
					? 1
					: -1;

			this.model.visualPosition.z += dir * step;

			if (
				(dir > 0 &&
					this.model.visualPosition.z >=
						this.model.targetPosition.z) ||
				(dir < 0 &&
					this.model.visualPosition.z <= this.model.targetPosition.z)
			) {
				this.model.visualPosition.z = this.model.targetPosition.z;
			}

			return;
		}

		// Chegou exatamente no alvo
		this.model.isMoving = false;
	}
}
