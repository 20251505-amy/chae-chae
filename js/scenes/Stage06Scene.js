import StageScene from './StageScene.js';
import SoundDoor from '../objects/SoundDoor.js';
import { STUDENT_LOOKS } from '../objects/studentLooks.js';
import { STAGE06_CLUES } from '../data/story.js';
import {
  drawEasel, drawFloorKey, drawGrandPiano, drawMusicStand, drawPhotoFrame, drawStatue, drawWall,
} from '../objects/props.js';
import { drawDoorMat, drawWoodFloor } from '../objects/floors.js';
import { TEXT } from '../ui/style.js';

// 가구 그림은 props.js, 이름표는 design.md의 작은 글씨로 그린다.
const LABEL_STYLE = TEXT.small;

// 가운데 세로 벽: 왼쪽 미술관 / 오른쪽 음악관 연습실. 방음문 자리로만 지나갈 수 있다 (날아도 벽은 막힌다).
const WALL_X = 640;
const WALL_WIDTH = 16;
const SOUND_DOOR = { y: 400, height: 100 };

// 미술관: 벽 그림 액자(이야기), 이젤 2개(오른쪽 이젤에 계이름 계단 그림), 조각상
const PAINTING = { x: 320, y: 110, width: 160, height: 44 };
const EASEL_SIZE = { width: 70, height: 60 };
const EASELS = [{ x: 250, y: 250, ...EASEL_SIZE }, { x: 450, y: 250, ...EASEL_SIZE }];
const STAIRS_EASEL = EASELS[1];
const STATUE = { x: 300, y: 580, width: 70, height: 70 };

// 연습실: 그랜드 피아노, 그 앞 바닥 건반 7개(도~시), 보면대(악보)
const PIANO = { x: 930, y: 180, width: 300, height: 110 };
const NOTES = ['도', '레', '미', '파', '솔', '라', '시'];
const KEY_SIZE = { width: 40, height: 50 };
const KEY_Y = 285;
const KEYS = NOTES.map((note, i) => ({ note, x: 810 + i * KEY_SIZE.width, y: KEY_Y }));
const MELODY = ['솔', '미', '도', '레', '미']; // 악보 음표 (story.js의 STAGE06_CLUES.score와 맞춘다)
const KEY_FLASH_MS = 300;
const MUSIC_STAND = { x: 1000, y: 520, width: 60, height: 44 };

// 문 자리를 비우고 남은 벽 조각들 { x, y, width, height } (가운데 기준)
function wallSegments(screenHeight) {
  const top = SOUND_DOOR.y - SOUND_DOOR.height / 2;
  const bottom = SOUND_DOOR.y + SOUND_DOOR.height / 2;
  return [
    { x: WALL_X, y: top / 2, width: WALL_WIDTH, height: top },
    { x: WALL_X, y: (bottom + screenHeight) / 2, width: WALL_WIDTH, height: screenHeight - bottom },
  ];
}

export default class Stage06Scene extends StageScene {
  constructor() {
    super('Stage06Scene', {
      number: '06',
      name: '음악관 & 미술관',
      start: { x: 60, y: 400 },
      tutorial: 'stage06', // 방음문 · 바닥 건반 안내 (js/data/tutorial.js)
    });
  }

  create() {
    this.drawRoom();
    super.create();

    // 가운데 벽은 구구가 통과하지 못한다.
    const walls = this.physics.add.staticGroup();
    wallSegments(this.scale.height).forEach((w) => walls.add(this.add.rectangle(w.x, w.y, w.width, w.height).setVisible(false)));
    this.physics.add.collider(this.gugu.sprite, walls);

    // 방음문: 3초 열림 · 3초 닫힘. 닫히는 순간 문 자리에 있으면 더 걸쳐 있는 쪽으로 튕겨 나간다.
    this.soundDoor = new SoundDoor(this, WALL_X, SOUND_DOOR.y, WALL_WIDTH + 4, SOUND_DOOR.height, this.gugu);
    this.soundDoor.onPinch = () => {
      const { x, y } = this.gugu.sprite;
      this.gugu.knockback(x < WALL_X ? x + 1 : x - 1, y);
      this.showMessage('으악! 방음문에 끼였다');
    };

    // 높이 있는 것: 이젤 2개, 조각상, 피아노, 보면대 (날아야 넘어가거나 올라설 수 있다)
    [...EASELS, STATUE, PIANO, MUSIC_STAND].forEach((rect) => this.addObstacle(rect));

    // 보면대 악보(문제) · 이젤 계이름 계단(읽는 법)을 이으면 밟을 건반 순서가 나온다. 벽 그림은 이야기.
    this.addInspectable(MUSIC_STAND, STAGE06_CLUES.score);
    this.addInspectable(STAIRS_EASEL, STAGE06_CLUES.stairs);
    this.addInspectable(PAINTING, STAGE06_CLUES.painting);

    // 바닥 건반: 걸어서 올라서면 눌린다 (날고 있으면 눌리지 않는다).
    this.played = [];
    this.lastKey = null;
    this.keyGraphics = KEYS.map((k) => drawFloorKey(this, k.x, k.y, KEY_SIZE.width, KEY_SIZE.height));
    this.playedText = this.add.text(PIANO.x, KEY_Y + 45, '', LABEL_STYLE).setOrigin(0.5);
    this.updatePlayedText();

    // 조작 안내에서 강조할 물건 (js/data/tutorial.js): 방음문, 건반 7개와 그 아래 연주 표시
    this.tutorialTargets.soundDoor = [{ x: WALL_X, y: SOUND_DOOR.y, width: 60, height: SOUND_DOOR.height }];
    this.tutorialTargets.floorKeys = [{
      x: (KEYS[0].x + KEYS[KEYS.length - 1].x) / 2,
      y: KEY_Y + 20,
      width: KEYS.length * KEY_SIZE.width,
      height: KEY_SIZE.height + 40,
    }];

    // 미술관 학생 2명: 이젤과 조각상 사이를 좌우로, 방음문 앞쪽을 위아래로 오간다.
    const speed = 100;
    this.addNpc([{ x: 220, y: 340 }, { x: 560, y: 340 }], speed, STUDENT_LOOKS[4]);
    this.addNpc([{ x: 520, y: 430 }, { x: 520, y: 680 }], speed, STUDENT_LOOKS[1]);
    // 연습실 학생 1명: 보면대 둘레를 돈다.
    this.addNpc([
      { x: 760, y: 380 }, { x: 1180, y: 380 }, { x: 1180, y: 640 }, { x: 760, y: 640 }, { x: 760, y: 380 },
    ], speed, STUDENT_LOOKS[3]);

    // 오른쪽 끝의 출입문. 곡을 바르게 연주하면 열리고, 닿으면 다음 스테이지로 이동한다.
    // Stage 07로 이동한다.
    this.door = this.addDoor(1265, 400, 20, 120, 'Stage07Scene');
  }

  update(time, delta) {
    super.update(time, delta);
    if (this.paused) return;
    this.soundDoor.update(delta);

    const { x, y } = this.gugu.sprite;
    const key = this.gugu.isFlying ? null : KEYS.find((k) => Math.abs(x - k.x) <= KEY_SIZE.width / 2
      && Math.abs(y - k.y) <= KEY_SIZE.height / 2) ?? null;
    if (key && key !== this.lastKey) this.pressKey(key);
    this.lastKey = key;
  }

  // 건반을 밟으면 잠깐 노랗게 빛나고 계이름이 차례로 쌓인다. 틀린 음이면 처음부터, 5음을 다 맞히면 성공.
  pressKey(key) {
    const i = KEYS.indexOf(key);
    this.keyGraphics[i].destroy();
    this.keyGraphics[i] = drawFloorKey(this, key.x, key.y, KEY_SIZE.width, KEY_SIZE.height, true);
    this.time.delayedCall(KEY_FLASH_MS, () => {
      this.keyGraphics[i].destroy();
      this.keyGraphics[i] = drawFloorKey(this, key.x, key.y, KEY_SIZE.width, KEY_SIZE.height);
    });
    if (this.solved) return;

    this.played.push(key.note);
    if (MELODY[this.played.length - 1] !== key.note) {
      this.played = [];
      this.showMessage('삑! 틀린 음이다. 처음부터 다시');
    } else if (this.played.length === MELODY.length) {
      this.solved = true;
      this.showMessage('피아노 뚜껑이 열렸다!');
      this.giveItem({ id: 'master-key-b', name: '마스터키 조각 B' });
      this.door.open();
    }
    this.updatePlayedText();
  }

  updatePlayedText() {
    const text = this.solved ? '연주 성공!' : `연주: ${this.played.join(' · ') || '(건반을 밟아 보자)'}`;
    this.playedText.setText(text);
  }

  // 방 배치: 왼쪽 미술관(벽 그림 · 이젤 · 조각상) / 가운데 벽과 방음문 / 오른쪽 연습실(피아노 · 건반 · 보면대) · 출입문
  drawRoom() {
    // 바닥: 나무 마루, 출입문 앞 매트 (floors.js)
    drawWoodFloor(this);
    drawDoorMat(this, { x: 1225, y: 400, width: 60, height: 110 });

    wallSegments(this.scale.height).forEach((w) => drawWall(this, w));
    this.add.text(WALL_X, SOUND_DOOR.y - SOUND_DOOR.height / 2 - 14, '방음문', LABEL_STYLE).setOrigin(0.5);
    this.add.text(320, 690, '미술관', LABEL_STYLE).setOrigin(0.5);
    this.add.text(960, 690, '음악관 연습실', LABEL_STYLE).setOrigin(0.5);

    const p = PAINTING;
    drawPhotoFrame(this, p.x, p.y, p.width, p.height);
    this.add.text(p.x, p.y - p.height / 2 - 14, '벽 그림', LABEL_STYLE).setOrigin(0.5);

    EASELS.forEach((e) => drawEasel(this, e.x, e.y, e.width, e.height));
    EASELS.forEach((e) => this.add.text(e.x, e.y - e.height / 2 - 14, '이젤', LABEL_STYLE).setOrigin(0.5));

    const s = STATUE;
    drawStatue(this, s.x, s.y, s.width, s.height);
    this.add.text(s.x, s.y + s.height / 2 + 14, '조각상', LABEL_STYLE).setOrigin(0.5);

    const pi = PIANO;
    drawGrandPiano(this, pi.x, pi.y, pi.width, pi.height);
    KEYS.forEach((k) => this.add.text(k.x, k.y, k.note, LABEL_STYLE).setOrigin(0.5).setDepth(-2));

    const m = MUSIC_STAND;
    drawMusicStand(this, m.x, m.y, m.width, m.height);
    this.add.text(m.x, m.y + m.height / 2 + 14, '보면대', LABEL_STYLE).setOrigin(0.5);
  }
}
