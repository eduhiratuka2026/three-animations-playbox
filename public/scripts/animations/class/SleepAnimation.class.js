import { IAnimation } from "../IAnimation.js";

export class SleepAnimation extends IAnimation {
  constructor(frames) {
    super();
    this.frames = frames;
    this.index = 0;
    this.timer = 0;
    this.delay = 2000;
    this.frameTime = 300;
    this.idleTimer = 0;
  }

  canStart({ facing, moving }) {
    return facing === "front" && !moving;
  }

  shouldStop({ moving, facing }) {
    return moving || facing !== "front";
  }

  update(delta, { player }) {
    this.idleTimer += delta;

    if (this.idleTimer < this.delay) return;

    this.timer += delta;
    if (this.timer >= this.frameTime) {
      this.timer = 0;
      this.index = (this.index + 1) % this.frames.length;
      player.material.map = this.frames[this.index];
      player.material.needsUpdate = true;
    }
  }

  reset({ player }) {
    this.index = 0;
    this.timer = 0;
    this.idleTimer = 0;
  }

  getPriority() {
    return 100;
  }
}
