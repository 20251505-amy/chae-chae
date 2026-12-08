import { COLORS, TEXT } from './style.js';
import { createButton } from './button.js';
import { drawWoodFrame } from './frame.js';
import { playClick } from '../systems/sfx.js';

// 가운데 팝업 (design.md: 나무 창에 제목, 한 줄 설명, 버튼 하나). 실패 · 스테이지 클리어 화면에 쓴다.
// 버튼을 누르거나 Enter를 누르면 닫히고 onConfirm을 부른다.
const BOX_WIDTH = 460;
const BOX_HEIGHT = 240;
const TITLE_Y = -70; // 제목 (설명 줄이 있을 때)
const TITLE_ALONE_Y = -30; // 제목 (설명 줄이 없을 때): 창 위쪽 끝(-120)과 버튼 위 끝(43) 사이 가운데쯤

export default class Popup {
  constructor(scene) {
    this.scene = scene;
    this.isOpen = false;

    const { width, height } = scene.scale;
    this.container = scene.add.container(width / 2, height / 2).setDepth(130).setVisible(false);
    this.container.add(scene.add.rectangle(0, 0, width, height, COLORS.navy, 0.35));
    const box = scene.add.graphics();
    drawWoodFrame(box, -BOX_WIDTH / 2, -BOX_HEIGHT / 2, BOX_WIDTH, BOX_HEIGHT);
    this.container.add(box);
    this.title = scene.add.text(0, TITLE_Y, '', TEXT.headline).setOrigin(0.5);
    this.text = scene.add.text(0, -10, '', {
      ...TEXT.normal,
      align: 'center',
      wordWrap: { width: BOX_WIDTH - 40 },
    }).setOrigin(0.5);
    this.container.add([this.title, this.text]);

    scene.input.keyboard.on('keydown', (event) => {
      if (this.isOpen && (event.code === 'Enter' || event.code === 'NumpadEnter')) this.confirm();
    });
  }

  // titleColor: CSS 색 문자열 (style.js의 CSS_COLORS)
  open({ title, titleColor, text, buttonLabel, onConfirm }) {
    this.onConfirm = onConfirm;
    // 설명 줄이 없으면 (Stage 01 클리어) 제목을 창 위쪽 끝과 버튼 사이 가운데에 둔다.
    this.title.setText(title).setColor(titleColor).setY(text ? TITLE_Y : TITLE_ALONE_Y);
    this.text.setText(text);
    this.button?.destroy();
    this.button = createButton(this.scene, 0, 65, `${buttonLabel} (Enter)`, () => this.confirm());
    this.container.add(this.button);
    this.isOpen = true;
    this.container.setVisible(true);
  }

  close() {
    this.isOpen = false;
    this.justClosed = true; // 닫을 때 누른 Enter가 구구의 쪼기로 이어지지 않게 한다.
    this.container.setVisible(false);
  }

  confirm() {
    if (!this.isOpen) return;
    playClick();
    this.close();
    this.onConfirm();
  }
}
