import StageScene from './StageScene.js';
import Npc from '../objects/Npc.js';
import { STUDENT_LOOKS } from '../objects/studentLooks.js';
import { drawAssistant } from '../objects/staffLooks.js';
import { STAGE05_CLUES, STAGE05_LABELS } from '../data/story.js';
import { notebook } from '../systems/notebook.js';
import { drawBeaker, drawCabinet, drawLabBench, drawSink, drawUvSwitch, drawWhiteboard } from '../objects/props.js';
import { drawDoorMat, drawWoodFloor } from '../objects/floors.js';
import { COLORS, CSS_COLORS, TEXT } from '../ui/style.js';

// 가구 그림은 props.js, 이름표는 design.md의 작은 글씨로 그린다.
const LABEL_STYLE = TEXT.small;
// 화이트보드는 오른쪽 위 UI(스태미나)와 겹치지 않게 왼쪽에 둔다.
const WHITEBOARD = { x: 380, y: 110, width: 300, height: 40 };
const BENCH_SIZE = { width: 360, height: 70 };
const BENCHES = [{ x: 450, y: 250, ...BENCH_SIZE }, { x: 900, y: 250, ...BENCH_SIZE }];
const BEAKER_BENCH = BENCHES[1]; // 비커 4개가 놓인 실험대
const BEAKER_X = [780, 860, 940, 1020];
// 비커를 쪼아야 하는 차례: 온도가 낮은 비커부터 (STAGE05_LABELS: 40 · 10 · 80 · 25도 → 2번째 · 4번째 · 1번째 · 3번째)
const BEAKER_ORDER = STAGE05_LABELS.map((label, i) => [parseInt(label, 10), i]).sort((a, b) => a[0] - b[0]).map(([, i]) => i);
const CABINET = { x: 150, y: 600, width: 120, height: 60 }; // 안에 실험 노트
const SINK = { x: 640, y: 560, width: 200, height: 70 };
const UV_SWITCH = { x: 1250, y: 200 };

// UV 램프: 켜면 이 시간(ms) 뒤 저절로 꺼진다. 창이 열려 게임이 멈춘 동안에는 줄지 않는다.
const UV_TIME = 8000;
const DARK_ALPHA = 0.35; // 어두운 방 (진남색 반투명, design.md)
const DARK_DEPTH = 40; // 물건 · NPC 위, UI 아래
// 조교 시야: 학생보다 넓고, 어두운 동안에는 거리가 절반으로 줄어든다.
const ASSISTANT_VIEW = { distance: 200, angle: 90 };
const ASSISTANT_DARK_DISTANCE = 100;

export default class Stage05Scene extends StageScene {
  constructor() {
    super('Stage05Scene', {
      number: '05',
      name: '자연과학관 (실험실)',
      start: { x: 60, y: 480 },
      tutorial: 'stage05', // UV 램프 · 조교 시야 안내 (js/data/tutorial.js)
    });
  }

  create() {
    this.drawRoom();
    super.create();

    // 높이 있는 것: 실험대 2개, 시약장, 개수대 (날아야 넘어가거나 올라설 수 있다)
    [...BENCHES, CABINET, SINK].forEach((rect) => this.addObstacle(rect));

    // 마지막 문제: UV 아래에서만 비커의 온도가 보인다. 시약장 실험 노트(그림)대로 차가운 비커부터 차례로 쪼면 출입문이 열린다.
    // 화이트보드는 이야기. 가까이 가서 쪼아야 살펴볼 수 있다.
    this.addInspectable(WHITEBOARD, STAGE05_CLUES.whiteboard);
    this.addInspectable(CABINET, STAGE05_CLUES.notebook);
    this.beakerStep = 0; // 차례대로 맞게 쫀 비커 수
    this.solved = false;
    this.beakerMarks = this.add.graphics().setDepth(DARK_DEPTH + 2);
    BEAKER_X.forEach((x, i) => {
      this.peckables.push({ area: { x, y: BEAKER_BENCH.y, width: 10, height: BEAKER_BENCH.height }, onPeck: () => this.peckBeaker(i) });
    });

    // UV 램프 스위치. 쪼면 방이 어두워지고 비커가 빛난다 (켜져 있을 때 쪼면 다시 8초).
    this.uvLeft = 0;
    this.darkness = this.add.rectangle(640, 360, this.scale.width, this.scale.height, COLORS.navy, DARK_ALPHA)
      .setDepth(DARK_DEPTH).setVisible(false);
    this.beakers = [];
    this.drawBeakers(false);
    this.peckables.push({ x: UV_SWITCH.x, y: UV_SWITCH.y, onPeck: () => this.setUv(true) });

    // 실험실 조교: 실험대 둘레를 돈다. 학생처럼 따라 보지만 쫓아내기는 하지 않는다.
    this.assistant = new Npc(this, [
      { x: 230, y: 160 }, { x: 1130, y: 160 }, { x: 1130, y: 350 }, { x: 230, y: 350 }, { x: 230, y: 160 },
    ], 80, drawAssistant);
    this.assistant.viewDistance = ASSISTANT_VIEW.distance;
    this.assistant.viewAngle = ASSISTANT_VIEW.angle;
    this.npcs.push(this.assistant);

    // 조작 안내에서 강조할 물건 (js/data/tutorial.js)
    this.tutorialTargets.uvSwitch = [{ x: UV_SWITCH.x, y: UV_SWITCH.y, width: 30, height: 40 }];
    this.tutorialTargets.assistant = () => [StageScene.viewArea(this.assistant)];
    this.tutorialTargets.beakers = [{ x: (BEAKER_X[0] + BEAKER_X[3]) / 2, y: BEAKER_BENCH.y, width: BEAKER_X[3] - BEAKER_X[0] + 50, height: 50 }];

    // 실험실 학생 2명: 개수대 앞을 좌우로, 시약장 앞을 위아래로 오간다.
    const speed = 100;
    this.addNpc([{ x: 300, y: 470 }, { x: 900, y: 470 }], speed, STUDENT_LOOKS[0]);
    this.addNpc([{ x: 260, y: 520 }, { x: 260, y: 690 }], speed, STUDENT_LOOKS[2]);

    // 오른쪽 끝의 출입문. 비커를 차례대로 다 쪼면 열리고, 닿으면 Stage 06으로 이동한다.
    this.door = this.addDoor(1265, 400, 20, 120, 'Stage06Scene');
  }

  // 비커를 쫀다. 어두울 때만 받는다. 차례가 맞으면 비커에 표시가 남고, 틀리면 처음부터.
  peckBeaker(i) {
    if (this.solved) return;
    if (this.uvLeft <= 0) {
      this.say('깜깜해야 뭔가 보일 것 같은데…');
      return;
    }
    if (BEAKER_ORDER[this.beakerStep] !== i) {
      this.resetBeakers();
      this.say('부글부글… 순서가 틀렸나 봐!');
      return;
    }
    this.beakerStep += 1;
    this.drawBeakerMarks();
    if (this.beakerStep < BEAKER_ORDER.length) return;
    this.solved = true;
    this.giveItem({ id: 'master-key-a', name: '마스터키 조각 A' });
    this.door.open();
    this.say('비커가 다 반짝! 문이 열렸다구구!');
  }

  resetBeakers() {
    this.beakerStep = 0;
    this.drawBeakerMarks();
  }

  // 차례대로 맞게 쫀 비커에 크림색 고리를 그린다 (어두울 때만 보인다).
  drawBeakerMarks() {
    this.beakerMarks.clear();
    this.beakerMarks.lineStyle(4, COLORS.cream);
    BEAKER_ORDER.slice(0, this.beakerStep).forEach((i) => this.beakerMarks.strokeCircle(BEAKER_X[i], BEAKER_BENCH.y, 24));
  }

  update(time, delta) {
    super.update(time, delta);
    if (this.uvLeft > 0 && !this.paused) {
      this.uvLeft -= delta;
      if (this.uvLeft <= 0) this.setUv(false);
    }
  }

  // 발각되면 UV 램프도 꺼진다.
  caught(message) {
    super.caught(message);
    this.setUv(false);
  }

  setUv(on) {
    if (!on && !this.darkness.visible) return;
    this.uvLeft = on ? UV_TIME : 0;
    this.darkness.setVisible(on);
    this.assistant.viewDistance = on ? ASSISTANT_DARK_DISTANCE : ASSISTANT_VIEW.distance;
    this.drawBeakers(on);
    this.beakerMarks.setVisible(on);
    if (!on && !this.solved) this.resetBeakers(); // 불이 들어오면 처음부터 다시 쪼아야 한다
    // UV 아래 비커(온도)는 처음 켰을 때 수첩에 저장한다 (안내 메시지가 겹치지 않게 그때는 저장 메시지만).
    if (on && !notebook.has(STAGE05_CLUES.beakersUv.id)) {
      notebook.add(STAGE05_CLUES.beakersUv);
      this.notebookPanel.refresh();
      this.showMessage('UV 램프가 켜졌다! 수첩에 저장: UV 램프 아래 비커 온도');
      return;
    }
    this.showMessage(on ? 'UV 램프가 켜졌다! 비커에 온도가 떠오른다' : 'UV 램프가 꺼졌다');
  }

  // 비커 4개를 다시 그린다. glow이면 어두운 방 위로 노랗게 빛나고, 위에 온도가 떠오른다.
  drawBeakers(glow) {
    this.beakers.forEach((b) => b.destroy());
    this.beakers = BEAKER_X.map((x) => drawBeaker(this, x, BEAKER_BENCH.y, glow));
    if (!glow) return;
    STAGE05_LABELS.forEach((label, i) => {
      this.beakers.push(this.add.text(BEAKER_X[i], BEAKER_BENCH.y - 30, label, { ...TEXT.small, color: CSS_COLORS.yellow })
        .setOrigin(0.5).setDepth(DARK_DEPTH + 2));
    });
  }

  // 방 배치: 위쪽 벽 화이트보드, 실험대 2개, 오른쪽 벽 UV 스위치, 왼쪽 아래 시약장, 가운데 아래 개수대
  drawRoom() {
    // 바닥: 나무 마루, 출입문 앞 매트 (floors.js)
    drawWoodFloor(this);
    drawDoorMat(this, { x: 1225, y: 400, width: 60, height: 110 });

    const w = WHITEBOARD;
    drawWhiteboard(this, w.x, w.y, w.width, w.height);
    this.add.text(w.x, w.y - w.height / 2 - 14, '화이트보드', LABEL_STYLE).setOrigin(0.5);

    BENCHES.forEach((b) => drawLabBench(this, b.x, b.y, b.width, b.height));
    this.add.text(BENCHES[0].x, BENCHES[0].y + BENCH_SIZE.height / 2 + 14, '실험대', LABEL_STYLE).setOrigin(0.5);
    this.add.text(BEAKER_BENCH.x, BEAKER_BENCH.y + BENCH_SIZE.height / 2 + 14, '실험대 (비커)', LABEL_STYLE).setOrigin(0.5);

    const c = CABINET;
    drawCabinet(this, c.x, c.y, c.width, c.height);
    this.add.text(c.x, c.y - c.height / 2 - 14, '시약장', LABEL_STYLE).setOrigin(0.5);

    const s = SINK;
    drawSink(this, s.x, s.y, s.width, s.height);
    this.add.text(s.x, s.y + s.height / 2 + 14, '개수대', LABEL_STYLE).setOrigin(0.5);

    drawUvSwitch(this, UV_SWITCH.x, UV_SWITCH.y);
    this.add.text(UV_SWITCH.x - 24, UV_SWITCH.y, 'UV 램프 스위치', LABEL_STYLE).setOrigin(1, 0.5);
  }
}
