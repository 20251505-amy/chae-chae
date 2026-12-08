import StageScene from './StageScene.js';
import President from '../objects/President.js';
import TimingPanel from '../ui/TimingPanel.js';
import SpeechBubble from '../ui/SpeechBubble.js';
import { STAGE10_CLUES, STAGE10_TALK } from '../data/story.js';
import { stopBgm } from '../systems/bgm.js';
import { playClick } from '../systems/sfx.js';
import { drawDesk, drawPhotoFrame, drawSnackBag, drawVent, drawWindow } from '../objects/props.js';
import { drawRug, drawWoodFloor } from '../objects/floors.js';
import { COLORS, OUTLINE, TEXT } from '../ui/style.js';

// design.md에 따라 도트 도형과 짙은 갈색 외곽선으로 그린다. 물건 이름표는 붙이지 않는다.
const VENT = { x: 640, y: 90 };
const DESK = { x: 640, y: 400, width: 220, height: 120 };
const SNACK_BAG = { x: 640, y: 400 }; // 책상 위 새우깡 봉지
const PHOTO = { x: 550, y: 380, width: 26, height: 20 }; // 책상 위 액자 (이야기 단서)
const BAG_HIT_RANGE = 25; // 날고 있는 구구가 이만큼 가까워지면 봉지에 부딪힌다 (픽셀)
const BALCONY_WINDOW = { x: 1265, y: 400, width: 20, height: 220 };
const PRESIDENT = { x: 1120, y: 400 };
const PAPER_INTERVAL = 1000; // 서류 뭉치를 던지는 간격 (ms)
const PAPER_SPEED = 300; // 서류 뭉치가 1초에 날아가는 픽셀
// 탈출 뒤 대화: 구구가 총장님 앞(창 쪽)으로 걸어가고, 카메라가 둘 가운데로 이만큼 확대한다
const TALK_SPOT = { x: PRESIDENT.x + 70, y: PRESIDENT.y };
const TALK_ZOOM = 2.2;
const WALK_MS = 900;

export default class Stage10Scene extends StageScene {
  constructor() {
    super('Stage10Scene', {
      number: '10',
      name: '대학본부 최상층 총장실',
      start: VENT, // 체크포인트도 환풍구
      startInVent: true,
      alertGauge: true, // 서류 뭉치가 있어 경계 게이지를 쓴다
      tutorial: 'stage10', // 환풍구 · 총장님 시선 안내 (js/data/tutorial.js)
      fitView: true, // 확대하지 않고 방 전체를 보여 준다
    });
  }

  create() {
    this.drawRoom();
    super.create();
    this.npcs.push(new President(this, PRESIDENT.x, PRESIDENT.y));

    // 높이 있는 것: 책상. 날아서 내려앉아야 올라설 수 있다 (새우깡 봉지 · 액자는 책상 위에 있다).
    this.addObstacle(DESK);

    // 총장님이 던지는 서류 뭉치. 경계 게이지가 가득 찬 상태에서 맞으면 환풍구로 돌아간다.
    this.attacking = false;
    this.papers = this.physics.add.group();
    this.physics.add.overlap(this.gugu.sprite, this.papers, (_, paper) => this.hitByPaper(paper));

    // 책상 위 새우깡 봉지를 Enter로 쪼면 타이밍 미니게임이 열린다.
    this.timingPanel = new TimingPanel(this);
    this.panels.push(this.timingPanel);
    this.gotSnack = false;
    this.peckables.push({
      ...SNACK_BAG,
      onPeck: () => this.peckSnackBag(),
    });

    // 책상 위 액자: 쪼면 자세히 볼 수 있다 (비밀번호와는 상관없는 이야기 단서).
    this.addInspectable(PHOTO, STAGE10_CLUES.photo);

    // 조작 안내에서 강조할 물건 (js/data/tutorial.js)
    this.tutorialTargets.vent = [{ x: VENT.x, y: VENT.y, width: 90, height: 60 }];
    this.tutorialTargets.president = [{ x: PRESIDENT.x, y: PRESIDENT.y, width: 70, height: 90 }];
  }

  update(time, delta) {
    if (this.escaped) return;
    super.update(time, delta);
    if (this.paused) return;

    // 새우깡을 꺼낸 뒤 발코니 창문에 닿으면 탈출 → 최종 성공 (총장님과의 대화로 이어진다)
    if (this.gotSnack && this.touchesWindow()) {
      this.escape();
      return;
    }

    // 날고 있는 상태로 봉지에 부딪히면 봉지가 넘어져 즉시 발각된다.
    const { x, y } = this.gugu.sprite;
    if (this.gugu.isFlying
      && Phaser.Math.Distance.Between(x, y, SNACK_BAG.x, SNACK_BAG.y) <= BAG_HIT_RANGE) {
      this.caught('봉지를 넘어뜨렸다! 바스락...');
    }

    // 화면 밖으로 나간 서류 뭉치는 지운다.
    this.papers.getChildren().slice().forEach((paper) => {
      if (!this.physics.world.bounds.contains(paper.x, paper.y)) paper.destroy();
    });
  }

  // 새우깡을 꺼낸 뒤 발각되면 환풍구로 돌아가지 않고, 그 자리에서 총장님의 공격이 시작된다.
  caught(message) {
    if (!this.gotSnack) {
      super.caught(message);
      return;
    }
    if (!this.attacking) this.startAttack();
  }

  startAttack() {
    this.attacking = true;
    this.panels.forEach((p) => { if (p.isOpen) p.close(); });
    this.showMessage('들켰다! 총장님이 서류 뭉치를 던진다! 창문까지 도망쳐!');
    this.throwPaper();
    this.attackTimer = this.time.addEvent({
      delay: PAPER_INTERVAL,
      loop: true,
      callback: () => this.throwPaper(),
    });
  }

  stopAttack() {
    this.attacking = false;
    this.attackTimer?.remove();
    this.papers.clear(true, true);
  }

  // 총장님 자리에서 구구가 있는 쪽으로 서류 뭉치를 던진다.
  throwPaper() {
    const paper = this.add.rectangle(PRESIDENT.x, PRESIDENT.y, 16, 12, COLORS.cream)
      .setStrokeStyle(OUTLINE, COLORS.red);
    this.papers.add(paper);
    const angle = Phaser.Math.Angle.Between(PRESIDENT.x, PRESIDENT.y, this.gugu.sprite.x, this.gugu.sprite.y);
    paper.body.setVelocity(Math.cos(angle) * PAPER_SPEED, Math.sin(angle) * PAPER_SPEED);
    // 날아가는 동안 빙글빙글 돈다 (충돌 판정은 그대로).
    this.tweens.add({ targets: paper, angle: 360, duration: 500, repeat: -1 });
  }

  // 경계 게이지가 가득 찬 상태에서 서류 뭉치에 맞으면 환풍구로 돌아가고, 새우깡도 다시 꺼내야 한다.
  // 게이지가 덜 찼으면 튕겨 나가고 게이지가 오른다.
  hitByPaper(paper) {
    if (!this.attacking) return; // 같은 순간에 여러 장에 맞아도 한 번만 처리한다.
    const { x, y } = paper;
    paper.destroy();
    if (!this.hitByHazard(x, y)) {
      this.showMessage('퍽! 서류 뭉치에 맞았다');
      return;
    }
    this.stopAttack();
    this.gotSnack = false;
    super.caught('서류 뭉치에 맞았다! 새우깡을 놓치고 방생되었다...');
  }

  touchesWindow() {
    const w = BALCONY_WINDOW;
    const area = new Phaser.Geom.Rectangle(w.x - w.width / 2, w.y - w.height / 2, w.width, w.height);
    return Phaser.Geom.Intersects.CircleToRectangle(
      new Phaser.Geom.Circle(this.gugu.sprite.x, this.gugu.sprite.y, this.gugu.sprite.radius), area);
  }

  // 최종 성공: 배경음악이 꺼지고, 게임 화면에서 바로 총장님과의 대화가 이어진다 → 회상 장면 → 엔딩.
  escape() {
    this.escaped = true;
    this.stopAttack();
    this.panels.forEach((p) => { if (p.isOpen) p.close(); });
    stopBgm();
    this.startTalk();
  }

  // 구구가 총장님 앞으로 걸어가 서로 마주 보고, 카메라가 둘 가운데로 확대된 뒤 말풍선으로 대화한다 (Enter · 클릭으로 넘긴다).
  startTalk() {
    const { gugu } = this;
    const president = this.npcs.find((n) => n instanceof President);
    this.bubble.hide();
    gugu.sprite.body.stop();
    gugu.sprite.body.enable = false;
    gugu.setFlying(false);
    gugu.setHidden(false);
    gugu.facing = Math.PI; // 총장님(왼쪽)을 본다
    president.view.clear();
    president.look.setRotation(0); // 창 쪽(구구)을 본다

    this.tweens.add({
      targets: gugu.sprite,
      x: TALK_SPOT.x,
      y: TALK_SPOT.y,
      duration: WALK_MS,
      onUpdate: () => gugu.updateParts(),
    });
    const cam = this.cameras.main;
    cam.setBounds(0, 0, this.scale.width, this.scale.height); // 확대해도 방 밖이 보이지 않게
    cam.pan((PRESIDENT.x + TALK_SPOT.x) / 2, PRESIDENT.y - 20, WALK_MS);
    cam.zoomTo(TALK_ZOOM, WALK_MS);

    const bubbles = {
      gugu: new SpeechBubble(this, gugu.sprite),
      president: new SpeechBubble(this, president.sprite, 34),
    };
    this.add.text(this.scale.width - 20, this.scale.height - 16, 'Enter ▶', TEXT.small).setOrigin(1, 1).setDepth(100);
    let index = -1;
    const next = () => {
      if (index >= 0) playClick();
      index += 1;
      Object.values(bubbles).forEach((b) => b.hide());
      if (index >= STAGE10_TALK.length) {
        this.scene.start('FlashbackScene');
        return;
      }
      const { who, text } = STAGE10_TALK[index];
      bubbles[who].say(text, true);
    };
    this.time.delayedCall(WALK_MS, () => {
      next();
      this.input.keyboard.on('keydown-ENTER', next);
      this.input.on('pointerdown', next);
    });
  }

  // 이미 1개를 꺼냈는데 또 쪼면 2개째를 집은 것이라 즉시 발각된다.
  peckSnackBag() {
    if (this.gotSnack) {
      this.caught('욕심내서 2개째를 집다가 들켰다!');
      return;
    }
    this.timingPanel.open(
      () => {
        this.gotSnack = true;
        this.showMessage('새우깡 1개를 꺼냈다!');
      },
      () => this.caught('바스락! 봉지 소리에 들켰다...'),
    );
  }

  // 방 배치: 위쪽 가운데 천장 환풍구, 가운데 책상, 오른쪽 창가에 총장님, 오른쪽 끝 발코니 창문
  drawRoom() {
    // 바닥: 나무 마루, 책상 아래 큰 러그, 창가(총장님 자리) 러그 (floors.js)
    drawWoodFloor(this);
    drawRug(this, { x: SNACK_BAG.x, y: SNACK_BAG.y, width: 340, height: 200 });
    drawRug(this, { x: PRESIDENT.x, y: PRESIDENT.y, width: 160, height: 240 });

    drawVent(this, VENT.x, VENT.y, 80, 50);

    drawDesk(this, DESK.x, DESK.y, DESK.width, DESK.height);
    drawSnackBag(this, SNACK_BAG.x, SNACK_BAG.y, 34, 28);
    drawPhotoFrame(this, PHOTO.x, PHOTO.y, PHOTO.width, PHOTO.height);


    const w = BALCONY_WINDOW;
    drawWindow(this, w.x, w.y, w.width, w.height);
  }
}
