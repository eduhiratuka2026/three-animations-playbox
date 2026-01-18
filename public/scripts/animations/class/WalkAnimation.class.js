import { IAnimation } from "../IAnimation.js";

export class WalkAnimation extends IAnimation {
  constructor({ direction, frames, idle, frameTime = 100 }) {
    super();
    this.direction = direction;
    this.frames = frames;
    this.idle = idle;
    this.frameTime = frameTime;

    this.index = 0;
    this.timer = 0;
  }

  canStart({ facing, moving }) {
    return moving && facing === this.direction;
  }

  shouldStop({ moving, facing }) {
    if (!moving || facing !== this.direction) {
      return !moving || facing !== this.direction;
    }
  }

  update(delta, { player }) {
    this.timer += delta;

    if (this.timer >= this.frameTime) {
      this.timer = 0;
      this.index = (this.index + 1) % this.frames.length;
      player.material.map = this.frames[this.index];
      player.material.needsUpdate = true;
    }
  }

  reset({ player }) {
    player.material.map = this.idle;
    player.material.needsUpdate = true;
    this.index = 0;
    this.timer = 0;
  }

  getPriority() {
    return 100;
  }
}
