// 화면 강조 조작 안내. 화면을 진남색 35%로 어둡게 하고, 설명하는 물건 자리만 밝게 뚫어 노란 테두리로 감싼다.
// 그 옆에 설명 창(노란 이름표 + 구구의 설명 + "1/9  Enter ▶")을 띄운다. Enter나 클릭으로 다음 칸으로 넘긴다.
// 열려 있는 동안에는 게임이 멈춘다 (StageScene의 pausePanels).
// design.md의 나무 창 · 노랑 강조 · 22px / 16px 글씨를 따른다.
import { COLORS, CSS_COLORS, TEXT } from './style.js';
import { drawWoodFrame, fillPixelRect } from './frame.js';
import { playClick } from '../systems/sfx.js';

const DEPTH = 200; // 자세히 보기 창 · 대사창 · 키패드 창보다 위
const DIM_ALPHA = 0.35;
const HOLE_PADDING = 8; // 강조 사각형을 물건보다 이만큼 넓힌다
const HIGHLIGHT_WIDTH = 5; // 노란 테두리 두께
const BUBBLE_WIDTH = 440;
const BUBBLE_PADDING = 18;
const BUBBLE_GAP = 16; // 강조 사각형과 설명 창 사이
const SCREEN_MARGIN = 12;

export default class TutorialOverlay {
  // resolveTarget(name): 강조할 사각형 목록 [{ x, y, width, height }] (가운데 기준). 화면에 없으면 빈 목록.
  constructor(scene, resolveTarget) {
    this.scene = scene;
    this.resolveTarget = resolveTarget;
    this.isOpen = false;

    const { width, height } = scene.scale;
    this.dim = scene.add.renderTexture(0, 0, width, height).setOrigin(0).setDepth(DEPTH).setVisible(false);
    this.eraser = scene.make.graphics({}, false); // 뚫을 자리를 그리는 붓 (화면에는 안 그린다)
    this.highlight = scene.add.graphics().setDepth(DEPTH + 1);

    this.bubble = scene.add.container(0, 0).setDepth(DEPTH + 2).setVisible(false);
    this.bubbleBox = scene.add.graphics();
    this.keyTag = scene.add.text(BUBBLE_PADDING, 0, '', {
      ...TEXT.normal,
      backgroundColor: CSS_COLORS.yellow,
      padding: { x: 10, y: 2 },
    }).setOrigin(0, 0.5);
    this.body = scene.add.text(BUBBLE_PADDING, BUBBLE_PADDING + 8, '', {
      ...TEXT.normal,
      wordWrap: { width: BUBBLE_WIDTH - BUBBLE_PADDING * 2 },
      lineSpacing: 6,
    });
    this.footer = scene.add.text(0, 0, '', TEXT.small).setOrigin(1, 1);
    this.bubble.add([this.bubbleBox, this.keyTag, this.body, this.footer]);

    scene.input.keyboard.on('keydown-ENTER', () => this.next());
    scene.input.keyboard.on('keydown-ESC', () => this.skip());
    scene.input.on('pointerdown', () => this.next());
  }

  // Esc: 남은 칸을 모두 건너뛴다.
  skip() {
    if (!this.isOpen) return;
    playClick();
    this.close();
    this.onDone?.();
  }

  // 같은 프레임에 창을 닫은 Enter가 다른 창(키패드 등)의 입력으로 이어지지 않게 막을 때 쓴다.
  get blocksInput() {
    return this.isOpen || this.closedFrame === this.scene.game.loop.frame;
  }

  // steps: [{ target, key, text }] (js/data/tutorial.js). 화면에 없는 물건을 가리키는 칸은 건너뛴다.
  open(steps, onDone = null) {
    this.steps = steps
      .map((step) => ({ ...step, rects: this.resolveTarget(step.target) }))
      .filter((step) => step.rects.length);
    if (!this.steps.length) {
      onDone?.();
      return;
    }
    this.onDone = onDone;
    this.index = 0;
    this.isOpen = true;
    // 이 창을 연 Enter · 클릭(예: 대사창을 닫은 입력)으로 바로 다음 칸이 넘어가지 않게 한다.
    this.openedFrame = this.scene.game.loop.frame;
    this.dim.setVisible(true);
    this.bubble.setVisible(true);
    this.render();
  }

  close() {
    this.isOpen = false;
    this.justClosed = true; // 닫을 때 누른 Enter가 구구의 쪼기로 이어지지 않게 한다.
    this.closedFrame = this.scene.game.loop.frame;
    this.dim.setVisible(false);
    this.highlight.clear();
    this.bubble.setVisible(false);
  }

  next() {
    if (!this.isOpen || this.openedFrame === this.scene.game.loop.frame) return;
    playClick();
    this.index += 1;
    if (this.index < this.steps.length) {
      this.render();
      return;
    }
    this.close();
    this.onDone?.();
  }

  render() {
    const step = this.steps[this.index];
    // 칸마다 다시 구한다: 움직이는 물건을 따라가고, 게임 화면 속 물건이면 장면이 카메라를 그쪽으로 옮긴다.
    const current = this.resolveTarget(step.target);
    const rects = (current.length ? current : step.rects).map((r) => ({
      x: r.x - r.width / 2 - HOLE_PADDING,
      y: r.y - r.height / 2 - HOLE_PADDING,
      width: r.width + HOLE_PADDING * 2,
      height: r.height + HOLE_PADDING * 2,
    }));

    // 화면을 어둡게 칠하고, 강조할 자리만 지운다.
    this.dim.clear();
    this.dim.fill(COLORS.navy, DIM_ALPHA);
    this.eraser.clear();
    rects.forEach((r) => fillPixelRect(this.eraser, r.x, r.y, r.width, r.height, 0xffffff));
    this.dim.erase(this.eraser);

    this.highlight.clear();
    this.highlight.lineStyle(HIGHLIGHT_WIDTH, COLORS.yellow);
    rects.forEach((r) => this.highlight.strokeRect(r.x, r.y, r.width, r.height));

    this.renderBubble(step, rects);
  }

  renderBubble(step, rects) {
    this.keyTag.setText(step.key);
    this.body.setText(step.text);
    this.footer.setText(`${this.index + 1}/${this.steps.length}   Esc 건너뛰기   Enter ▶`);
    const height = this.body.y + this.body.height + BUBBLE_PADDING + 24;
    this.footer.setPosition(BUBBLE_WIDTH - BUBBLE_PADDING, height - 10);

    this.bubbleBox.clear();
    drawWoodFrame(this.bubbleBox, 0, 0, BUBBLE_WIDTH, height);

    const { x, y } = this.placeBubble(rects, height);
    this.bubble.setPosition(x, y);
  }

  // 강조한 자리를 가리지 않게 아래 → 위 → 오른쪽 → 왼쪽 순서로 들어갈 자리를 찾는다.
  placeBubble(rects, height) {
    const { width: sw, height: sh } = this.scene.scale;
    const left = Math.min(...rects.map((r) => r.x));
    const top = Math.min(...rects.map((r) => r.y));
    const right = Math.max(...rects.map((r) => r.x + r.width));
    const bottom = Math.max(...rects.map((r) => r.y + r.height));
    const centerX = (left + right) / 2 - BUBBLE_WIDTH / 2;
    const centerY = (top + bottom) / 2 - height / 2;
    const tag = 20; // 위로 튀어나온 이름표 자리

    const candidates = [
      { x: centerX, y: bottom + BUBBLE_GAP + tag, fits: bottom + BUBBLE_GAP + tag + height <= sh - SCREEN_MARGIN },
      { x: centerX, y: top - BUBBLE_GAP - height, fits: top - BUBBLE_GAP - height - tag >= SCREEN_MARGIN },
      { x: right + BUBBLE_GAP, y: centerY, fits: right + BUBBLE_GAP + BUBBLE_WIDTH <= sw - SCREEN_MARGIN },
      { x: left - BUBBLE_GAP - BUBBLE_WIDTH, y: centerY, fits: left - BUBBLE_GAP - BUBBLE_WIDTH >= SCREEN_MARGIN },
    ];
    const spot = candidates.find((c) => c.fits) ?? { x: centerX, y: sh - height - SCREEN_MARGIN };
    return {
      x: Phaser.Math.Clamp(spot.x, SCREEN_MARGIN, sw - BUBBLE_WIDTH - SCREEN_MARGIN),
      y: Phaser.Math.Clamp(spot.y, SCREEN_MARGIN + tag, sh - height - SCREEN_MARGIN),
    };
  }
}
