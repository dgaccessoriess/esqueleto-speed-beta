
export default class FeedbackBox {
  constructor(scene, x, y) {
    this.text = scene.add.text(x, y, "", { fontSize: "18px", color: "#FFF" }).setOrigin(0.5).setVisible(false);
  }
  success(msg){ this.text.setText("✔ " + msg).setVisible(true); }
  error(msg){ this.text.setText("✖ " + msg).setVisible(true); }
}
