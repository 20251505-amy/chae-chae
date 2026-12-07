import StageScene from './StageScene.js';
import Npc from '../objects/Npc.js';
import Cctv from '../objects/Cctv.js';
import { drawSecretary } from '../objects/staffLooks.js';
import { STAGE09_CLUES } from '../data/story.js';
import { drawDesk, drawDeskCalendar, drawFileCabinet, drawShredder, drawSofa } from '../objects/props.js';
import { drawDoorMat, drawRug, drawWoodFloor } from '../objects/floors.js';
import { CSS_COLORS, TEXT } from '../ui/style.js';

// 가구 그림은 props.js, 이름표는 design.md의 작은 글씨로 그린다.
const LABEL_STYLE = TEXT.small;
// 서류 캐비닛은 오른쪽 위 UI(스태미나)와 겹치지 않게 왼쪽 위에 둔다.
const SHREDDER = { x: 150, y: 620, width: 60, height: 50 }; // 안에 메모 조각
const CABINETS = [{ x: 420, y: 150, width: 140, height: 50 }, { x: 700, y: 150, width: 140, height: 50 }];
const MEMO_CABINET = CABINETS[1]; // 안에 비서 업무 메모
const DESK = { x: 560, y: 400, width: 220, height: 90 }; // 위에 탁상달력
const CALENDAR = { x: 620, y: 385 };
const SOFA = { x: 1000, y: 600, width: 200, height: 60 }; // 손님 소파
// 총장실 문의 원격 도어락: 비서 책상 앞. 풀면 문이 DASH_TIME 동안만 열려, 그 안에 방을 가로질러 문에 닿아야 한다.
const DOOR_LOCK = { x: 500, y: 480 };
const DASH_TIME = 6000; // ms. 창이 열려 게임이 멈춘 동안에는 줄지 않는다

// 회전형 CCTV: 천장 가운데 위에서 아래쪽을 가운데로 좌우 90도를 6초에 한 번 왕복한다.
const CCTV = { x: 900, y: 60, facing: 90, sweep: { angle: 90, period: 6000 } };

export default class Stage09Scene extends StageScene {
  constructor() {
    super('Stage09Scene', {
      number: '09',
      name: '대학본부 3층 비서실',
      start: { x: 60, y: 400 }, // 엘리베이터에서 내린 자리
      tutorial: 'stage09', // 회전 CCTV 안내 (js/data/tutorial.js)
    });
  }

  create() {
    this.drawRoom();
    super.create();

    // 높이 있는 것: 파쇄기, 서류 캐비닛 2개, 비서 책상, 손님 소파 (날아야 넘어가거나 올라설 수 있다)
    [SHREDDER, ...CABINETS, DESK, SOFA].forEach((rect) => this.addObstacle(rect));

    // 파쇄기 메모 조각(규칙) · 탁상달력(날짜) · 캐비닛 메모(어느 날인지)를 이으면 도어락 비밀번호(0220)가 된다.
    // 모두 가까이 가서 쪼아야 살펴볼 수 있다.
    this.addInspectable(SHREDDER, STAGE09_CLUES.shredder);
    this.addInspectable(DESK, STAGE09_CLUES.calendar);
    this.addInspectable(MEMO_CABINET, STAGE09_CLUES.memo);

    // 비서: 책상과 캐비닛 둘레를 돈다. 학생처럼 따라 보지만 쫓아내기는 하지 않는다.
    this.npcs.push(new Npc(this, [
      { x: 380, y: 280 }, { x: 780, y: 280 }, { x: 780, y: 520 }, { x: 380, y: 520 }, { x: 380, y: 280 },
    ], 80, drawSecretary));

    // 회전형 CCTV
    this.npcs.push(new Cctv(this, CCTV.x, CCTV.y, Phaser.Math.DegToRad(CCTV.facing), CCTV.sweep));

    // 조작 안내에서 강조할 물건 (js/data/tutorial.js): 카메라와 좌우로 훑는 범위 전체
    // (시야 거리 250, 아래쪽에서 좌우로 훑는 45도 + 시야 반각 25도 = 70도까지)
    const reach = 250 + 20;
    this.tutorialTargets.cctv = [{ x: CCTV.x, y: CCTV.y + reach / 2 - 10, width: reach * 2 * Math.sin(Phaser.Math.DegToRad(70)), height: reach }];

    // 오른쪽 끝의 총장실 문. 도어락을 풀면 잠깐 열리고, 닿으면 Stage 10(천장 환풍구에서 시작)으로 이동한다.
    this.door = this.addDoor(1265, 400, 20, 120, 'Stage10Scene');
    this.dashLeft = 0;
    this.dashText = this.add.text(1225, 280, '', { ...TEXT.large, color: CSS_COLORS.red }).setOrigin(0.5).setDepth(50);

    // 총장실 원격 도어락. 맞히면 비밀번호를 얻고 총장실 문이 DASH_TIME 동안 열린다 (놓치면 다시 눌러야 한다).
    this.addKeypad(DOOR_LOCK.x, DOOR_LOCK.y, '0220', () => {
      if (!this.stageItems.some((i) => i.id === 'president-door-code')) {
        this.giveItem({ id: 'president-door-code', name: '총장실 전자도어락 비밀번호' });
      }
      this.door.open();
      this.dashLeft = DASH_TIME;
      this.tutorialEvents.add('dash');
      this.say('문이 열렸다! 닫히기 전에 달려!');
    });
    this.tutorialTargets.doorLock = [{ x: DOOR_LOCK.x, y: DOOR_LOCK.y, width: 30, height: 38 }];
  }

  update(time, delta) {
    super.update(time, delta);
    if (this.dashLeft <= 0 || this.paused) return;
    this.dashLeft -= delta;
    if (this.dashLeft <= 0) {
      this.closeDoor();
      this.say('쾅! 문이 닫혀 버렸다… 다시 눌러야 해.');
      return;
    }
    this.dashText.setText(String(Math.ceil(this.dashLeft / 1000)));
  }

  closeDoor() {
    this.dashLeft = 0;
    this.dashText.setText('');
    this.door.close();
  }

  // 들키면 열려 있던 문도 닫힌다.
  onRespawn() {
    this.closeDoor();
  }

  // 방 배치: 왼쪽 엘리베이터 쪽 시작 / 왼쪽 아래 파쇄기 / 위쪽 캐비닛 2개 / 가운데 비서 책상 / 오른쪽 아래 손님 소파 / 오른쪽 끝 총장실 문
  drawRoom() {
    // 바닥: 나무 마루, 비서 책상 아래 러그, 총장실 문 앞 매트 (floors.js)
    drawWoodFloor(this);
    drawRug(this, { x: DESK.x, y: DESK.y, width: 300, height: 160 });
    drawDoorMat(this, { x: 1225, y: 400, width: 60, height: 110 });

    const furniture = [
      [SHREDDER, '파쇄기', -1, drawShredder],
      ...CABINETS.map((c) => [c, '서류 캐비닛', 1, drawFileCabinet]),
      [DESK, '비서 책상', 1, drawDesk],
      [SOFA, '손님 소파', -1, drawSofa],
    ];
    furniture.forEach(([f, label, side, draw]) => {
      draw(this, f.x, f.y, f.width, f.height);
      this.add.text(f.x, f.y + side * (f.height / 2 + 14), label, LABEL_STYLE).setOrigin(0.5);
    });
    drawDeskCalendar(this, CALENDAR.x, CALENDAR.y);
    this.add.text(DOOR_LOCK.x, DOOR_LOCK.y + 34, '총장실 문 도어락', LABEL_STYLE).setOrigin(0.5);
    this.add.text(1225, 330, '총장실', LABEL_STYLE).setOrigin(0.5);
    this.add.text(60, 340, '엘리베이터', LABEL_STYLE).setOrigin(0.5);
  }
}
