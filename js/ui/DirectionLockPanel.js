// 방향 자물쇠 창. 자물쇠를 Enter로 쪼면 열린다.
// 방향키 / WASD로 자물쇠를 네 번 민다. 틀리면 처음부터 다시 민다. Enter로 닫는다. 게임은 멈추지 않는다.
// design.md에 따라 키패드 창과 같은 나무 창, 크림 도트 칸, 짙은 갈색 글자로 그린다.
import { COLORS, CSS_COLORS, TEXT } from './style.js';
import { drawWoodFrame, drawPixelBox } from './frame.js';

const ARROWS = {
  ArrowUp: '↑', KeyW: '↑',
  ArrowDown: '↓', KeyS: '↓',
  ArrowLeft: '←', KeyA: '←',
  ArrowRight: '→', KeyD: '→',
};
const CELL = 60;
const STEP = 70; // 칸 크기 + 간격

export default class DirectionLockPanel {
  constructor(scene, title) {
    this.scene = scene;
    this.isOpen = false;

    const { width, height } = scene.scale;
    this.container = scene.add.container(width / 2, height / 2).setDepth(110).setVisible(false);
    // 팝업 뒤를 짙은 갈색 35%로 어둡게 한다.
    this.container.add(scene.add.rectangle(0, 0, width, height, COLORS.navy, 0.35));
    const box = scene.add.graphics();
    drawWoodFrame(box, -170, -120, 340, 240);
    this.container.add(box);
    this.container.add(scene.add.text(0, -80, title, TEXT.normal).setOrigin(0.5));

    // 민 방향이 차례로 들어가는 칸 네 개
    this.slots = [0, 1, 2, 3].map((i) => {
      const x = (i - 1.5) * STEP;
      drawPixelBox(box, x - CELL / 2, -CELL / 2, CELL, CELL, COLORS.cream);
      const text = scene.add.text(x, 0, '', TEXT.large).setOrigin(0.5);
      this.container.add(text);
      return text;
    });
    this.message = scene.add.text(0, 70, '', TEXT.normal).setColor(CSS_COLORS.red).setOrigin(0.5);
    this.container.add(this.message);

    this.container.add(scene.add.text(0, 150, '방향키로 밀기 · Enter로 닫기', TEXT.small)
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
    return { x: this.container.x, y: this.container.y, width: 340, height: 240, screen: true };
  }

  // code: 정답 방향 네 개 (예: '↑←↓←'), onSuccess: 맞혔을 때 실행할 함수
  open(code, onSuccess) {
    this.code = code;
    this.onSuccess = onSuccess;
    this.input = '';
    this.message.setText('');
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
    if (code === 'Enter' || code === 'NumpadEnter') {
      this.close();
      return;
    }
    if (!ARROWS[code]) return;

    if (this.input.length === this.code.length) this.input = ''; // 틀린 뒤 다시 밀기 시작
    this.input += ARROWS[code];
    this.message.setText('');
    this.render();
    if (this.input.length < this.code.length) return;

    if (this.input === this.code) {
      this.close();
      this.onSuccess();
    } else {
      this.message.setText('덜컥! 안 열린다');
    }
  }

  render() {
    this.slots.forEach((slot, i) => slot.setText(this.input[i] ?? ''));
  }
}
