import { COLORS, OUTLINE, TEXT } from '../ui/style.js';
import { drawWoodFrame } from '../ui/frame.js';
import { playClick } from '../systems/sfx.js';
import { startBgm } from '../systems/bgm.js';

// 시작 화면: 일러스트(밤의 총장실) 위에 움직임을 얹는다. 아무 키나 누르거나 클릭하면 이야기 장면으로 간다.
//   - 배경: assets/title/title_bg.png (워터마크를 지운 그림)
//   - 왼쪽 아래: 잠입 비둘기 구구가 발을 축으로 앞뒤로 흔들린다
//   - 위: 제목 그림이 통통 튀며 나타난 뒤 위아래로 흔들린다
//   - 가운데: 새우깡 봉지 둘레가 빛나고 별이 반짝인다
//   - 아래: "아무 키나 누르거나 클릭하면 시작" 판이 커졌다 작아지고, 양쪽 화살표가 콕콕 가리킨다
const ART = 'assets/title/';
const ART_SCALE = 0.975; // 원본 그림(1313×736)을 1280×720 화면에 맞춘 비율
const GUGU = { x: 320, y: 668 }; // 구구 발 위치
const LOGO = { x: 640, y: 195, scale: 0.5 };
const BAG = { x: 634, y: 495 }; // 받침대 위 새우깡 봉지

export default class TitleScene extends Phaser.Scene {
  constructor() {
    super('TitleScene');
  }

  preload() {
    this.load.image('title_bg', `${ART}title_bg.png`);
    this.load.image('title_gugu', `${ART}title_gugu.png`);
    this.load.image('title_logo', `${ART}title_logo.png`);
  }

  create() {
    const { width, height } = this.scale;
    this.add.image(0, 0, 'title_bg').setOrigin(0).setDisplaySize(width, height);
    this.drawBagShine();
    this.drawGugu();
    this.drawLogo();
    this.drawStartPrompt();
    // 시작 화면부터 배경음악을 튼다. 브라우저가 첫 입력 전까지 소리를 막으면 첫 키 · 클릭 때부터 들린다.
    // 한 번 틀면 이야기 · 스테이지 · 엔딩을 지나 처음으로 돌아와도 끊기지 않는다.
    startBgm();

    this.input.keyboard.once('keydown', this.startGame, this);
    this.input.once('pointerdown', this.startGame, this);
  }

  // 새우깡 봉지: 노란 빛이 숨 쉬듯 커졌다 작아지고, 둘레에 별이 반짝인다.
  drawBagShine() {
    const glow = this.add.circle(BAG.x, BAG.y, 110, COLORS.yellow, 0.22).setBlendMode(Phaser.BlendModes.ADD);
    this.tweens.add({ targets: glow, scale: { from: 0.85, to: 1.1 }, alpha: { from: 0.6, to: 1 }, duration: 900, ease: 'Sine.easeInOut', yoyo: true, repeat: -1 });

    [[-100, -60], [95, -80], [-90, 50], [100, 30], [0, -115]].forEach(([dx, dy], i) => {
      const sparkle = this.add.star(BAG.x + dx, BAG.y + dy, 4, 4, 14, COLORS.yellow).setScale(0);
      this.tweens.add({
        targets: sparkle, scale: 1, angle: 45, duration: 500, delay: i * 260, ease: 'Sine.easeInOut', yoyo: true, repeat: -1, repeatDelay: 400,
      });
    });
  }

  // 잠입 비둘기 구구: 발을 축으로 앞뒤로 흔들리며 살금살금 다가간다.
  drawGugu() {
    const gugu = this.add.image(GUGU.x, GUGU.y, 'title_gugu').setOrigin(0.5, 0.95).setScale(ART_SCALE);
    this.tweens.add({ targets: gugu, angle: { from: -8, to: 8 }, duration: 650, ease: 'Sine.easeInOut', yoyo: true, repeat: -1 });
  }

  // 제목 그림: 통통 튀며 나타난 뒤 위아래로 흔들린다.
  drawLogo() {
    const logo = this.add.image(LOGO.x, LOGO.y, 'title_logo').setScale(0);
    this.tweens.add({
      targets: logo,
      scale: LOGO.scale,
      duration: 700,
      ease: 'Back.easeOut',
      onComplete: () => this.tweens.add({
        targets: logo, y: logo.y + 14, duration: 900, ease: 'Sine.easeInOut', yoyo: true, repeat: -1,
      }),
    });
  }

  // "아무 키나 누르거나 클릭하면 시작" 판: 숨 쉬듯 커졌다 작아지고, 양쪽 화살표가 판을 콕콕 가리킨다.
  drawStartPrompt() {
    const { width, height } = this.scale;
    const text = this.add.text(0, 0, '아무 키나 누르거나 클릭하면 시작', TEXT.normal).setOrigin(0.5);
    const w = text.width + 60;
    const plate = this.add.graphics();
    drawWoodFrame(plate, -w / 2, -26, w, 52);
    const box = this.add.container(width / 2, height - 52, [plate, text]);
    this.tweens.add({ targets: box, scale: { from: 1, to: 1.07 }, duration: 600, ease: 'Sine.easeInOut', yoyo: true, repeat: -1 });

    [-1, 1].forEach((side) => {
      const arrow = this.add.triangle(width / 2 + side * (w / 2 + 34), height - 52, 0, -12, 0, 12, -side * 18, 0, COLORS.yellow)
        .setStrokeStyle(OUTLINE, COLORS.navy);
      if (side > 0) arrow.setOrigin(0, 0.5);
      this.tweens.add({ targets: arrow, x: arrow.x - side * 12, duration: 400, ease: 'Sine.easeInOut', yoyo: true, repeat: -1 });
    });
  }

  startGame() {
    playClick();
    this.scene.start('StoryScene');
  }
}
