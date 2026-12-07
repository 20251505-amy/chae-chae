// 구구 머리 위에 잠깐 떴다 사라지는 말풍선. 게임을 멈추지 않는다.
// design.md: 크림 바탕 · 진남색 외곽선 3px · 모서리 12px, 작은 글씨 16px, 아래 꼬리
import { COLORS, OUTLINE, TEXT } from './style.js';

const SHOW_TIME = 2000; // 떠 있는 시간 (ms)
const FADE_TIME = 300;
const PADDING_X = 12;
const PADDING_Y = 6;
const ABOVE = 26; // 구구 가운데에서 말풍선 꼬리 끝까지
const TAIL = 8;
const DEPTH = 90; // 물건 · NPC 위, 화면 UI(창) 아래

export default class SpeechBubble {
  constructor(scene, follow) {
    this.scene = scene;
    this.follow = follow; // 따라다닐 대상 (구구의 sprite)
    this.box = scene.add.graphics();
    this.text = scene.add.text(0, 0, '', TEXT.small).setOrigin(0.5, 1);
    this.container = scene.add.container(0, 0, [this.box, this.text]).setDepth(DEPTH).setVisible(false);
    scene.events.on('postupdate', () => this.place());
  }

  get isShowing() {
    return this.container.visible;
  }

  say(line) {
    this.text.setText(line);
    const width = this.text.width + PADDING_X * 2;
    const height = this.text.height + PADDING_Y * 2;
    this.text.setPosition(0, -TAIL - PADDING_Y);
    this.box.clear();
    this.box.fillStyle(COLORS.cream);
    this.box.lineStyle(OUTLINE, COLORS.navy);
    this.box.fillRoundedRect(-width / 2, -TAIL - height, width, height, 12);
    this.box.strokeRoundedRect(-width / 2, -TAIL - height, width, height, 12);
    this.box.fillTriangle(-7, -TAIL - 1, 7, -TAIL - 1, 0, 0);
    this.box.lineBetween(-7, -TAIL, 0, 0);
    this.box.lineBetween(7, -TAIL, 0, 0);

    this.scene.tweens.killTweensOf(this.container);
    this.timer?.remove();
    this.container.setAlpha(1).setVisible(true);
    this.place();
    this.timer = this.scene.time.delayedCall(SHOW_TIME, () => {
      this.scene.tweens.add({
        targets: this.container,
        alpha: 0,
        duration: FADE_TIME,
        onComplete: () => this.container.setVisible(false),
      });
    });
  }

  // 구구 위에 놓되 화면 밖으로 나가지 않게 한다.
  place() {
    if (!this.container.visible) return;
    const half = this.text.width / 2 + PADDING_X;
    const x = Phaser.Math.Clamp(this.follow.x, half + 4, this.scene.scale.width - half - 4);
    const y = Math.max(this.follow.y - ABOVE, this.text.height + PADDING_Y * 2 + TAIL + 4);
    this.container.setPosition(x, y);
  }
}
