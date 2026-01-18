export class Input {
  constructor() {
    this.keys = {};
    this.setupInput();
  }

  setupInput() {
    window.addEventListener(
      "keydown",
      (e) => (this.keys[e.key.toLowerCase()] = true),
    );
    window.addEventListener(
      "keyup",
      (e) => (this.keys[e.key.toLowerCase()] = false),
    );
  }

  isUp(teste) {
    if (this.keys["w"] || this.keys["arrowup"]) {
      teste();
    }
  }

  isDown(teste) {
    if (this.keys["s"] || this.keys["arrowdown"]) {
      teste();
    }
  }

  isLeft(teste) {
    if (this.keys["a"] || this.keys["arrowleft"]) {
      teste();
    }
  }

  isRight(teste) {
    if (this.keys["d"] || this.keys["arrowright"]) {
      teste();
    }
  }
}
