
export default class RegisterBetaScene extends Phaser.Scene {
  constructor() { super("RegisterBeta"); }
  create() {
    this.add.text(540, 960, "REGISTER BETA", { fontSize: "48px", color: "#FFD700" }).setOrigin(0.5);
    this.input.once("pointerdown", () => this.scene.start("Lobby"));
  }
}
