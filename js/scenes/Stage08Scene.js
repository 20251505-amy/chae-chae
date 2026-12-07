import StageScene from './StageScene.js';
import Npc from '../objects/Npc.js';
import Cctv from '../objects/Cctv.js';
import { drawGuard, drawWorker } from '../objects/staffLooks.js';
import { STAGE08_CLUES } from '../data/story.js';
import { drawDesk, drawLobbySofa, drawSpeedGate, drawWall } from '../objects/props.js';
import { drawDoorMat, drawRug, drawWoodFloor } from '../objects/floors.js';
import { TEXT } from '../ui/style.js';

// 가구 그림은 props.js, 이름표는 design.md의 작은 글씨로 그린다.
const LABEL_STYLE = TEXT.small;

// 가운데 스피드게이트 줄: 왼쪽 로비 / 오른쪽 엘리베이터 홀. 구구는 걸어서도 날아서도 지나가지 못한다 (가방에 올라탄 때만).
const GATE_X = 640;
const GATE_WIDTH = 16;
const LANES = [330, 400, 470]; // 게이트 칸 가운데 y
const LANE_HEIGHT = 50;
const GATE_OPEN_RANGE = 70; // 직원이 칸 가운데에서 이만큼 가까우면 그 칸이 열린다

// 직원 2명: 로비 ↔ 엘리베이터 홀을 서로 다른 칸으로 왕복한다. 휴대폰을 보며 걸어 구구를 보지 못한다.
const WORKER_LANES = [LANES[0], LANES[2]];
const WORKER_SPEED = 90;
const RIDE_RANGE = 24; // 내려앉을 때 직원이 이만큼 가까우면 가방에 올라탄다

const INFO_DESK = { x: 300, y: 200, width: 200, height: 60 }; // 내선 전화표
const SOFA = { x: 300, y: 620, width: 200, height: 60 }; // 학보
const GUARD_DESK = { x: 950, y: 650, width: 180, height: 50 }; // 근무일지
const KEYPAD = { x: 1180, y: 560 };

export default class Stage08Scene extends StageScene {
  constructor() {
    super('Stage08Scene', {
      number: '08',
      name: '대학본부 1층 로비',
      start: { x: 60, y: 400 },
      tutorial: 'stage08', // 스피드게이트 · 가방 타기 · CCTV 안내 (js/data/tutorial.js)
    });
  }

  create() {
    this.drawRoom();
    super.create();

    // 게이트 줄 전체가 막혀 있다. 가방에 올라타 있는 동안에만 함께 지나간다.
    this.riding = null; // 구구가 올라탄 직원
    const gateLine = this.add.rectangle(GATE_X, 360, GATE_WIDTH, 720).setVisible(false);
    this.physics.add.existing(gateLine, true);
    this.physics.add.collider(this.gugu.sprite, gateLine, null, () => !this.riding);

    // 높이 있는 것: 안내데스크, 로비 소파, 경비 데스크 (날아야 넘어가거나 올라설 수 있다)
    [INFO_DESK, SOFA, GUARD_DESK].forEach((rect) => this.addObstacle(rect));

    // 내선 전화표(문제) · 근무일지(힌트)를 이으면 엘리베이터 키패드 비밀번호(3265)가 된다. 학보는 이야기.
    this.addInspectable(INFO_DESK, STAGE08_CLUES.phone);
    this.addInspectable(GUARD_DESK, STAGE08_CLUES.log);
    this.addInspectable(SOFA, STAGE08_CLUES.paper);

    // 직원 2명 (시야 없음). 날아가 위에서 내려앉으면 가방에 올라탄다.
    this.workers = WORKER_LANES.map((y, i) => {
      const path = [{ x: 120, y }, { x: 1100, y }];
      const worker = new Npc(this, i === 0 ? path : [...path].reverse(), WORKER_SPEED, drawWorker);
      worker.viewDistance = 0;
      this.npcs.push(worker);
      return worker;
    });
    this.wasFlyingForRide = this.gugu.isFlying;

    // 로비 경비원: 엘리베이터 홀을 돈다. 학생처럼 따라 보지만 쫓아내기는 하지 않는다.
    this.npcs.push(new Npc(this, [
      { x: 720, y: 200 }, { x: 1080, y: 200 }, { x: 1080, y: 560 }, { x: 720, y: 560 }, { x: 720, y: 200 },
    ], 80, drawGuard));

    // 고정형 CCTV 2대: 게이트 앞 로비 바닥, 엘리베이터 키패드 앞쪽
    const cctvs = [
      new Cctv(this, 620, 60, Phaser.Math.DegToRad(120)),
      new Cctv(this, 1260, 700, Phaser.Math.DegToRad(-90)),
    ];
    this.npcs.push(...cctvs);

    // 조작 안내에서 강조할 물건 (js/data/tutorial.js): 게이트 줄, 직원 2명, CCTV 2대와 시야
    const lanesTop = LANES[0] - LANE_HEIGHT / 2;
    const lanesBottom = LANES[LANES.length - 1] + LANE_HEIGHT / 2;
    this.tutorialTargets.gates = [{ x: GATE_X, y: (lanesTop + lanesBottom) / 2, width: 50, height: lanesBottom - lanesTop }];
    this.tutorialTargets.workers = () => this.workers.map((w) => ({ x: w.sprite.x, y: w.sprite.y, width: 70, height: 70 }));
    this.tutorialTargets.cctvs = () => cctvs.map((c) => StageScene.viewArea(c));

    // 오른쪽 끝의 엘리베이터 문. 키패드를 풀면 열리고, 닿으면 다음 스테이지로 이동한다.
    // Stage 09로 이동한다.
    const door = this.addDoor(1265, 400, 20, 120, 'Stage09Scene');

    // 엘리베이터 키패드. 맞히면 엘리베이터 / 비상계단 권한을 얻고 엘리베이터 문이 열린다.
    this.addKeypad(KEYPAD.x, KEYPAD.y, '3265', () => {
      this.giveItem({ id: 'hq-elevator', name: '엘리베이터 / 비상계단 권한' });
      door.open();
    });
  }

  update(time, delta) {
    super.update(time, delta);
    if (this.paused) return;
    this.updateRide();
    this.updateGates();
  }

  // 가방 위에 내려앉으면 올라타고, 스페이스를 눌러 날아오르면 내린다. 올라타 있는 동안은 숨은 상태다.
  updateRide() {
    const { gugu } = this;
    if (this.riding) {
      if (gugu.isFlying) {
        this.setRiding(null);
      } else {
        gugu.sprite.body.reset(this.riding.sprite.x, this.riding.sprite.y);
        gugu.updateParts();
      }
    } else if (this.wasFlyingForRide && !gugu.isFlying) {
      const { x, y } = gugu.sprite;
      const worker = this.workers.find((w) => Phaser.Math.Distance.Between(x, y, w.sprite.x, w.sprite.y) <= RIDE_RANGE);
      if (worker) {
        this.setRiding(worker);
        this.showMessage('직원 가방에 올라탔다! (스페이스로 내리기)');
      }
    }
    this.wasFlyingForRide = gugu.isFlying;
  }

  setRiding(worker) {
    this.riding = worker;
    this.gugu.setHidden(Boolean(worker));
    this.gugu.look.setDepth(worker ? 5 : 0); // 직원 그림에 가려지지 않게 가방 위에 그린다
  }

  onRespawn() {
    this.setRiding(null);
  }

  // 직원이 가까이 온 칸은 열린 그림으로 바꾼다 (구구 혼자서는 열려도 지나가지 못한다).
  updateGates() {
    this.gates.forEach((gate) => {
      const open = this.workers.some((w) => Phaser.Math.Distance.Between(w.sprite.x, w.sprite.y, GATE_X, gate.y) <= GATE_OPEN_RANGE);
      if (open === gate.open) return;
      gate.open = open;
      drawSpeedGate(gate.graphic, GATE_WIDTH, LANE_HEIGHT, open);
    });
  }

  // 방 배치: 왼쪽 로비(안내데스크 · 소파) / 가운데 스피드게이트 / 오른쪽 엘리베이터 홀(경비 데스크 · 키패드 · 엘리베이터 문)
  drawRoom() {
    // 바닥: 나무 마루, 로비 러그, 엘리베이터 앞 매트 (floors.js)
    drawWoodFloor(this);
    drawRug(this, { x: 300, y: 400, width: 260, height: 160 });
    drawDoorMat(this, { x: 1225, y: 400, width: 60, height: 110 });

    // 게이트 칸 사이 유리벽과 게이트 칸 (처음에는 모두 닫혀 있다)
    const edges = [0, ...LANES.flatMap((y) => [y - LANE_HEIGHT / 2, y + LANE_HEIGHT / 2]), this.scale.height];
    for (let i = 0; i < edges.length; i += 2) {
      drawWall(this, { x: GATE_X, y: (edges[i] + edges[i + 1]) / 2, width: GATE_WIDTH, height: edges[i + 1] - edges[i] });
    }
    this.gates = LANES.map((y) => {
      const graphic = this.add.graphics({ x: GATE_X, y }).setDepth(-1);
      drawSpeedGate(graphic, GATE_WIDTH, LANE_HEIGHT, false);
      return { y, graphic, open: false };
    });
    this.add.text(GATE_X, LANES[0] - LANE_HEIGHT / 2 - 20, '스피드게이트', LABEL_STYLE).setOrigin(0.5);
    this.add.text(320, 700, '로비', LABEL_STYLE).setOrigin(0.5);
    this.add.text(960, 120, '엘리베이터 홀', LABEL_STYLE).setOrigin(0.5);

    const furniture = [
      [INFO_DESK, '안내데스크', -1, drawDesk],
      [SOFA, '로비 소파', -1, drawLobbySofa],
      [GUARD_DESK, '경비 데스크', -1, drawDesk],
    ];
    furniture.forEach(([f, label, side, draw]) => {
      draw(this, f.x, f.y, f.width, f.height);
      this.add.text(f.x, f.y + side * (f.height / 2 + 14), label, LABEL_STYLE).setOrigin(0.5);
    });
    this.add.text(KEYPAD.x, KEYPAD.y - 34, '엘리베이터 키패드', LABEL_STYLE).setOrigin(0.5);
    this.add.text(1225, 330, '엘리베이터', LABEL_STYLE).setOrigin(0.5);
  }
}
