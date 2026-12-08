// 비밀번호 키패드 (자릿수는 정답 길이를 따른다, 보통 4자리). 키패드를 Enter로 쪼면 열린다.
// 숫자 키(0~9)로 바로 누르거나, 방향키 / WASD로 숫자를 고르고 Enter로 쪼아 누른다. Backspace로 마지막 숫자를 지우고, Esc로 닫는다. 게임은 멈추지 않는다.
// design.md에 따라 나무 창, 크림 도트 칸, 짙은 갈색 글자, 노란 선택 테두리로 그린다.
import { COLORS, CSS_COLORS, TEXT } from './style.js';
import { drawWoodFrame, drawPixelBox } from './frame.js';

const LABELS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '닫기', '0', ''];
const COLS = 3;
const CELL = 70;
const STEP = 80; // 칸 크기 + 간격

export default class KeypadPanel {
  constructor(scene) {
    this.scene = scene;
    this.isOpen = false;

    const { width, height } = scene.scale;
    this.container = scene.add.container(width / 2, height / 2).setDepth(110).setVisible(false);
    // 팝업 뒤를 짙은 갈색 35%로 어둡게 한다.
    this.container.add(scene.add.rectangle(0, 0, width, height, COLORS.navy, 0.35));
    const box = scene.add.graphics();
    drawWoodFrame(box, -135, -200, 270, 400);
    this.container.add(box);

    this.display = scene.add.text(0, -155, '', TEXT.large).setOrigin(0.5);
    this.container.add(this.display);

    this.cells = LABELS.map((label, i) => {
      const x = (i % COLS - 1) * STEP;
      const y = -85 + Math.floor(i / COLS) * STEP;
      if (label) {
        drawPixelBox(box, x - CELL / 2, y - CELL / 2, CELL, CELL, COLORS.cream);
        this.container.add(scene.add.text(x, y, label, TEXT.normal).setOrigin(0.5));
      }
      return { x, y, label };
    });

    this.cursor = scene.add.rectangle(0, 0, CELL, CELL).setStrokeStyle(6, COLORS.yellow);
    this.container.add(this.cursor);

    this.container.add(scene.add.text(0, 225, '숫자 키로 입력 · Backspace 지우기 · Esc 닫기', TEXT.small)
      .setColor(CSS_COLORS.cream).setOrigin(0.5));

    // onOpen: 창이 열릴 때 부를 함수 (처음 쓸 때 조작 안내를 띄운다) / blocked: true를 돌려주면 키 입력을 받지 않는다 (조작 안내가 떠 있을 때)
    // 둘 다 장면이 넣는다.
    this.onOpen = null;
    this.blocked = () => false;

    scene.input.keyboard.on('keydown', (event) => {
      if (this.isOpen && !this.blocked()) this.handleKey(event.code);
    });
  }

  // 조작 안내에서 강조할 창 자리 { x, y, width, height } (가운데 기준)
  get area() {
    return { x: this.container.x, y: this.container.y, width: 270, height: 400, screen: true };
  }

  // code: 정답 숫자 문자열 (Stage 03 교탁 서랍 자물쇠는 3자리), onSuccess: 맞혔을 때 실행할 함수
  open(code, onSuccess) {
    this.code = code;
    this.onSuccess = onSuccess;
    this.input = '';
    this.index = 0;
    this.isOpen = true;
    this.container.setVisible(true);
    this.render();
    this.onOpen?.();
  }

  close() {
    this.isOpen = false;
    // 닫을 때 누른 Enter가 구구의 쪼기로 이어져 바로 다시 열리지 않게 한다.
    this.justClosed = true;
    this.container.setVisible(false);
  }

  handleKey(code) {
    const moves = {
      ArrowLeft: [-1, 0], KeyA: [-1, 0],
      ArrowRight: [1, 0], KeyD: [1, 0],
      ArrowUp: [0, -1], KeyW: [0, -1],
      ArrowDown: [0, 1], KeyS: [0, 1],
    };
    if (moves[code]) {
      const [mx, my] = moves[code];
      const col = Phaser.Math.Clamp(this.index % COLS + mx, 0, COLS - 1);
      const row = Phaser.Math.Clamp(Math.floor(this.index / COLS) + my, 0, LABELS.length / COLS - 1);
      this.index = row * COLS + col;
      this.render();
    } else if (code === 'Enter' || code === 'NumpadEnter') {
      this.press(LABELS[this.index]);
    } else if (code === 'Escape') {
      this.close();
    } else if (code === 'Backspace') {
      // 마지막으로 누른 숫자 하나를 지운다.
      this.input = this.input.slice(0, -1);
      this.render();
    } else {
      // 숫자 키 · 숫자패드 키: 그 숫자 칸으로 커서를 옮기고 바로 누른다.
      const digit = code.match(/^(?:Digit|Numpad)(\d)$/)?.[1];
      if (digit === undefined) return;
      this.index = LABELS.indexOf(digit);
      this.press(digit);
    }
  }

  press(label) {
    if (!label) return;
    if (label === '닫기') {
      this.close();
      return;
    }

    this.input += label;
    this.render();
    if (this.input.length < this.code.length) return;

    if (this.input === this.code) {
      this.close();
      this.onSuccess();
    } else {
      this.input = '';
      this.display.setText('틀렸다!');
    }
  }

  render() {
    this.display.setText(this.input.padEnd(this.code.length, '_').split('').join(' '));
    const cell = this.cells[this.index];
    this.cursor.setPosition(cell.x, cell.y);
  }
}
