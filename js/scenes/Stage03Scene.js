import StageScene from './StageScene.js';
import { STUDENT_LOOKS } from '../objects/studentLooks.js';
import { STAGE03_CLUES } from '../data/story.js';
import { drawChalkboard, drawClassDesk, drawLectern, drawLocker, drawWall, drawWindow } from '../objects/props.js';
import { drawDoorMat, drawWoodFloor } from '../objects/floors.js';
import DirectionLockPanel from '../ui/DirectionLockPanel.js';
import { COLORS, TEXT } from '../ui/style.js';

// 가구 그림은 props.js, 이름표는 design.md의 작은 글씨로 그린다.
const LABEL_STYLE = TEXT.small;
// 위쪽은 강의실, 아래쪽은 복도. 칠판은 오른쪽 위 UI(스태미나)와 겹치지 않게 가운데 왼쪽에 둔다.
const CHALKBOARD = { x: 560, y: 110, width: 360, height: 40 };
const LECTERN = { x: 560, y: 190, width: 120, height: 50 }; // 서랍에 숫자 자물쇠 (잠금 1)
const DRAWER_CODE = '458'; // 필기 노트: 피아제 4 · 매슬로 5 · 에릭슨 8을 작은 수부터
const DESK_SIZE = { width: 140, height: 34 };
const DESK_COLUMNS = [340, 560, 780];
const DESK_ROWS = [270, 340, 410];
const NOTEBOOK_DESK = { x: 780, y: 410, ...DESK_SIZE }; // 창가(오른쪽) 맨 뒷줄 책상 서랍에 필기 노트가 숨어 있다
const WINDOW = { x: 1266, y: 330, width: 18, height: 240 }; // 강의실 오른쪽 벽의 창문
const LOCKER = { x: 100, y: 390, width: 60, height: 90 }; // 방향 자물쇠 (잠금 2)
const WALL_Y = 490; // 강의실과 복도 사이 벽. 앞문 · 뒷문 자리로만 지나갈 수 있다 (날아도 막힌다)
const WALL_HEIGHT = 16;
const WALL_GAPS = [{ x: 150, label: '앞문' }, { x: 1000, label: '뒷문' }];
const GAP_WIDTH = 100;
// 교탁 서랍 속 배치도에 찍힌 비둘기 발자국 길: 뒷문 → 위 → 왼쪽 → 아래 → 왼쪽(사물함).
// 사물함 방향 자물쇠의 답은 이 길에서 만든다 (↑ ← ↓ ←).
const TRAIL = [{ x: 1000, y: 470 }, { x: 1000, y: 235 }, { x: 240, y: 235 }, { x: 240, y: 390 }, { x: 150, y: 390 }];

// 문 자리를 비우고 남은 벽 조각들 { x, y, width, height } (가운데 기준)
function wallSegments(screenWidth) {
  const edges = [0, ...WALL_GAPS.flatMap((g) => [g.x - GAP_WIDTH / 2, g.x + GAP_WIDTH / 2]), screenWidth];
  const segments = [];
  for (let i = 0; i < edges.length; i += 2) {
    const [left, right] = [edges[i], edges[i + 1]];
    segments.push({ x: (left + right) / 2, y: WALL_Y, width: right - left, height: WALL_HEIGHT });
  }
  return segments;
}

// 길의 꺾이는 점들을 지나간 방향 기호로 바꾼다.
function trailDirections(path) {
  return path.slice(1).map((p, i) => {
    const dx = p.x - path[i].x;
    const dy = p.y - path[i].y;
    if (Math.abs(dx) > Math.abs(dy)) return dx > 0 ? '→' : '←';
    return dy > 0 ? '↓' : '↑';
  }).join('');
}
const KEYPAD = { x: 1150, y: 560 };

export default class Stage03Scene extends StageScene {
  constructor() {
    super('Stage03Scene', {
      number: '03',
      name: '인문관 (강의실)',
      start: { x: 60, y: 610 }, // 왼쪽 복도
      tutorial: 'stage03', // 벽 · 자물쇠 안내 (js/data/tutorial.js)
    });
  }

  create() {
    this.drawRoom();
    super.create();
    // 잠금장치 두 개 (교탁 서랍 · 사물함). 둘 다 열어야 키패드를 쓸 수 있다. 체크포인트로 돌아가도 열린 채로 남는다.
    this.drawerOpen = false;
    this.lockerOpen = false;
    this.lockPanel = new DirectionLockPanel(this, '사물함 자물쇠');
    this.panels.push(this.lockPanel);
    this.watchFirstUse(this.lockPanel, 'directionLock'); // 처음 열면 방향 자물쇠 사용법 안내

    // 조작 안내에서 강조할 물건 (js/data/tutorial.js)
    this.tutorialTargets.lockPanel = () => [this.lockPanel.area];
    this.tutorialTargets.wallDoors = WALL_GAPS.map((g) => ({ x: g.x, y: WALL_Y, width: GAP_WIDTH, height: 50 }));
    this.tutorialTargets.locks = [LECTERN, LOCKER, { x: KEYPAD.x, y: KEYPAD.y, width: 30, height: 38 }];

    // 강의실 · 복도 사이 벽은 구구가 통과하지 못한다.
    const walls = this.physics.add.staticGroup();
    wallSegments(this.scale.width).forEach((w) => walls.add(this.add.rectangle(w.x, w.y, w.width, w.height).setVisible(false)));
    this.physics.add.collider(this.gugu.sprite, walls);

    // 높이 있는 것: 책상 9개, 교탁, 사물함 (날아야 넘어가거나 올라설 수 있다)
    DESK_ROWS.forEach((y) => DESK_COLUMNS.forEach((x) => this.addObstacle({ x, y, ...DESK_SIZE })));
    this.addObstacle(LECTERN);
    this.addObstacle(LOCKER);

    // ① 칠판(문제 · 창가 자리 메모) → ② 창가 맨 뒷자리 필기 노트 → ③ 교탁 서랍(458) 속 배치도
    // → ④ 사물함(↑←↓←) 속 채점표 → 키패드 5486 (story.js). 모두 가까이 가서 쪼아야 살펴볼 수 있다.
    // 쪼는 범위가 겹치면 먼저 넣은 물건을 쪼므로, 단서 물건을 빈 책상보다 먼저 넣는다.
    this.addInspectable(CHALKBOARD, STAGE03_CLUES.chalk);
    this.peckables.push({ area: LECTERN, onPeck: () => this.peckDrawer() });
    this.addInspectable(NOTEBOOK_DESK, STAGE03_CLUES.notebook);
    this.peckables.push({ area: LOCKER, onPeck: () => this.peckLocker() });
    DESK_ROWS.forEach((y) => DESK_COLUMNS.forEach((x) => {
      if (x === NOTEBOOK_DESK.x && y === NOTEBOOK_DESK.y) return;
      this.peckables.push({ area: { x, y, ...DESK_SIZE }, onPeck: () => this.showMessage('아무것도 없다… 과자 부스러기도 없네구구') });
    }));

    // 강의실 학생 2명: 책상 둘레를 돌고, 책상 줄 사이 통로를 오간다.
    this.addNpc([
      { x: 240, y: 235 }, { x: 880, y: 235 }, { x: 880, y: 455 }, { x: 240, y: 455 }, { x: 240, y: 235 },
    ], 100, STUDENT_LOOKS[2]);
    this.addNpc([{ x: 450, y: 250 }, { x: 450, y: 460 }], 100, STUDENT_LOOKS[4]);

    // 쉬는 시간 복도 인파: 학생 3명이 속도를 달리해 좌우로 오가며 틈이 생겼다 사라졌다 한다.
    const crowd = [
      [{ x: 150, y: 545 }, { x: 650, y: 545 }, 120],
      [{ x: 450, y: 610 }, { x: 950, y: 610 }, 110],
      [{ x: 1100, y: 530 }, { x: 1100, y: 690 }, 100], // 키패드 앞
    ];
    crowd.forEach(([from, to, speed], i) => this.addNpc([from, to], speed, STUDENT_LOOKS[i % STUDENT_LOOKS.length]));

    // 오른쪽 끝의 출입문. 키패드를 풀면 열리고, 닿으면 Stage 04로 이동한다.
    const door = this.addDoor(1265, 610, 20, 120, 'Stage04Scene');

    // 강의실 키패드. 잠금장치를 모두 열어야 입력할 수 있고, 맞히면 학술정보관 열람실 패스를 얻고 출입문이 열린다.
    this.addKeypad(KEYPAD.x, KEYPAD.y, '5486', () => {
      this.giveItem({ id: 'library-pass', name: '학술정보관 열람실 패스' });
      door.open();
    }, () => {
      const left = [this.drawerOpen, this.lockerOpen].filter((open) => !open).length;
      return left ? `꿈쩍도 안 한다. 자물쇠가 ${left}개 남았다구구` : null;
    });
  }

  // 교탁 서랍: 숫자 자물쇠를 풀면 열리고, 안의 배치도를 볼 수 있다.
  peckDrawer() {
    if (this.drawerOpen) {
      this.inspect(this.trailClue());
      return;
    }
    this.keypadPanel.open(DRAWER_CODE, () => {
      this.drawerOpen = true;
      this.inspect(this.trailClue());
    });
  }

  // 사물함: 방향 자물쇠를 풀면 열리고, 안의 채점표를 볼 수 있다.
  peckLocker() {
    if (this.lockerOpen) {
      this.inspect(STAGE03_CLUES.locker);
      return;
    }
    this.lockPanel.open(trailDirections(TRAIL), () => {
      this.lockerOpen = true;
      this.inspect(STAGE03_CLUES.locker);
    });
  }

  // 배치도 단서: 강의실 가구 자리와 발자국 길은 이 장면의 값으로 그린다 (paperStyles.js의 trail).
  trailClue() {
    const desks = DESK_ROWS.flatMap((y) => DESK_COLUMNS.map((x) => ({ x, y, ...DESK_SIZE })));
    const gaps = WALL_GAPS.map((g) => ({ x: g.x, y: WALL_Y, width: GAP_WIDTH, height: WALL_HEIGHT, fill: COLORS.cream, label: g.label }));
    return {
      ...STAGE03_CLUES.trail,
      map: {
        area: { x: 640, y: 290, width: 1280, height: 400 },
        rects: [
          { ...CHALKBOARD, fill: COLORS.navy },
          { ...LECTERN, label: '교탁' },
          ...desks,
          { ...LOCKER, label: '사물함' },
          { x: WINDOW.x, y: WINDOW.y, width: 30, height: WINDOW.height, fill: COLORS.cream, label: '창' },
          ...gaps,
        ],
        path: TRAIL,
      },
    };
  }

  // 방 배치: 위쪽 벽 칠판, 그 앞 교탁, 책상 3줄, 오른쪽 벽 창문, 왼쪽 사물함 / 벽 / 아래쪽 복도, 오른쪽 아래 키패드와 출입문
  drawRoom() {
    // 바닥: 나무 마루, 출입문 앞 매트 (floors.js)
    drawWoodFloor(this);
    drawDoorMat(this, { x: 1225, y: 610, width: 60, height: 110 });

    // 강의실과 복도 사이 벽 (앞문 · 뒷문 자리는 비워 둔다)
    wallSegments(this.scale.width).forEach((w) => drawWall(this, w));
    WALL_GAPS.forEach((g) => this.add.text(g.x, WALL_Y, g.label, LABEL_STYLE).setOrigin(0.5));
    this.add.text(640, 700, '복도', LABEL_STYLE).setOrigin(0.5);

    const c = CHALKBOARD;
    drawChalkboard(this, c.x, c.y, c.width, c.height);
    this.add.text(c.x, c.y - c.height / 2 - 14, '칠판', LABEL_STYLE).setOrigin(0.5);

    const l = LECTERN;
    drawLectern(this, l.x, l.y, l.width, l.height);
    this.add.text(l.x + l.width / 2 + 24, l.y, '교탁', LABEL_STYLE).setOrigin(0.5);

    // 필기 노트는 책상 서랍 안에 숨어 있어 겉으로는 모든 책상이 똑같다.
    DESK_ROWS.forEach((y) => DESK_COLUMNS.forEach((x) => drawClassDesk(this, x, y, DESK_SIZE.width, DESK_SIZE.height)));

    const w = WINDOW;
    drawWindow(this, w.x, w.y, w.width, w.height);
    this.add.text(w.x - 4, w.y - w.height / 2 - 14, '창문', LABEL_STYLE).setOrigin(0.5);

    const k = LOCKER;
    drawLocker(this, k.x, k.y, k.width, k.height);
    this.add.text(k.x, k.y - k.height / 2 - 14, '사물함', LABEL_STYLE).setOrigin(0.5);

    this.add.text(KEYPAD.x, KEYPAD.y - 34, '강의실 키패드', LABEL_STYLE).setOrigin(0.5);
  }
}
