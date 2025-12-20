
import RewardAnimationController from "./RewardAnimationController.js";

export default class RewardContainer {
  constructor(scene, x, y) {
    this.container = scene.add.container(x, y);
    this.container.add(scene.add.circle(0, 0, 200, 0x222222));
    this.container.setScale(0);
  }
  reveal(scene) {
    RewardAnimationController.play(scene, "beta", this.container);
  }
}
