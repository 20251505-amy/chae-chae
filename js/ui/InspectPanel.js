import { COLORS, CSS_COLORS, TEXT } from './style.js';
import { drawWoodFrame } from './frame.js';
import { drawPaper, PAPER_WIDTH, PAPER_HEIGHT } from './paperStyles.js';
import { playClick } from '../systems/sfx.js';

// 자세히 보기 창 (design.md). 단서를 찾거나 물건을 쪼아 살펴볼 때 연다.
// 위쪽 가운데 창에는 단서 종류(신문 · 일기 · 쪽지 등)에 맞게 꾸민 종이가 나오고,
// 화면 아래 '구구 배너'에는 왼쪽 구구 일러스트와 함께 구구의 한마디, 오른쪽 아래 "Enter로 닫기"가 나온다.
// Enter를 누르면 닫히고 onClose를 부른다. 열려 있는 동안에는 게임이 멈춘다 (StageScene).
export const GUGU_ART = 'title_gugu'; // 구구 일러스트 (assets/title/title_gugu.png, StageScene이 불러온다)
const PADDING = 28;
const BOX_WIDTH = PAPER_WIDTH + PADDING * 2;
const BOX_HEIGHT = PADDING * 2 + 44 + PAPER_HEIGHT; // 제목 줄 + 종이 칸
const MARGIN = 6; // 화면 가장자리와 구구 배너 사이
const BANNER_HEIGHT = 130;
const ART_WIDTH = 170; // 배너 왼쪽 구구 일러스트 자리
const ART_SCALE = 0.55; // 구구 일러스트 크기 (배너 위로 머리가 살짝 튀어나온다)
const TEXT_PADDING = 24;

export default class InspectPanel {
  constructor(scene) {
    this.scene = scene;
    this.isOpen = false;

    const { width, height } = scene.scale;
    const bannerTop = height - MARGIN - BANNER_HEIGHT;
    // 종이 창은 구구 배너가 있으면 배너 위 남은 칸의 가운데, 없으면 화면 가운데
    this.boxY = { withBanner: bannerTop / 2, alone: height / 2 };
    this.container = scene.add.container(width / 2, this.boxY.withBanner).setDepth(120).setVisible(false);
    // 창 뒤를 짙은 갈색 35%로 어둡게 한다. (창 위치가 바뀌어도 화면 전체를 덮도록 open에서 맞춘다)
    this.backdrop = scene.add.rectangle(0, 0, width, height, COLORS.navy, 0.35);
    this.container.add(this.backdrop);
    const box = scene.add.graphics();
    drawWoodFrame(box, -BOX_WIDTH / 2, -BOX_HEIGHT / 2, BOX_WIDTH, BOX_HEIGHT);
    this.container.add(box);

    const left = -BOX_WIDTH / 2 + PADDING;
    const top = -BOX_HEIGHT / 2 + PADDING;
    this.title = scene.add.text(left, top, '', TEXT.normal);
    // 단서마다 새로 그리는 종이를 담는다.
    this.paper = scene.add.container(0, top + 44 + PAPER_HEIGHT / 2);
    this.container.add([this.title, this.paper]);

    // 구구 배너: 화면 아래 나무 창, 왼쪽 구구 일러스트 · 노란 이름표 '구구' · 한마디 · "Enter로 닫기"
    const bannerWidth = width - MARGIN * 2;
    const frame = scene.add.graphics();
    drawWoodFrame(frame, MARGIN, bannerTop, bannerWidth, BANNER_HEIGHT);
    const art = scene.add.image(MARGIN + ART_WIDTH / 2, height - MARGIN - 8, GUGU_ART)
      .setOrigin(0.5, 1).setScale(ART_SCALE);
    const textLeft = MARGIN + ART_WIDTH;
    const nameTag = scene.add.text(textLeft, bannerTop, '구구', {
      ...TEXT.normal,
      backgroundColor: CSS_COLORS.yellow,
      padding: { x: 10, y: 2 },
    }).setOrigin(0, 0.5);
    this.comment = scene.add.text(textLeft, bannerTop + 30, '', {
      ...TEXT.normal,
      wordWrap: { width: bannerWidth - ART_WIDTH - TEXT_PADDING * 2 },
      lineSpacing: 6,
    });
    const hint = scene.add.text(MARGIN + bannerWidth - TEXT_PADDING, height - MARGIN - 14, 'Enter로 닫기', TEXT.small)
      .setOrigin(1, 1);
    this.speech = scene.add.container(0, 0, [frame, art, nameTag, this.comment, hint]).setDepth(120).setVisible(false);

    scene.input.keyboard.on('keydown-ENTER', () => {
      if (this.isOpen) this.confirm();
    });
  }

  // clue: { title, style, comment, ...종이에 그릴 값 (paperStyles.js) }
  open(clue, onClose = null) {
    this.onClose = onClose;
    this.title.setText(clue.title);
    this.paper.removeAll(true);
    this.paper.add(drawPaper(this.scene, clue));
    this.comment.setText(`"${clue.comment}"`);
    this.isOpen = true;
    this.container.setVisible(true);
    this.speech.setVisible(Boolean(clue.comment)); // 한마디가 없는 단서는 구구 배너를 띄우지 않는다
    const boxY = clue.comment ? this.boxY.withBanner : this.boxY.alone;
    this.container.setY(boxY);
    this.backdrop.setY(this.scene.scale.height / 2 - boxY);
  }

  close() {
    this.isOpen = false;
    this.justClosed = true; // 닫을 때 누른 Enter가 구구의 쪼기로 이어지지 않게 한다.
    this.container.setVisible(false);
    this.speech.setVisible(false);
  }

  confirm() {
    if (!this.speech.visible) playClick(); // 구구 배너(구구의 말)가 떠 있는 창은 소리 없이 닫는다
    this.close();
    this.onClose?.();
  }
}
