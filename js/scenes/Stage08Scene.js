import StageScene from './StageScene.js';
import Npc from '../objects/Npc.js';
import Cctv from '../objects/Cctv.js';
import { drawGuard, drawWorker } from '../objects/staffLooks.js';
import { STAGE08_CLUES } from '../data/story.js';
import { drawDesk, drawElevatorDoor, drawLobbySofa, drawSpeedGate, drawWall } from '../objects/props.js';
import { dotRect } from '../objects/pixelArt.js';
import { drawDoorMat, drawRug, drawWoodFloor } from '../objects/floors.js';
import { COLORS, OUTLINE, TEXT } from '../ui/style.js';

// 가구 그림은 props.js. 물건 · 공간 이름표는 붙이지 않는다 (design.md).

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
// 엘리베이터 버튼판: 층 버튼 6개 (2줄 × 3칸). 비서실 내선번호(3265) 차례로 쪼면 엘리베이터 문이 열린다.
// 고정 CCTV(오른쪽 아래) 시야 바로 왼쪽에 둔다. 처음에는 보이지 않고, 엘리베이터 문을 쪼면 나타난다.
const BUTTON_PANEL = { x: 1080, y: 490, width: 140, height: 220 };
const BUTTON_COLUMNS = [1050, 1110];
const BUTTON_ROWS = [420, 490, 560];
const BUTTON_ORDER = [3, 2, 6, 5];
const BUTTON_SIZE = 36; // 네모난 도트 버튼 한 변
const ELEVATOR = { x: 1265, y: 400, width: 20, height: 120 }; // 가까이 가서 쪼면 버튼판이 나타난다

export default class Stage08Scene extends StageScene {
  constructor() {
    super('Stage08Scene', {
      number: '08',
      name: '대학본부 1층 로비',
      start: { x: 60, y: 400 },
      tutorial: 'stage08', // 가방 타기 안내 (js/data/tutorial.js)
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
    this.gateSide = Math.sign(this.gugu.sprite.x - GATE_X); // 지금 구구가 게이트 줄의 어느 쪽에 있는지 (-1 로비, 1 엘리베이터 홀)

    // 높이 있는 것: 안내데스크, 로비 소파, 경비 데스크 (날아야 넘어가거나 올라설 수 있다)
    [INFO_DESK, SOFA, GUARD_DESK].forEach((rect) => this.addObstacle(rect));

    // 내선 전화표(문제) · 근무일지(그림 힌트)를 이으면 엘리베이터 버튼 순서(3 → 2 → 6 → 5)가 된다. 학보는 이야기.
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

    // 고정형 CCTV 2대: 게이트 앞 로비 바닥, 엘리베이터 문 아래쪽
    const cctvs = [
      new Cctv(this, 620, 60, Phaser.Math.DegToRad(120)),
      new Cctv(this, 1260, 700, Phaser.Math.DegToRad(-90)),
    ];
    this.npcs.push(...cctvs);

    // 조작 안내에서 강조할 물건 (js/data/tutorial.js): 직원 2명
    this.tutorialTargets.workers = () => this.workers.map((w) => ({ x: w.sprite.x, y: w.sprite.y, width: 70, height: 70 }));

    // 오른쪽 끝의 엘리베이터 문. 버튼을 차례대로 다 누르면 열리고, 닿으면 Stage 09로 이동한다.
    const e = ELEVATOR;
    this.door = this.addDoor(e.x, e.y, e.width, e.height, 'Stage09Scene', drawElevatorDoor);

    // 엘리베이터 문을 쪼면 버튼판이 나타난다. 그다음 층 버튼을 하나씩 가까이 가서 쫀다.
    this.buttonStep = 0;
    this.solved = false;
    this.panelShown = false;
    this.peckables.push({ area: ELEVATOR, onPeck: () => this.showButtonPanel() });
    this.floorButtons.forEach((button) => {
      this.peckables.push({ x: button.x, y: button.y, onPeck: () => this.panelShown && this.pressFloor(button.floor) });
    });
  }

  showButtonPanel() {
    if (this.panelShown) return;
    this.panelShown = true;
    this.buttonPanel.forEach((part) => part.setVisible(true));
  }

  // 층 버튼을 쫀다. 차례가 맞으면 버튼이 노랗게 켜지고, 틀리면 모두 꺼지고 처음부터.
  pressFloor(floor) {
    if (this.solved) return;
    if (BUTTON_ORDER[this.buttonStep] !== floor) {
      this.buttonStep = 0;
      this.drawFloorButtons();
      this.say('삐빅! 순서가 틀렸나 봐…');
      return;
    }
    this.buttonStep += 1;
    this.drawFloorButtons();
    if (this.buttonStep < BUTTON_ORDER.length) return;
    this.solved = true;
    this.giveItem({ id: 'hq-elevator', name: '엘리베이터 / 비상계단 권한' });
    this.door.open();
    this.say('딩동! 엘리베이터가 열렸다구구!');
  }

  // 버튼판: 나무색 판에 계단 모서리의 네모난 도트 버튼과 층 숫자. 버튼 위쪽은 밝은 띠, 아래쪽은 어두운 띠.
  // 차례대로 맞게 누른 버튼은 노랗다.
  drawFloorButtons() {
    const lit = BUTTON_ORDER.slice(0, this.buttonStep);
    const s = BUTTON_SIZE;
    this.floorButtons.forEach(({ floor, graphic }) => {
      graphic.clear();
      dotRect(graphic, -s / 2 - OUTLINE, -s / 2 - OUTLINE, s + OUTLINE * 2, s + OUTLINE * 2, 2, COLORS.navy);
      dotRect(graphic, -s / 2, -s / 2, s, s, 2, lit.includes(floor) ? COLORS.yellow : COLORS.cream);
      graphic.fillStyle(COLORS.cream, 0.5);
      graphic.fillRect(-s / 2 + 3, -s / 2 + 2, s - 6, 3);
      graphic.fillStyle(COLORS.navy, 0.2);
      graphic.fillRect(-s / 2 + 3, s / 2 - 6, s - 6, 4);
    });
  }

  update(time, delta) {
    super.update(time, delta);
    if (this.paused) return;
    this.updateRide();
    this.keepGateSide();
    this.updateGates();
  }

  // 게이트 줄은 가방에 올라탄 때만 넘어갈 수 있다. 다른 방법(날기 등)으로 반대쪽에 가 있으면 원래 쪽 게이트 앞으로 되돌린다.
  keepGateSide() {
    const { sprite } = this.gugu;
    const side = Math.sign(sprite.x - GATE_X);
    if (this.riding || side === 0) {
      if (side) this.gateSide = side;
      return;
    }
    if (side === this.gateSide) return;
    sprite.body.reset(GATE_X + this.gateSide * (GATE_WIDTH / 2 + sprite.radius + 1), sprite.y);
    this.gugu.updateParts();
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
    this.gateSide = Math.sign(this.gugu.sprite.x - GATE_X);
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

  // 방 배치: 왼쪽 로비(안내데스크 · 소파) / 가운데 스피드게이트 / 오른쪽 엘리베이터 홀(경비 데스크 · 버튼판 · 엘리베이터 문)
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

    const furniture = [
      [INFO_DESK, drawDesk],
      [SOFA, drawLobbySofa],
      [GUARD_DESK, drawDesk],
    ];
    furniture.forEach(([f, draw]) => draw(this, f.x, f.y, f.width, f.height));
    // 버튼판 (엘리베이터 문을 쪼기 전에는 숨겨 둔다)
    const b = BUTTON_PANEL;
    const board = this.add.graphics().setDepth(-1);
    dotRect(board, b.x - b.width / 2 - OUTLINE, b.y - b.height / 2 - OUTLINE, b.width + OUTLINE * 2, b.height + OUTLINE * 2, 4, COLORS.navy);
    dotRect(board, b.x - b.width / 2, b.y - b.height / 2, b.width, b.height, 4, COLORS.gray);
    this.buttonPanel = [board];
    // 아래 줄부터 1 · 2 / 3 · 4 / 5 · 6층
    this.floorButtons = BUTTON_ROWS.flatMap((y, row) => BUTTON_COLUMNS.map((x, col) => {
      const floor = (BUTTON_ROWS.length - 1 - row) * 2 + col + 1;
      const graphic = this.add.graphics({ x, y }).setDepth(-1);
      const label = this.add.text(x, y, String(floor), TEXT.small).setOrigin(0.5).setDepth(-1);
      this.buttonPanel.push(graphic, label);
      return { floor, x, y, graphic };
    }));
    this.drawFloorButtons();
    this.buttonPanel.forEach((part) => part.setVisible(false));
  }
}
