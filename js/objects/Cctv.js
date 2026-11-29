import Npc from './Npc.js';
import { drawCamera } from './staffLooks.js';

// CCTV. 정해진 방향만 비추고 구구를 따라 보지 않는다.
// sweep이 있으면 회전형: 처음 방향을 가운데로 좌우 sweep.angle도를 sweep.period(ms)에 한 번 왕복하며 훑는다.
// 시야 표시 · 감지 · 발각 규칙은 NPC와 같고, 날고 있거나 숨은 구구는 보지 못한다 (StageScene이 target을 null로 넘긴다).
const VIEW_DISTANCE = 250;
const VIEW_ANGLE = 50;

export default class Cctv extends Npc {
  // facing: 비추는 방향 (라디안), sweep: { angle(도), period(ms) } (회전형만)
  constructor(scene, x, y, facing, sweep = null) {
    super(scene, [{ x, y }, { x: x + Math.cos(facing), y: y + Math.sin(facing) }], 0, drawCamera);
    this.baseFacing = facing;
    this.facing = facing;
    this.sweep = sweep;
    this.sweepTime = 0;
    this.viewDistance = VIEW_DISTANCE;
    this.viewAngle = VIEW_ANGLE;
    this.updateEye();
  }

  update(delta, gugu) {
    if (this.sweep) {
      this.sweepTime += delta;
      const half = Phaser.Math.DegToRad(this.sweep.angle / 2);
      this.facing = this.baseFacing + Math.sin((this.sweepTime / this.sweep.period) * Math.PI * 2) * half;
      this.updateEye();
    }
    this.seesGugu = gugu !== null && this.canSee(gugu.x, gugu.y);
    this.drawView();
  }
}
