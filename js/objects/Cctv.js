import Npc from './Npc.js';
import { drawCamera } from './staffLooks.js';

// 고정형 CCTV. 움직이지 않고 정해진 방향만 비춘다 (구구를 따라 보지 않는다).
// 시야 표시 · 감지 · 발각 규칙은 NPC와 같고, 날고 있거나 숨은 구구는 보지 못한다 (StageScene이 target을 null로 넘긴다).
const VIEW_DISTANCE = 250;
const VIEW_ANGLE = 50;

export default class Cctv extends Npc {
  // facing: 비추는 방향 (라디안)
  constructor(scene, x, y, facing) {
    super(scene, [{ x, y }, { x: x + Math.cos(facing), y: y + Math.sin(facing) }], 0, drawCamera);
    this.facing = facing;
    this.viewDistance = VIEW_DISTANCE;
    this.viewAngle = VIEW_ANGLE;
    this.updateEye();
  }

  update(delta, gugu) {
    this.seesGugu = gugu !== null && this.canSee(gugu.x, gugu.y);
    this.drawView();
  }
}
