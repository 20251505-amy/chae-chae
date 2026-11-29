// 연습실 방음문. 열림 · 닫힘을 일정 시간마다 되풀이한다 (문짝: 열림 노랑 · 닫힘 회색, 그림은 props.js의 출입문과 같다).
// 닫혀 있으면 구구가 지나가지 못하고(날아도 막힌다), 닫히는 순간 문 자리에 있으면 onPinch를 부른다.
import { drawDoor } from './props.js';

const OPEN_TIME = 3000; // ms
const CLOSED_TIME = 3000; // ms
const PINCH_MARGIN = 16; // 문 두께 바깥으로 이만큼(구구 반지름)까지 걸쳐 있어도 끼인 것으로 본다

export default class SoundDoor {
  // gugu: Gugu 객체
  constructor(scene, x, y, width, height, gugu) {
    this.x = x;
    this.y = y;
    this.width = width;
    this.height = height;
    this.gugu = gugu;
    this.onPinch = null; // 장면이 넣는다
    this.sprite = scene.add.rectangle(x, y, width, height).setVisible(false);
    scene.physics.add.existing(this.sprite, true);
    scene.physics.add.collider(gugu.sprite, this.sprite);
    this.graphic = scene.add.graphics({ x, y }).setDepth(-1);
    this.setOpen(false);
  }

  // 게임이 멈춘 동안에는 장면이 부르지 않는다.
  update(delta) {
    this.timeLeft -= delta;
    if (this.timeLeft <= 0) this.setOpen(!this.isOpen);
  }

  setOpen(open) {
    this.isOpen = open;
    this.timeLeft = open ? OPEN_TIME : CLOSED_TIME;
    this.sprite.body.enable = !open;
    drawDoor(this.graphic, this.width, this.height, open);
    if (!open && this.inDoorway()) this.onPinch?.();
  }

  inDoorway() {
    const { x, y } = this.gugu.sprite;
    return Math.abs(x - this.x) <= this.width / 2 + PINCH_MARGIN && Math.abs(y - this.y) <= this.height / 2;
  }
}
