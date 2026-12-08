import StageScene from './StageScene.js';
import { STUDENT_LOOKS } from '../objects/studentLooks.js';
import { STAGE01_CLUES } from '../data/story.js';
import { drawBench, drawSign, drawTrashCan } from '../objects/props.js';
import { drawBuilding, drawBush, drawCat, drawGate, drawGrassDecor, drawGround } from '../objects/campus.js';
import { COLORS, TEXT } from '../ui/style.js';

// design.md에 따라 도트 도형과 짙은 갈색 외곽선, 작은 글씨 이름표로 그린다.
const LABEL_STYLE = TEXT.small;
const BENCH = { x: 1000, y: 180, width: 100, height: 36 }; // 밑에 일기장 (문제)
const TRASH_CAN = { x: 500, y: 300, width: 36, height: 36 }; // 안에 힌트 쪽지
const SIGN = { x: 950, y: 520, width: 120, height: 40 }; // 정문 안내판 (이야기)
const ROAD = { x: 640, y: 360, width: 1280, height: 70 }; // 향학로
const GATE_X = 30;
const WALKWAYS = [
  ROAD,
  { x: BENCH.x, y: 262, width: 44, height: 126 }, // 향학로 → 벤치
  { x: SIGN.x, y: 447, width: 44, height: 104 }, // 향학로 → 정문 안내판
];
const PLAZA = { x: 640, y: ROAD.y, radius: 90 }; // 향학로 가운데 둥근 광장
// 정문 기둥 한 쌍 (campus.js의 drawGate와 같은 자리)
const GATE_PILLARS = [-1, 1].map((side) => ({ x: GATE_X, y: ROAD.y + side * (ROAD.height / 2 + 12), width: 24, height: 24 }));
const BUILDINGS = [
  { x: 135, y: 175, width: 210, height: 150, name: '다솜채 cafe', roof: COLORS.coral },
  { x: 140, y: 590, width: 220, height: 180, name: '사향융합체육관', roof: COLORS.teal },
  // 향학로 끝 출입문 위아래: 학생회관, 도서관
  { x: 1215, y: 245, width: 130, height: 130, name: '학생회관', roof: COLORS.plum },
  { x: 1215, y: 475, width: 130, height: 130, name: '도서관', roof: COLORS.gray },
];
// 잔디 꾸밈 (충돌 없음): 덤불과 고양이 두 마리
const BUSHES = [{ x: 330, y: 640, size: 48 }, { x: 600, y: 150, size: 40 }, { x: 790, y: 600, size: 44 }, { x: 1110, y: 120, size: 36 }];
const CATS = [{ x: 720, y: 200, kind: 'tabby' }, { x: 1090, y: 640, kind: 'tuxedo' }];
const KEYPAD = { x: 900, y: 300, width: 40, height: 50 };
const DOOR = { x: 1265, y: 360, width: 30, height: 130 };

export default class Stage01Scene extends StageScene {
  constructor() {
    // tutorial: 기본 조작 안내(화면 강조)를 칸마다 필요한 때 처음 한 번 보여 준다.
    super('Stage01Scene', { number: '01', name: '정문', tutorial: 'basic' });
  }

  create() {
    this.drawCampus();
    this.drawProps();
    super.create();

    // 날지 않으면 길(향학로 · 작은 길 두 개 · 광장) 위로만 걷는다. 길 밖에는 내려앉지 못한다.
    this.walkAreas = [...WALKWAYS, PLAZA];

    // 높이 있는 것: 건물 4동, 정문 기둥, 벤치, 쓰레기통, 정문 안내판 (날아야 넘어가거나 올라설 수 있다)
    [...BUILDINGS, ...GATE_PILLARS, BENCH, TRASH_CAN, SIGN].forEach((rect) => this.addObstacle(rect));

    // 일기장 줄마다 첫 글자를 세로로 읽으면 키패드 비밀번호(삼팔이구 → 3829)가 된다 (story.js).
    this.addClue(400, 500, STAGE01_CLUES.news); // 바닥의 신문 조각: 일기장이 벤치 밑에 있다 (닿으면 줍기)
    this.addInspectable(BENCH, STAGE01_CLUES.diary); // 벤치 밑 일기장: 문제 (쪼면 찾기)
    this.addInspectable(TRASH_CAN, STAGE01_CLUES.trash); // 쓰레기통 쪽지: 힌트 (쪼면 찾기)
    this.addInspectable(SIGN, STAGE01_CLUES.sign); // 정문 안내판: 이야기 (쪼면 자세히 보기)
    this.tutorialTargets.peckables = [BENCH, TRASH_CAN, SIGN]; // 조작 안내 'Enter로 쪼기'에서 강조한다

    // 등교하는 학생 5명 (겉모습은 모두 다르다). 각자 단서나 키패드 바로 옆을 지나가며 왔다 갔다 한다.
    const speed = 100;
    this.addNpc([{ x: 300, y: 540 }, { x: 500, y: 540 }], speed, STUDENT_LOOKS[0]); // 첫째 조각 아래
    this.addNpc([{ x: 460, y: 200 }, { x: 460, y: 420 }], speed, STUDENT_LOOKS[1]); // 쓰레기통 왼쪽
    this.addNpc([{ x: 880, y: 140 }, { x: 1120, y: 140 }], speed, STUDENT_LOOKS[2]); // 벤치 위
    this.addNpc([{ x: 1010, y: 400 }, { x: 1010, y: 640 }], speed, STUDENT_LOOKS[3]); // 안내판 오른쪽
    this.addNpc([ // 키패드 둘레
      { x: 820, y: 240 }, { x: 980, y: 240 }, { x: 980, y: 360 }, { x: 820, y: 360 }, { x: 820, y: 240 },
    ], speed, STUDENT_LOOKS[4]);

    // 오른쪽 끝의 출입문. 키패드를 풀면 열리고, 닿으면 Stage 02로 이동한다.
    const door = this.addDoor(DOOR.x, DOOR.y, 20, 120, 'Stage02Scene');

    // 키패드. 맞히면 Stage 01 보상(날기 기초 강화, 이름만 있고 효과는 없다)을 얻고 출입문이 열린다.
    this.addKeypad(KEYPAD.x, KEYPAD.y, '3829', () => {
      this.giveItem({ id: 'stamina-upgrade-1', name: '날기 기초 강화' });
      door.open();
    });
  }

  // 잔디 바닥 · 길 · 잔디 꾸밈과 건물. 왼쪽 정문(사향문)에서 오른쪽 학생회관 출입문까지 향학로가 이어진다.
  // 실제 서울교대처럼 정문을 들어서면 왼쪽(위)에 미술2관, 오른쪽(아래)에 사향융합체육관이 있다.
  drawCampus() {
    drawGround(this, WALKWAYS, PLAZA);
    const decorated = [...BUSHES.map((b) => ({ x: b.x, y: b.y, width: b.size, height: b.size })),
      ...CATS.map((c) => ({ x: c.x, y: c.y, width: 60, height: 50 }))];
    drawGrassDecor(this, WALKWAYS, PLAZA, [...BUILDINGS, BENCH, TRASH_CAN, SIGN, KEYPAD, DOOR, ...decorated]);
    BUSHES.forEach((b) => drawBush(this, b.x, b.y, b.size));
    CATS.forEach((c) => drawCat(this, c.x, c.y, c.kind));

    drawGate(this, GATE_X, ROAD.y, ROAD.height);
    BUILDINGS.forEach((b) => drawBuilding(this, b));
  }

  // 벤치 · 쓰레기통 · 정문 안내판
  drawProps() {
    const b = BENCH;
    drawBench(this, b.x, b.y, b.width, b.height);
    this.add.text(b.x, b.y + 32, '벤치', LABEL_STYLE).setOrigin(0.5);

    const t = TRASH_CAN;
    drawTrashCan(this, t.x, t.y, t.width);
    this.add.text(t.x, t.y + 32, '쓰레기통', LABEL_STYLE).setOrigin(0.5);

    const s = SIGN;
    drawSign(this, s.x, s.y, s.width, s.height);
    this.add.text(s.x, s.y + 42, '정문 안내판', LABEL_STYLE).setOrigin(0.5);
  }
}
