
export default class InputField {
  constructor(scene, x, y, placeholder) {
    scene.add.rectangle(x, y, 600, 80, 0xffffff).setRounded(20);
    scene.add.text(x - 260, y - 10, placeholder, { fontSize: "18px", color: "#999" });
  }
}
