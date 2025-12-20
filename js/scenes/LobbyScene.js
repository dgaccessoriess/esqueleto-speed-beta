
export default class LobbyScene extends Phaser.Scene {
  constructor() { super("Lobby"); }
  create() {
    this.add.text(540, 960, "LOBBY - BETA", { fontSize: "48px", color: "#FFFFFF" }).setOrigin(0.5);
    this.input.once("pointerdown", () => this.scene.start("RedeemCode"));
  }
}
