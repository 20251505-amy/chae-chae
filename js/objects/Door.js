// 다음 스테이지로 가는 출입문. 처음에는 잠겨 있고, open()을 부르면 열린다.
// design.md에 따라 잠김은 회색, 열림은 노랑 문짝으로 그린다 (문틀 · 손잡이 그림은 props.js).
// 충돌 판정은 보이지 않는 사각형(sprite)이 맡는다. draw를 넘기면 다른 모양(예: 엘리베이터 문)으로 그린다.
import { drawDoor } from './props.js';

export default class Door {
  constructor(scene, x, y, width, height, draw = drawDoor) {
    this.isOpen = false;
    this.draw = draw;
    this.width = width;
    this.height = height;
    this.sprite = scene.add.rectangle(x, y, width, height).setVisible(false);
    scene.physics.add.existing(this.sprite, true);
    this.graphic = scene.add.graphics({ x, y }).setDepth(-1);
    draw(this.graphic, width, height, false);
  }

  open() {
    this.isOpen = true;
    this.draw(this.graphic, this.width, this.height, true);
  }

  close() {
    this.isOpen = false;
    this.draw(this.graphic, this.width, this.height, false);
  }
}
