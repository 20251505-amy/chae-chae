import StageScene from './StageScene.js';
import Npc from '../objects/Npc.js';
import { STUDENT_LOOKS } from '../objects/studentLooks.js';
import { drawCook } from '../objects/staffLooks.js';
import { STAGE07_CLUES, STAGE07_MESSAGES as MSG } from '../data/story.js';
import { inventory } from '../systems/inventory.js';
import {
  drawBulletinBoard, drawChalkboard, drawCrumbs, drawDiningTable, drawDrawers, drawKitchenCounter, drawLocker,
  drawServingCounter,
} from '../objects/props.js';
import { drawDoorMat, drawWoodFloor } from '../objects/floors.js';
import { CSS_COLORS, TEXT } from '../ui/style.js';

// 가구 그림은 props.js, 이름표는 design.md의 작은 글씨로 그린다.
const LABEL_STYLE = TEXT.small;

// 위쪽 주방: 서랍장(서랍 3칸), 조리대(키 조각 결합), 게시판(힌트 메모)
const DRAWERS = { x: 150, y: 210, width: 60, height: 120 };
const COUNTER = { x: 450, y: 220, width: 260, height: 60 };
const KITCHEN_BOARD = { x: 600, y: 100, width: 240, height: 40 };
// 가운데 식탁 4개, 오른쪽 세로 배식대(아래로 숨을 수 있다)와 메뉴판, 오른쪽 아래 교직원 사물함
const TABLE_SIZE = { width: 140, height: 60 };
const TABLES = [[360, 420], [600, 420], [360, 580], [600, 580]].map(([x, y]) => ({ x, y, ...TABLE_SIZE }));
const SERVING = { x: 900, y: 380, width: 80, height: 340 };
const MENU = { x: 900, y: 150, width: 160, height: 40 };
const LOCKER = { x: 1150, y: 620, width: 80, height: 60 };
const CRUMBS = [[250, 420], [480, 500], [720, 420], [720, 620], [480, 660], [1050, 300]];

const FULL_TIME = 10000; // 부스러기를 먹으면 이 시간(ms) 동안 날 수 없다 (게임이 멈춘 동안에는 줄지 않는다)

export default class Stage07Scene extends StageScene {
  constructor() {
    super('Stage07Scene', {
      number: '07',
      name: '에듀웰센터 (학생식당)',
      start: { x: 60, y: 420 },
      tutorial: 'stage07', // 부스러기 · 배식대 숨기 · 서랍장 안내 (js/data/tutorial.js)
    });
  }

  create() {
    this.drawRoom();
    super.create();

    // 높이 있는 것: 서랍장, 조리대, 식탁 4개, 사물함 (배식대는 아래로 들어가 숨는 자리라 해당 없음)
    [DRAWERS, COUNTER, ...TABLES, LOCKER].forEach((rect) => this.addObstacle(rect));

    // 게시판 메모(힌트) · 메뉴판(이야기)은 가까이 가서 쪼아 살펴본다.
    this.addInspectable(KITCHEN_BOARD, STAGE07_CLUES.memo);
    this.addInspectable(MENU, STAGE07_CLUES.menu);

    // 접착제 찾기 → 조리대에서 키 조각 결합 → 사물함에서 임시 출입증
    this.peckables.push({ area: DRAWERS, onPeck: () => this.openDrawer() });
    this.peckables.push({ area: COUNTER, onPeck: () => this.combineKey() });
    this.peckables.push({ area: LOCKER, onPeck: () => this.openLocker() });

    // 바닥 부스러기: 걸어서 닿으면 저절로 먹고 포만감(비행 불가)이 된다. 체크포인트로 돌아가면 다시 생긴다.
    this.fullLeft = 0;
    this.crumbs = CRUMBS.map(([x, y]) => {
      const sprite = this.add.rectangle(x, y, 22, 22).setVisible(false);
      this.physics.add.existing(sprite, true);
      const crumb = { sprite, graphic: drawCrumbs(this, x, y), eaten: false };
      this.physics.add.overlap(this.gugu.sprite, sprite, () => this.eat(crumb));
      return crumb;
    });
    // 스태미나 막대 아래에 포만감 표시 (이 스테이지는 경계 게이지를 쓰지 않아 그 자리가 비어 있다)
    this.fullText = this.add.text(this.hud.barX, this.hud.alertY, '배불러!', { ...TEXT.small, color: CSS_COLORS.red })
      .setDepth(90).setVisible(false);

    // 조작 안내에서 강조할 물건 (js/data/tutorial.js): 남아 있는 부스러기, 배식대, 서랍장
    this.tutorialTargets.crumbs = () => this.crumbs.filter((c) => !c.eaten)
      .map((c) => ({ x: c.sprite.x, y: c.sprite.y, width: 30, height: 30 }));
    this.tutorialTargets.serving = [SERVING];
    this.tutorialTargets.drawers = [DRAWERS];

    // 조리원: 주방과 배식대 사이를 돈다. 학생처럼 따라 보지만 쫓아내기는 하지 않는다.
    this.npcs.push(new Npc(this, [
      { x: 250, y: 300 }, { x: 980, y: 300 }, { x: 980, y: 560 },
    ], 80, drawCook));

    // 식당 학생 3명: 식탁 사이 세로 · 가로 통로, 배식대 오른쪽을 오간다.
    const speed = 100;
    this.addNpc([{ x: 480, y: 340 }, { x: 480, y: 680 }], speed, STUDENT_LOOKS[2]);
    this.addNpc([{ x: 240, y: 500 }, { x: 760, y: 500 }], speed, STUDENT_LOOKS[0]);
    this.addNpc([{ x: 1050, y: 250 }, { x: 1050, y: 560 }], speed, STUDENT_LOOKS[4]);

    // 오른쪽 끝의 출입문. 임시 출입증을 얻으면 열리고, 닿으면 다음 스테이지로 이동한다.
    // Stage 08로 이동한다.
    this.door = this.addDoor(1265, 400, 20, 120, 'Stage08Scene');
  }

  update(time, delta) {
    super.update(time, delta);
    if (this.paused) return;

    // 배식대 밑에 걸어 들어가 있으면 숨는다.
    const { x, y } = this.gugu.sprite;
    const under = Math.abs(x - SERVING.x) <= SERVING.width / 2 && Math.abs(y - SERVING.y) <= SERVING.height / 2;
    this.gugu.setHidden(under && !this.gugu.isFlying);

    if (this.fullLeft > 0) {
      this.fullLeft -= delta;
      if (this.fullLeft <= 0) this.setFull(false);
    }
  }

  // 날고 있을 때는 부스러기를 먹지 않는다.
  eat(crumb) {
    if (crumb.eaten || this.gugu.isFlying) return;
    crumb.eaten = true;
    crumb.graphic.setVisible(false);
    this.setFull(true);
    this.showMessage(MSG.ate);
  }

  setFull(full) {
    this.fullLeft = full ? FULL_TIME : 0;
    this.gugu.cannotFly = full;
    this.fullText.setVisible(full);
  }

  // 포만감 상태로 발각되면 실패 이유가 달라진다.
  caught(message) {
    super.caught(this.fullLeft > 0 ? MSG.fullCaught : message);
  }

  // 체크포인트로 돌아가면 부스러기가 다시 생기고 포만감이 풀린다.
  onRespawn() {
    this.crumbs.forEach((c) => {
      c.eaten = false;
      c.graphic.setVisible(true);
    });
    this.setFull(false);
  }

  // 서랍 3칸 중 구구와 가장 가까운 칸을 연다. 맨 아래 서랍에만 접착제가 있다.
  openDrawer() {
    const h = DRAWERS.height / 3;
    const top = DRAWERS.y - DRAWERS.height / 2;
    const index = Phaser.Math.Clamp(Math.floor((this.gugu.sprite.y - top) / h), 0, 2);
    if (index < 2) {
      this.showMessage(MSG.drawers[index]);
    } else if (inventory.has('glue')) {
      this.showMessage(MSG.glueTaken);
    } else {
      this.giveItem({ id: 'glue', name: '주방 접착제' });
    }
  }

  // 조리대에서 접착제로 마스터키 조각 A · B를 붙인다.
  combineKey() {
    if (inventory.has('master-key')) this.showMessage(MSG.keyDone);
    else if (!inventory.has('master-key-a') || !inventory.has('master-key-b')) this.showMessage(MSG.noPieces);
    else if (!inventory.has('glue')) this.showMessage(MSG.noGlue);
    else this.giveItem({ id: 'master-key', name: '마스터키' });
  }

  // 마스터키로 교직원 사물함을 열면 임시 출입증을 얻고 출입문이 열린다.
  openLocker() {
    if (!inventory.has('master-key')) {
      this.showMessage(MSG.lockerLocked);
    } else if (inventory.has('hq-temp-pass')) {
      this.showMessage(MSG.lockerEmpty);
    } else {
      this.giveItem({ id: 'hq-temp-pass', name: '대학본부 임시 출입증' });
      this.door.open();
    }
  }

  // 방 배치: 위쪽 주방(서랍장 · 조리대 · 게시판) / 가운데 식탁 4개 / 오른쪽 배식대 · 메뉴판 / 오른쪽 아래 사물함 / 바닥 부스러기
  drawRoom() {
    // 바닥: 나무 마루, 출입문 앞 매트 (floors.js)
    drawWoodFloor(this);
    drawDoorMat(this, { x: 1225, y: 400, width: 60, height: 110 });

    const furniture = [
      [DRAWERS, '서랍장', -1, drawDrawers],
      [COUNTER, '조리대', 1, drawKitchenCounter],
      [KITCHEN_BOARD, '주방 게시판', -1, drawBulletinBoard],
      [MENU, '메뉴판', -1, drawChalkboard],
      [SERVING, '배식대', 1, drawServingCounter],
      [LOCKER, '교직원 사물함', -1, drawLocker],
    ];
    furniture.forEach(([f, label, side, draw]) => {
      draw(this, f.x, f.y, f.width, f.height);
      this.add.text(f.x, f.y + side * (f.height / 2 + 14), label, LABEL_STYLE).setOrigin(0.5);
    });
    TABLES.forEach((t) => drawDiningTable(this, t.x, t.y, t.width, t.height));
    this.add.text(480, 360, '식탁', LABEL_STYLE).setOrigin(0.5);
  }
}
