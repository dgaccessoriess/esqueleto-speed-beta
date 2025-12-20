
import LobbyScene from "./scenes/LobbyScene.js";
import RegisterBetaScene from "./scenes/RegisterBetaScene.js";
import RedeemCodeScene from "./scenes/RedeemCodeScene.js";

const config = {
  type: Phaser.AUTO,
  width: 1080,
  height: 1920,
  backgroundColor: "#000000",
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH
  },
  scene: [RegisterBetaScene, LobbyScene, RedeemCodeScene]
};

new Phaser.Game(config);
