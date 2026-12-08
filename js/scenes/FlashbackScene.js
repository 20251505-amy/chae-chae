// 회상 장면: Stage 10 대화 뒤에 이어진다. 장면(js/data/story.js의 FLASHBACK)마다 그림 하나를 코드로 그리고,
// 위쪽에 짧은 나레이션 한 줄, 인물 머리 위 말풍선으로만 대화한다. Enter · 클릭으로 말풍선을 하나씩 넘기고,
// 장면의 말이 끝나면 다음 장면으로 (화면이 어두워졌다 밝아진다). 마지막 장면이 끝나면 엔딩 화면.
// 한 장면이 끝날 때마다 이 장면을 다음 번호로 다시 시작해 그림 · 말풍선을 깨끗하게 새로 만든다.
import Gugu from '../objects/Gugu.js';
import President from '../objects/President.js';
import { STUDENT_LOOKS } from '../objects/studentLooks.js';
import { drawBench, drawSnackBag, drawWindow } from '../objects/props.js';
import SpeechBubble from '../ui/SpeechBubble.js';
import { drawPixelBox } from '../ui/frame.js';
import { FLASHBACK } from '../data/story.js';
import { COLORS, TEXT } from '../ui/style.js';
import { playClick } from '../systems/sfx.js';

const FADE_MS = 300;
const BUBBLE_SCALE = 1.5; // 그림이 크므로 말풍선도 크게

// 위에서 본 비둘기 (구구와 같은 그림, 목에 하얀 점). facing: 바라보는 쪽 (0 = 오른쪽)
function pigeon(scene, x, y, scale, facing) {
  const g = scene.add.graphics();
  Gugu.drawLook(g, COLORS.pigeon);
  g.fillStyle(COLORS.cream);
  g.fillCircle(7, 0, 3.5);
  return scene.add.container(x, y, [g]).setScale(scale).setRotation(facing);
}

// 위에서 본 사람 (draw: 겉모습을 그리는 함수, 예: 학생 · 총장님)
function person(scene, x, y, scale, facing, draw) {
  const g = scene.add.graphics();
  draw(g);
  return scene.add.container(x, y, [g]).setScale(scale).setRotation(facing);
}

// 장면 바탕 (물건 그림(깊이 -2)보다 아래)
function backdrop(scene, color) {
  scene.add.rectangle(640, 360, 1280, 720, color).setDepth(-10);
}

// 장면마다 그림을 그리고, 말하는 인물의 자리 { who: { x, y, above } }를 돌려준다 (above: 머리 위 말풍선까지)
const ARTS = {
  // 정문 벤치 아래: 보도블록 위 벤치, 그 아래 혼자 웅크린 늙은 구순 (콜록거리며 살짝 떨린다)
  nest(scene) {
    backdrop(scene, COLORS.stone);
    drawBench(scene, 640, 300, 560, 140);
    const gusun = pigeon(scene, 640, 470, 3.2, Math.PI);
    scene.tweens.add({ targets: gusun, angle: 186, duration: 140, yoyo: true, repeat: -1, repeatDelay: 1200 });
    return { gusun: { x: 640, y: 470, above: 70 } };
  },
  // 어두운 방, 동그란 빛 아래: 자두색 그림자 망토를 쓴 보스와 그 앞의 어린 구구. 망토 아래로 목의 하얀 점이 보인다
  mission(scene) {
    backdrop(scene, COLORS.navy);
    scene.add.ellipse(640, 420, 760, 300, COLORS.cream, 0.15);
    pigeon(scene, 460, 400, 3.6, 0);
    const cape = scene.add.graphics();
    cape.fillStyle(COLORS.plum);
    cape.fillEllipse(440, 400, 110, 120);
    cape.fillStyle(COLORS.cream);
    cape.fillCircle(460 + 7 * 3.6, 400, 3.5 * 3.6); // 목의 하얀 점
    pigeon(scene, 820, 420, 2.4, Math.PI);
    return { boss: { x: 460, y: 400, above: 80 }, gugu: { x: 820, y: 420, above: 55 } };
  },
  // 아주 오래전 (빛바랜 노란빛): 잔디 위 벤치에 앉은 학생, 그 앞에서 새우깡을 받는 젊은 구순
  bench(scene) {
    backdrop(scene, COLORS.grass);
    drawBench(scene, 640, 300, 520, 130);
    person(scene, 560, 300, 2.6, Math.PI / 2, STUDENT_LOOKS[0]);
    drawSnackBag(scene, 660, 420, 40, 34);
    pigeon(scene, 780, 450, 2.8, Math.PI);
    scene.add.rectangle(640, 360, 1280, 720, COLORS.yellow, 0.15).setDepth(50); // 빛바랜 옛날 느낌
    return { student: { x: 560, y: 300, above: 70 }, gusun: { x: 780, y: 450, above: 60 } };
  },
  // 다시 총장실 창가: 나무 바닥, 오른쪽 창문, 마주 보는 총장님과 구구, 구구 옆 새우깡 봉지
  office(scene) {
    backdrop(scene, COLORS.gray);
    drawWindow(scene, 1060, 360, 30, 320);
    person(scene, 700, 380, 3, 0, President.drawBody);
    pigeon(scene, 900, 400, 2.4, Math.PI);
    drawSnackBag(scene, 960, 470, 40, 34);
    return { president: { x: 700, y: 380, above: 90 }, gugu: { x: 900, y: 400, above: 55 } };
  },
};

export default class FlashbackScene extends Phaser.Scene {
  constructor() {
    super('FlashbackScene');
  }

  // data.index: 몇 번째 장면인지 (처음은 0)
  create(data) {
    this.index = data?.index ?? 0;
    const part = FLASHBACK[this.index];
    const spots = ARTS[part.art](this);

    // 나레이션: 왼쪽 위 크림 도트 칸에 짧게 / 넘기기 안내: 오른쪽 아래 크림 도트 칸
    if (part.caption) this.label(24, 24, part.caption, TEXT.normal);
    this.label(this.scale.width - 24, this.scale.height - 24, 'Enter ▶', TEXT.small, true);

    this.bubbles = {};
    Object.entries(spots).forEach(([who, spot]) => {
      this.bubbles[who] = new SpeechBubble(this, spot, spot.above);
      this.bubbles[who].container.setScale(BUBBLE_SCALE);
    });

    this.line = -1;
    this.busy = true; // 화면이 밝아지는 동안은 넘기지 않는다
    this.cameras.main.fadeIn(FADE_MS);
    this.time.delayedCall(FADE_MS, () => {
      this.busy = false;
      this.next(false);
    });
    this.input.keyboard.on('keydown-ENTER', () => this.next());
    this.input.on('pointerdown', () => this.next());
  }

  // 크림 도트 칸 안의 글. (x, y)는 칸의 왼쪽 위, fromBottomRight이면 오른쪽 아래 모서리
  label(x, y, text, style, fromBottomRight = false) {
    const t = this.add.text(16, 12, text, style);
    const w = t.width + 32;
    const h = t.height + 24;
    const box = this.add.graphics();
    drawPixelBox(box, 0, 0, w, h, COLORS.cream);
    const left = fromBottomRight ? x - w : x;
    const top = fromBottomRight ? y - h : y;
    this.add.container(left, top, [box, t]).setDepth(90);
  }

  // 다음 말풍선. 이 장면의 말이 끝나면 다음 장면, 마지막 장면이면 엔딩으로 간다.
  next(click = true) {
    if (this.busy) return;
    if (click) playClick();
    const { lines } = FLASHBACK[this.index];
    this.line += 1;
    Object.values(this.bubbles).forEach((b) => b.hide());
    if (this.line < lines.length) {
      const { who, text } = lines[this.line];
      this.bubbles[who].say(text, true);
      return;
    }
    this.busy = true;
    this.cameras.main.fadeOut(FADE_MS);
    this.time.delayedCall(FADE_MS, () => {
      if (this.index + 1 < FLASHBACK.length) this.scene.restart({ index: this.index + 1 });
      else this.scene.start('EndingScene');
    });
  }
}
