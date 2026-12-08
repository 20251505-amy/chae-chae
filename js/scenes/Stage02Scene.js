import StageScene from './StageScene.js';
import { STUDENT_LOOKS } from '../objects/studentLooks.js';
import { STAGE02_CLUES, STAGE02_SOFA_EMPTY } from '../data/story.js';
import { notebook } from '../systems/notebook.js';
import { drawBulletinBoard, drawChalkboard, drawDesk, drawPaperScrap, drawSofa } from '../objects/props.js';
import { drawDoorMat, drawRug, drawWoodFloor } from '../objects/floors.js';

// 가구 그림은 props.js. 물건 · 공간 이름표는 붙이지 않는다 (design.md).
// 게시판 · 칠판은 오른쪽 위 UI(스태미나 · 경계 게이지)와 겹치지 않게 조금 아래에 둔다.
const BOARD = { x: 380, y: 110, width: 320, height: 40 }; // 동아리 게시판
const CHALKBOARD = { x: 800, y: 110, width: 240, height: 40 };
const DESK = { x: 640, y: 350, width: 220, height: 100 };
const SOFA = { x: 420, y: 600, width: 200, height: 60 };
const SOFA_NOTE = { x: SOFA.x + 70, y: SOFA.y + SOFA.height / 2 }; // 칠판을 본 뒤 소파 밑에서 삐져나오는 쪽지
const KEYPAD = { x: 1090, y: 570 };

export default class Stage02Scene extends StageScene {
  constructor() {
    super('Stage02Scene', {
      number: '02',
      name: '학생회관 (동아리방)',
      start: { x: 90, y: 360 },
      alertGauge: true, // 미화원 빗자루가 있어 경계 게이지를 쓴다
      tutorial: 'stage02', // 경계 게이지 · 빗자루 안내 (js/data/tutorial.js)
    });
  }

  create() {
    this.drawRoom();
    super.create();

    // 높이 있는 것: 책상, 소파 (날아야 넘어가거나 올라설 수 있다)
    [DESK, SOFA].forEach((rect) => this.addObstacle(rect));

    // 게시판(시간표) · 칠판(낙서가 소파를 가리킴) · 소파 밑 쪽지(비번 규칙)를 이으면 키패드 비밀번호(1821)가 된다.
    // 모두 가까이 가서 쪼아야 살펴볼 수 있다.
    this.addInspectable(BOARD, STAGE02_CLUES.board);
    // 칠판 낙서를 보면 소파 밑에 쪽지 끄트머리가 보이기 시작한다 (체크포인트 · 다시 시작해도 수첩에 있으면 보인다).
    this.sofaNote = null;
    this.peckables.push({
      area: CHALKBOARD,
      onPeck: () => {
        this.inspect(STAGE02_CLUES.chalk);
        this.showSofaNote();
      },
    });
    if (notebook.has(STAGE02_CLUES.chalk.id)) this.showSofaNote();
    // 소파 밑 쪽지는 칠판 낙서("힌트는 소파 밑에")를 본 뒤에만 나온다. 그 전에는 구구가 한마디만 한다.
    this.peckables.push({
      area: SOFA,
      onPeck: () => {
        if (!notebook.has(STAGE02_CLUES.chalk.id)) {
          this.say(STAGE02_SOFA_EMPTY);
          return;
        }
        this.inspect(STAGE02_CLUES.sofa);
        this.sofaNote?.destroy(); // 쪽지를 꺼냈으니 끄트머리 그림을 없앤다
        this.sofaNote = null;
      },
    });

    // 청소 미화원: 책상 둘레 복도를 돌며 3초마다 빗자루를 휘두른다.
    const janitor = this.addJanitor([
      { x: 260, y: 270 }, { x: 1020, y: 270 }, { x: 1020, y: 450 }, { x: 260, y: 450 }, { x: 260, y: 270 },
    ], 80);
    this.tutorialTargets.janitor = () => [{ x: janitor.sprite.x, y: janitor.sprite.y, width: 200, height: 200 }];

    // 동아리방 학생 3명: 게시판 앞, 칠판 앞, 키패드 둘레
    const speed = 100;
    this.addNpc([{ x: 230, y: 210 }, { x: 550, y: 210 }], speed, STUDENT_LOOKS[1]);
    this.addNpc([{ x: 690, y: 210 }, { x: 910, y: 210 }], speed, STUDENT_LOOKS[3]);
    this.addNpc([
      { x: 990, y: 510 }, { x: 1190, y: 510 }, { x: 1190, y: 640 }, { x: 990, y: 640 }, { x: 990, y: 510 },
    ], speed, STUDENT_LOOKS[0]);

    // 오른쪽 끝의 출입문. 키패드를 풀면 열리고, 닿으면 다음 스테이지로 이동한다.
    // Stage 03으로 이동한다.
    const door = this.addDoor(1265, 360, 20, 120, 'Stage03Scene');

    // 연극부 방 키패드. 맞히면 학생증을 얻고 출입문이 열린다.
    this.addKeypad(KEYPAD.x, KEYPAD.y, '1821', () => {
      this.giveItem({ id: 'student-card', name: '학생증 (1차 출입 카드)' });
      door.open();
    });
  }

  // 소파 밑에서 삐져나온 노란 쪽지 끄트머리. 눈에 띄게 살랑살랑 흔들린다. 이미 꺼낸 쪽지면 그리지 않는다.
  showSofaNote() {
    if (this.sofaNote || notebook.has(STAGE02_CLUES.sofa.id)) return;
    this.sofaNote = drawPaperScrap(this, SOFA_NOTE.x, SOFA_NOTE.y);
    this.tweens.add({ targets: this.sofaNote, angle: { from: -10, to: 10 }, duration: 450, ease: 'Sine.easeInOut', yoyo: true, repeat: -1 });
  }

  // 방 배치: 위쪽 벽 게시판, 그 오른쪽 칠판, 가운데 책상, 아래쪽 소파, 오른쪽 아래 키패드
  drawRoom() {
    // 바닥: 나무 마루, 책상 아래 러그, 출입문 앞 매트 (floors.js)
    drawWoodFloor(this);
    drawRug(this, { x: DESK.x, y: DESK.y, width: 300, height: 170 });
    drawDoorMat(this, { x: 1225, y: 360, width: 60, height: 110 });

    const furniture = [
      [BOARD, drawBulletinBoard],
      [CHALKBOARD, drawChalkboard],
      [DESK, drawDesk],
      [SOFA, drawSofa],
    ];
    furniture.forEach(([f, draw]) => draw(this, f.x, f.y, f.width, f.height));
  }
}
