import StageScene from './StageScene.js';
import { STUDENT_LOOKS } from '../objects/studentLooks.js';
import { STAGE04_CLUES } from '../data/story.js';
import { drawBook, drawBookshelf, drawDesk, drawPcDesk } from '../objects/props.js';
import { drawDoorMat, drawRug, drawWoodFloor } from '../objects/floors.js';
import { TEXT } from '../ui/style.js';
import { notebook } from '../systems/notebook.js';

// 가구 그림은 props.js, 이름표는 design.md의 작은 글씨로 그린다.
const LABEL_STYLE = TEXT.small;
// 위쪽에 높은 책장 3개. 가운데 책장 꼭대기 칸에서 책을 정리한다.
const SHELF_SIZE = { width: 320, height: 70 };
const SHELVES = [290, 640, 990].map((x) => ({ x, y: 170, ...SHELF_SIZE }));
const PUZZLE_SHELF = SHELVES[1];
const READING_DESKS = [{ x: 480, y: 420, width: 200, height: 80 }, { x: 800, y: 420, width: 200, height: 80 }];
const CARD_DESK = READING_DESKS[1]; // 대출 카드가 놓인 열람 책상
const PC_DESK = { x: 150, y: 600, width: 120, height: 60 };
const LIBRARIAN_DESK = { x: 1000, y: 620, width: 200, height: 60 };
const PC_CODE = '5991'; // 잠금 1: 대출 카드의 첫 대출 해 1995를 거꾸로
const DRAWER_CODE = '1348'; // 잠금 2: 청구기호 맨 앞자리를 작은 수부터 (181.5 · 370.1 · 498.2 · 812.6)

// 꼭대기 칸에 누워 있는 책 4권 (왼쪽부터). order: 정답 순서에서 몇 번째 칸인지 (청구기호 작은 수부터).
// 청구기호와 표지 그림은 story.js의 검색 PC 화면 · 표지 카드와 맞춘다.
const BOOKS = [
  { shape: 'star', order: 3 }, // 「비둘기와 약속」 812.6
  { shape: 'circle', order: 1 }, // 「교육학 개론」 370.1
  { shape: 'triangle', order: 2 }, // 「비둘기 도감」 498.2
  { shape: 'square', order: 0 }, // 「아동 심리」 181.5
];
const LYING_X = [-120, -40, 40, 120]; // 누워 있는 책 자리 (책장 가운데 기준)
const LYING_Y = 16;
const SLOTS = [-60, -20, 20, 60].map((x) => ({ x, y: -14 })); // 빈 칸 (왼쪽부터 차례로 꽂힌다)
const BOOK_PECK_RANGE = 50; // 이만큼 가까운 누워 있는 책을 쫀다

export default class Stage04Scene extends StageScene {
  constructor() {
    super('Stage04Scene', {
      number: '04',
      name: '학술정보관 (도서관)',
      start: { x: 60, y: 400 },
      alertGauge: true, // 날갯짓 소음으로 차는 정숙 게이지와 사서 카트
      alertLabel: '정숙',
      alertRise: 70, // 1초에 70: 약 1.4초 날면 가득 찬다 (날기 2초보다 빠르다)
      tutorial: 'stage04', // 정숙 게이지 · 책 카트 · 가구 위 내려앉기 · 책 꽂기 안내 (js/data/tutorial.js)
    });
  }

  create() {
    this.drawRoom();
    super.create();

    // 높은 책장 3개, 열람 책상 2개, 검색 PC 책상, 사서 데스크 (날아야 넘어가거나 올라설 수 있다)
    this.puzzleShelf = SHELVES.map((s) => this.addObstacle(s))[1];
    [...READING_DESKS, PC_DESK, LIBRARIAN_DESK].forEach((rect) => this.addObstacle(rect));

    // 잠금장치 두 개 (검색 PC 로그인 · 사서 데스크 서랍). 둘 다 열어야 책을 꽂을 수 있다. 체크포인트로 돌아가도 열린 채로 남는다.
    this.pcOpen = false;
    this.drawerOpen = false;

    // ① 사서 데스크 메모 → ② 대출 카드 → ③ 검색 PC(5991) 속 청구기호 → ④ 사서 데스크 서랍(1348) 속 표지 카드
    // → 책 정리 (story.js). 모두 가까이 가서 쪼아야 살펴볼 수 있다.
    this.peckables.push({ area: PC_DESK, onPeck: () => this.peckPc() });
    this.peckables.push({ area: LIBRARIAN_DESK, onPeck: () => this.peckLibrarianDesk() });
    this.addInspectable(CARD_DESK, STAGE04_CLUES.card);
    READING_DESKS.filter((d) => d !== CARD_DESK).forEach((area) => {
      this.peckables.push({ area, onPeck: () => this.showMessage('아무것도 없다… 과자 부스러기도 없네구구') });
    });

    // 꼭대기 칸 책 정리. 책장 위에 올라서서 누워 있는 책을 쪼면 왼쪽 빈 칸부터 차례로 밀어 넣는다.
    this.books = BOOKS.map((b, i) => ({ ...b, lying: i, slot: null, graphic: null }));
    this.slotted = [];
    this.books.forEach((book) => this.placeBook(book));
    this.peckables.push({ area: PUZZLE_SHELF, onPeck: () => this.pushBook() });

    // 사서: 카트를 밀며 책장 아래 통로와 열람 책상 둘레를 돈다.
    this.librarian = this.addLibrarian([
      { x: 160, y: 260 }, { x: 1120, y: 260 }, { x: 1120, y: 520 }, { x: 160, y: 520 }, { x: 160, y: 260 },
    ], 80);
    this.wasQuietFull = false;

    // 조작 안내에서 강조할 물건 (js/data/tutorial.js)
    this.tutorialTargets.librarian = () => [{ x: this.librarian.sprite.x, y: this.librarian.sprite.y, width: 140, height: 140 }];
    this.tutorialTargets.puzzleShelf = [PUZZLE_SHELF];

    // 열람실 학생 2명: 열람 책상 사이 통로를 오르내리고, 아래쪽을 좌우로 오간다.
    const speed = 100;
    this.addNpc([{ x: 640, y: 380 }, { x: 640, y: 680 }], speed, STUDENT_LOOKS[1]);
    this.addNpc([{ x: 300, y: 680 }, { x: 860, y: 680 }], speed, STUDENT_LOOKS[3]);

    // 오른쪽 끝의 출입문. 책을 바르게 꽂으면 열리고, 닿으면 다음 스테이지로 이동한다.
    // Stage 05로 이동한다.
    this.door = this.addDoor(1265, 400, 20, 120, 'Stage05Scene');
  }

  update(time, delta) {
    super.update(time, delta);
    // 정숙 게이지가 가득 차면 사서가 2초 동안 소리 난 곳(그때 구구가 있던 곳)을 쳐다본다.
    // 게이지가 줄었다가 다시 가득 차야 또 쳐다본다.
    const full = this.alertFull;
    if (full && !this.wasQuietFull) {
      this.librarian.distract(this.gugu.sprite.x, this.gugu.sprite.y);
      this.showMessage('쉿! 사서가 소리 난 쪽을 쳐다본다');
    }
    this.wasQuietFull = full;
  }

  // 책장 위에서 가장 가까운 누워 있는 책을 왼쪽 빈 칸에 밀어 넣는다.
  // 4칸이 다 차면 순서를 확인하고, 틀리면 책이 모두 다시 튀어나온다.
  pushBook() {
    if (this.solved) return;
    if (this.standingOn !== this.puzzleShelf) {
      this.showMessage('책은 높은 책장 위에 있다. 날아서 올라가자');
      return;
    }
    const left = [this.pcOpen, this.drawerOpen].filter((open) => !open).length;
    if (left) {
      this.showMessage(`책이 꿈쩍도 안 한다. 자물쇠가 ${left}개 남았다구구`);
      return;
    }
    const { x, y } = this.gugu.sprite;
    const distance = (b) => Phaser.Math.Distance.Between(x, y, PUZZLE_SHELF.x + LYING_X[b.lying], PUZZLE_SHELF.y + LYING_Y);
    const book = this.books
      .filter((b) => b.slot === null && distance(b) <= BOOK_PECK_RANGE)
      .sort((a, b) => distance(a) - distance(b))[0];
    if (!book) return;

    book.slot = this.slotted.length;
    this.slotted.push(book);
    this.placeBook(book);
    if (this.slotted.length < this.books.length) return;

    if (this.slotted.every((b, i) => b.order === i)) {
      this.solved = true;
      this.giveItem({ id: 'vent-blueprint', name: '캠퍼스 환풍구 설계도' });
      this.door.open();
      return;
    }
    this.showMessage('책이 우르르 튀어나왔다! 순서가 틀렸나 봐');
    this.slotted = [];
    this.books.forEach((b) => {
      b.slot = null;
      this.placeBook(b);
    });
  }

  // 검색 PC: 로그인 비밀번호를 풀면 열리고, 청구기호 검색 결과를 볼 수 있다.
  peckPc() {
    if (this.pcOpen) {
      this.inspect(STAGE04_CLUES.pc);
      return;
    }
    this.keypadPanel.open(PC_CODE, () => {
      this.pcOpen = true;
      this.inspect(STAGE04_CLUES.pc);
    });
  }

  // 사서 데스크: 처음에는 위에 놓인 메모를 보고, 그다음부터는 서랍 숫자 자물쇠를 연다 (메모는 수첩에서 다시 볼 수 있다).
  peckLibrarianDesk() {
    if (!notebook.has(STAGE04_CLUES.memo.id)) {
      this.inspect(STAGE04_CLUES.memo);
      return;
    }
    if (this.drawerOpen) {
      this.inspect(STAGE04_CLUES.covers);
      return;
    }
    this.keypadPanel.open(DRAWER_CODE, () => {
      this.drawerOpen = true;
      this.inspect(STAGE04_CLUES.covers);
    });
  }

  // 책을 누워 있는 자리나 꽂힌 칸에 다시 그린다.
  placeBook(book) {
    book.graphic?.destroy();
    const standing = book.slot !== null;
    const pos = standing ? SLOTS[book.slot] : { x: LYING_X[book.lying], y: LYING_Y };
    book.graphic = drawBook(this, PUZZLE_SHELF.x + pos.x, PUZZLE_SHELF.y + pos.y, book.shape, standing);
  }

  // 방 배치: 위쪽 높은 책장 3개, 가운데 열람 책상 2개, 왼쪽 아래 검색 PC, 오른쪽 아래 사서 데스크, 오른쪽 끝 출입문
  drawRoom() {
    // 바닥: 나무 마루, 열람 책상 아래 러그, 출입문 앞 매트 (floors.js)
    drawWoodFloor(this);
    drawRug(this, { x: 640, y: 420, width: 600, height: 150 });
    drawDoorMat(this, { x: 1225, y: 400, width: 60, height: 110 });

    SHELVES.forEach((s) => {
      const puzzle = s === PUZZLE_SHELF;
      drawBookshelf(this, s.x, s.y, s.width, s.height, puzzle ? { books: false, slots: SLOTS } : {});
      this.add.text(s.x, s.y + s.height / 2 + 14, puzzle ? '정리 중인 책장 (꼭대기 칸)' : '높은 책장', LABEL_STYLE)
        .setOrigin(0.5);
    });
    READING_DESKS.forEach((d) => drawDesk(this, d.x, d.y, d.width, d.height, { papers: d === CARD_DESK }));
    this.add.text(640, 480, '열람 책상', LABEL_STYLE).setOrigin(0.5);

    const p = PC_DESK;
    drawPcDesk(this, p.x, p.y, p.width, p.height);
    this.add.text(p.x, p.y - p.height / 2 - 14, '검색 PC', LABEL_STYLE).setOrigin(0.5);

    const l = LIBRARIAN_DESK;
    drawDesk(this, l.x, l.y, l.width, l.height);
    this.add.text(l.x, l.y + l.height / 2 + 14, '사서 데스크', LABEL_STYLE).setOrigin(0.5);
  }
}
