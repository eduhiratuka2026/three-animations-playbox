export class Directions {
  constructor() {}

  static FRONT = "front";
  static BACK = "back";
  static LEFT = "left";
  static RIGHT = "right";

  static getList() {
    return [
      Directions.FRONT,
      Directions.BACK,
      Directions.LEFT,
      Directions.RIGHT,
    ];
  }
}
