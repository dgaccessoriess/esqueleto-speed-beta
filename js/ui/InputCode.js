
export default class InputCode {
  constructor(scene, x, y) {
    scene.add.rectangle(x, y, 600, 80, 0xffffff).setRounded(20);
    scene.add.text(x, y, "CODE", { fontSize: "20px", color: "#999" }).setOrigin(0.5);
  }
}
