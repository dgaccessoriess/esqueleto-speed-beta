
export default class RedeemCodeScene extends Phaser.Scene {
  constructor() { super("RedeemCode"); }
  create() {
    this.add.text(540, 960, "REDEEM CODE", { fontSize: "48px", color: "#4CAF50" }).setOrigin(0.5);
    this.input.once("pointerdown", () => this.scene.start("Lobby"));
  }
}
