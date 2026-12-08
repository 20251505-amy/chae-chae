import { CSS_COLORS, TEXT } from './style.js';
import { drawWoodFrame } from './frame.js';
import { playClick } from '../systems/sfx.js';

// 화면 아래 가운데의 대사창 (design.md). 나무 창, 말하는 사람 이름은 노란 이름표.
// 대사 안의 [[ ]] 부분은 빨강으로 강조한다 (한 줄짜리 대사만). Enter나 클릭으로 다음 줄로 넘기고, 마지막 줄을 넘기면 닫히며 onDone을 부른다. Esc는 남은 대사를 모두 건너뛴다.
// 스테이지에서 열려 있는 동안에는 게임이 멈춘다 (StageScene).
const BOX_WIDTH = 1000;
const BOX_HEIGHT = 150;
const PADDING = 24;

export default class DialogBox {
  constructor(scene) {
    this.scene = scene;
    this.isOpen = false;

    const { width, height } = scene.scale;
    const top = height - BOX_HEIGHT - 30;
    this.container = scene.add.container(width / 2, top).setDepth(140).setVisible(false);

    const box = scene.add.graphics();
    drawWoodFrame(box, -BOX_WIDTH / 2, 0, BOX_WIDTH, BOX_HEIGHT);

    this.nameTag = scene.add.text(-BOX_WIDTH / 2 + PADDING, 0, '', {
      ...TEXT.normal,
      backgroundColor: CSS_COLORS.yellow,
      padding: { x: 10, y: 2 },
    }).setOrigin(0, 0.5);
    this.text = scene.add.text(-BOX_WIDTH / 2 + PADDING, 30, '', {
      ...TEXT.normal,
      wordWrap: { width: BOX_WIDTH - PADDING * 2 },
      lineSpacing: 6,
    });
    const hint = scene.add.text(BOX_WIDTH / 2 - PADDING, BOX_HEIGHT - 14, 'Esc 건너뛰기   Enter ▶', TEXT.small)
      .setOrigin(1, 1);
    // [[ ]] 강조가 있는 대사는 조각마다 글자를 따로 만들어 한 줄로 잇는다 (강조 조각은 빨강).
    this.pieces = scene.add.container(this.text.x, this.text.y);
    this.container.add([box, this.nameTag, this.text, this.pieces, hint]);

    scene.input.keyboard.on('keydown-ENTER', () => this.next());
    scene.input.keyboard.on('keydown-ESC', () => this.skip());
    scene.input.on('pointerdown', () => this.next());
  }

  skip() {
    if (!this.isOpen) return;
    playClick();
    this.close();
    this.onDone?.();
  }

  // lines: [{ speaker, text }]
  open(lines, onDone = null) {
    this.lines = lines;
    this.index = 0;
    this.onDone = onDone;
    this.isOpen = true;
    this.container.setVisible(true);
    this.render();
  }

  close() {
    this.isOpen = false;
    this.justClosed = true; // 닫을 때 누른 Enter가 구구의 쪼기로 이어지지 않게 한다.
    this.container.setVisible(false);
  }

  next() {
    if (!this.isOpen) return;
    playClick();
    this.index += 1;
    if (this.index < this.lines.length) {
      this.render();
      return;
    }
    this.close();
    this.onDone?.();
  }

  render() {
    const { speaker, text } = this.lines[this.index];
    this.nameTag.setText(speaker);
    this.pieces.removeAll(true);
    if (!text.includes('[[')) {
      this.text.setText(text);
      return;
    }
    // '[[강조]] 나머지'를 나눠 [보통, 강조, 보통, ...] 차례로 놓는다.
    this.text.setText('');
    let x = 0;
    text.split(/\[\[|\]\]/).forEach((part, i) => {
      if (!part) return;
      const color = i % 2 === 1 ? CSS_COLORS.red : CSS_COLORS.navy;
      const piece = this.scene.add.text(x, 0, part, { ...TEXT.normal, color });
      this.pieces.add(piece);
      x += piece.width;
    });
  }
}
