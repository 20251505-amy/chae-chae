// 구구 머리 위에 잠깐 떴다 사라지는 말풍선. 게임을 멈추지 않는다.
// hold로 띄우면 사라지지 않고 hide()를 부를 때까지 남는다 (Stage 10 대화). 긴 말은 줄을 바꾼다.
// design.md: 크림 도트 칸 · 짙은 갈색 외곽선 3px, 작은 글씨 16px, 아래 꼬리
import { COLORS, OUTLINE, TEXT } from './style.js';
import { drawPixelBox } from './frame.js';

const SHOW_TIME = 2000; // 떠 있는 시간 (ms)
const FADE_TIME = 300;
const PADDING_X = 12;
const PADDING_Y = 6;
const ABOVE = 26; // 구구 가운데에서 말풍선 꼬리 끝까지
const TAIL = 8;
const HOLD_WRAP = 240; // hold 말풍선의 한 줄 최대 너비
const DEPTH = 80; // 물건 · NPC 위, 게임 화면 쪽 (배너 깊이 89보다 낮아야 확대 · 따라가기 카메라에 그려진다)

export default class SpeechBubble {
  constructor(scene, follow, above = ABOVE) {
    this.scene = scene;
    this.follow = follow; // 따라다닐 대상 (구구의 sprite, 총장님의 sprite 등)
    this.above = above; // 대상 가운데에서 말풍선 꼬리 끝까지
    this.box = scene.add.graphics();
    this.text = scene.add.text(0, 0, '', { ...TEXT.small, align: 'center' }).setOrigin(0.5, 1);
    this.container = scene.add.container(0, 0, [this.box, this.text]).setDepth(DEPTH).setVisible(false);
    scene.events.on('postupdate', () => this.place());
  }

  get isShowing() {
    return this.container.visible;
  }

  say(line, hold = false) {
    this.text.setWordWrapWidth(hold ? HOLD_WRAP : null, true);
    this.text.setText(line);
    const width = this.text.width + PADDING_X * 2;
    const height = this.text.height + PADDING_Y * 2;
    this.text.setPosition(0, -TAIL - PADDING_Y);
    this.box.clear();
    drawPixelBox(this.box, -width / 2, -TAIL - height, width, height, COLORS.cream);
    this.box.fillStyle(COLORS.cream);
    this.box.lineStyle(OUTLINE, COLORS.navy);
    this.box.fillTriangle(-7, -TAIL - 1, 7, -TAIL - 1, 0, 0);
    this.box.lineBetween(-7, -TAIL, 0, 0);
    this.box.lineBetween(7, -TAIL, 0, 0);

    this.scene.tweens.killTweensOf(this.container);
    this.timer?.remove();
    this.container.setAlpha(1).setVisible(true);
    this.place();
    if (hold) return;
    this.timer = this.scene.time.delayedCall(SHOW_TIME, () => {
      this.scene.tweens.add({
        targets: this.container,
        alpha: 0,
        duration: FADE_TIME,
        onComplete: () => this.container.setVisible(false),
      });
    });
  }

  hide() {
    this.scene.tweens.killTweensOf(this.container);
    this.timer?.remove();
    this.container.setVisible(false);
  }

  // 대상 위에 놓되 화면 밖으로 나가지 않게 한다.
  place() {
    if (!this.container.visible) return;
    const half = this.text.width / 2 + PADDING_X;
    const x = Phaser.Math.Clamp(this.follow.x, half + 4, this.scene.scale.width - half - 4);
    const y = Math.max(this.follow.y - this.above, this.text.height + PADDING_Y * 2 + TAIL + 4);
    this.container.setPosition(x, y);
  }
}
