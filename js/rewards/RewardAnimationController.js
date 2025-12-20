
export default class RewardAnimationController {
  static play(scene, rarity, target) {
    scene.tweens.add({ targets: target, scale: { from: 0, to: 1 }, duration: 500 });
  }
}
