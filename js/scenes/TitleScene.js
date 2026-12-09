import { COLORS, OUTLINE, TEXT } from '../ui/style.js';
import { drawWoodFrame } from '../ui/frame.js';
import { playClick } from '../systems/sfx.js';
import { startBgm } from '../systems/bgm.js';

// 시작 화면: 일러스트(밤의 총장실) 위에 움직임을 얹는다. 아무 키나 누르거나 클릭하면 이야기 장면으로 간다.
//   - 배경: assets/title/title_bg.png (워터마크를 지운 그림)
//   - 왼쪽 아래: 잠입 비둘기 구구가 발을 축으로 앞뒤로 흔들린다
//     (이스터에그: 구구를 마우스로 5번 누르면 화면을 돌아다니다 제자리로 돌아온다)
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
    // 구구를 누를 때는 시작하지 않는다 (이스터에그 횟수만 센다)
    this.input.on('pointerdown', (pointer, over) => {
      if (!over.includes(this.gugu)) this.startGame();
    });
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
    this.gugu = gugu;
    this.swayGugu();

    // 이스터에그: 마우스로 5번 누르면 화면을 돌아다닌다 (돌아다니는 동안 누른 것은 세지 않는다)
    let taps = 0;
    gugu.setInteractive({ pixelPerfect: true });
    gugu.on('pointerdown', () => {
      if (this.wandering || ++taps < 5) return;
      taps = 0;
      this.wanderGugu();
    });
  }

  swayGugu() {
    this.gugu.setAngle(-8);
    this.sway = this.tweens.add({ targets: this.gugu, angle: 8, duration: 650, ease: 'Sine.easeInOut', yoyo: true, repeat: -1 });
  }

  // 화면 아래쪽(제목 그림 아래)을 종종걸음으로 몇 군데 돌아다닌 뒤 제자리로 돌아온다.
  wanderGugu() {
    const { width } = this.scale;
    this.wandering = true;
    this.sway.remove();
    this.gugu.setAngle(0);
    this.gugu.setDepth(1); // 돌아다니는 동안 제목 · 시작 판 위로

    const stops = [];
    for (let i = 0; i < 4; i++) {
      stops.push({ x: Phaser.Math.Between(140, width - 140), y: Phaser.Math.Between(560, 690) });
    }
    stops.push(GUGU);

    let from = { x: this.gugu.x, y: this.gugu.y };
    const walks = stops.map((to) => {
      const flip = to.x < from.x;
      const duration = Math.max(300, Phaser.Math.Distance.BetweenPoints(from, to) * 2.2);
      from = to;
      return {
        targets: this.gugu, x: to.x, y: to.y, duration, ease: 'Linear',
        onStart: () => {
          this.gugu.setFlipX(flip);
          // 걸음마다 좌우로 기우뚱
          this.waddle = this.tweens.add({ targets: this.gugu, angle: { from: -10, to: 10 }, duration: 120, yoyo: true, repeat: -1 });
        },
        onComplete: () => this.waddle.remove(),
      };
    });

    this.tweens.chain({
      tweens: walks,
      onComplete: () => {
        this.gugu.setFlipX(false);
        this.gugu.setDepth(0);
        this.wandering = false;
        this.swayGugu();
      },
    });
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
