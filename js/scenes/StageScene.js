import Gugu from '../objects/Gugu.js';
import Clue from '../objects/Clue.js';
import Npc from '../objects/Npc.js';
import Door from '../objects/Door.js';
import Janitor from '../objects/Janitor.js';
import Librarian from '../objects/Librarian.js';
import { drawKeypad } from '../objects/props.js';
import { notebook } from '../systems/notebook.js';
import { inventory } from '../systems/inventory.js';
import NotebookPanel from '../ui/NotebookPanel.js';
import KeypadPanel from '../ui/KeypadPanel.js';
import InspectPanel, { GUGU_ART } from '../ui/InspectPanel.js';
import DialogBox from '../ui/DialogBox.js';
import { STAGE_INTRO, GUGU_BUBBLES } from '../data/story.js';
import Hud from '../ui/Hud.js';
import { drawTopBanner, BANNER_BOTTOM, BANNER_DEPTH } from '../ui/topBanner.js';
import Popup from '../ui/Popup.js';
import TutorialOverlay from '../ui/TutorialOverlay.js';
import SpeechBubble from '../ui/SpeechBubble.js';
import { TUTORIALS } from '../data/tutorial.js';
import { tutorialSeen } from '../systems/tutorialSeen.js';
import { CSS_COLORS, TEXT } from '../ui/style.js';
import { playClick } from '../systems/sfx.js';

const ZOOM = 1.5; // 게임 화면 확대 배율 (design.md '화면 줌인')
const CAMERA_LERP = 0.15; // 카메라가 구구를 따라가는 부드러움 (1이면 바로 붙는다)
const PECK_RANGE = 40; // 구구가 쪼을 수 있는 거리 (픽셀)
const CAUGHT_TIME = 1500; // 시야에 이만큼(ms) 계속 보이면 발각된다
const SEEN_BUBBLE_GAP = 4000; // '보인다' 말풍선은 이만큼(ms) 지나야 다시 뜬다
const IDLE_BUBBLE_TIME = 7000; // 이만큼(ms) 가만히 있으면 혼잣말을 한다
const TIRED_STAMINA = 0.25; // 날다가 스태미나가 이 비율 아래로 내려가면 '날개 아파'
const TUTORIAL_NEAR = 120; // 구구가 물건에서 이만큼(픽셀) 안으로 들어오면 그 물건의 조작 안내를 띄운다

// 경계 게이지: 날갯짓 소음으로 찬다. 빗자루 · 서류 뭉치가 있는 스테이지에서만 쓴다.
const ALERT_MAX = 100;
const ALERT_RISE = 25; // 날고 있을 때 1초에 차는 양
const ALERT_FALL = 10; // 땅에 있을 때 1초에 주는 양
const ALERT_HIT = 40; // 게이지가 덜 찬 상태에서 빗자루 · 서류 뭉치에 맞으면 오르는 양

// 모든 스테이지가 함께 쓰는 탑다운 장면의 바탕.
// 새 스테이지는 이 클래스를 상속하고 key와 스테이지 정보만 넘기면 된다.
export default class StageScene extends Phaser.Scene {
  constructor(key, stage) {
    super(key);
    // { number: '01', name: '정문', start?: { x, y }, startInVent?: true, alertGauge?: true, alertLabel?: '정숙', alertRise?: 70, tutorial?: 'basic', fitView?: true }
    // fitView이면 확대하지 않고 맵 전체를 배너 아래 칸에 맞춰 보여 준다 (Stage 10).
    // tutorial이면 그 조작 안내(js/data/tutorial.js)의 칸을 조건(when)이 맞을 때마다 처음 한 번씩 보여 준다.
    // start가 없으면 화면 가운데에서 시작한다. startInVent이면 환풍구 안에서 날고 있는 상태로 시작한다.
    // alertGauge이면 경계 게이지를 쓰고 화면에 보여 준다. alertLabel은 게이지 이름표 (없으면 '경계').
    // alertRise는 날 때 1초에 차는 양 (없으면 ALERT_RISE).
    this.stage = stage;
  }

  // 구구 배너(자세히 보기 창)의 구구 일러스트. 시작 화면에서 이미 불러왔으면 다시 불러오지 않는다.
  preload() {
    if (!this.textures.exists(GUGU_ART)) this.load.image(GUGU_ART, 'assets/title/title_gugu.png');
  }

  create() {
    drawTopBanner(this, this.stage.number, this.stage.name);

    // 쪼을 수 있는 물건(스위치 · 키패드 등) 목록. 각 스테이지가 { x, y, onPeck() } 형태로 넣는다.
    this.peckables = [];
    this.npcs = [];
    this.students = []; // addNpc로 놓은 학생 (쫓아내기는 학생만 해당)
    this.exposure = 0; // 구구가 시야에 계속 보인 시간 (ms)
    this.stageItems = []; // 이 스테이지에서 얻은 아이템 (클리어 화면에 보여 준다)

    // 체크포인트: 스테이지 시작 위치
    this.checkpoint = this.stage.start ?? { x: this.scale.width / 2, y: this.scale.height / 2 };
    this.gugu = new Gugu(this, this.checkpoint.x, this.checkpoint.y,
      (x, y) => this.handlePeck(x, y));
    if (this.stage.startInVent) this.gugu.enterVent();

    // 높이 있는 물건(건물 · 가구). 걸어서는 지나가지 못하고, 날아서 넘거나 위에 내려앉을 수 있다.
    // 위에 내려앉으면 그 위를 걸을 수 있고, 가장자리를 걸어 나가면 바닥으로 내려온다.
    this.obstacles = this.physics.add.staticGroup();
    this.standingOn = null; // 구구가 올라서 있는 물건
    this.wasFlying = this.gugu.isFlying;
    this.physics.add.collider(this.gugu.sprite, this.obstacles, null,
      (_, obstacle) => !this.gugu.isFlying && obstacle !== this.standingOn);

    this.notebookPanel = new NotebookPanel(this);
    this.keypadPanel = new KeypadPanel(this);
    this.alert = 0;
    this.hud = new Hud(this, this.gugu, () => this.notebookPanel.toggle(), () => this.showHelp(),
      this.stage.alertGauge ? () => this.alert / ALERT_MAX : null, this.stage.alertLabel);
    this.popup = new Popup(this); // 실패 · 클리어 화면
    this.inspectPanel = new InspectPanel(this); // 단서 · 물건 자세히 보기
    this.dialog = new DialogBox(this); // 구구의 대사
    this.tutorial = new TutorialOverlay(this, (name) => this.screenTarget(name)); // 화면 강조 조작 안내
    // 구구 머리 위 말풍선 (위험할 때 · 가만히 있을 때). 게임을 멈추지 않는다.
    this.bubble = new SpeechBubble(this, this.gugu.sprite);
    this.gugu.onKnockback = () => this.sayBubble('hit');
    this.idleTime = 0;
    this.lastSeenBubble = -SEEN_BUBBLE_GAP;
    this.tiredSaid = false;
    // 열려 있는 동안 구구가 멈추는 창 목록 (스테이지가 더 넣을 수 있다)
    this.panels = [this.keypadPanel, this.popup, this.inspectPanel, this.dialog, this.tutorial];
    // 열려 있는 동안 게임 전체가 멈추는 창 목록
    this.pausePanels = [this.popup, this.inspectPanel, this.dialog, this.tutorial];

    // 조작 안내에서 강조할 물건 (addClue · addDoor · addKeypad가 채운다. 스테이지가 tutorialTargets에 더 넣을 수 있다)
    this.floorClues = [];
    this.doors = [];
    this.keypads = [];
    this.tutorialTargets = {}; // { 이름: [{ x, y, width, height }] 또는 그 목록을 돌려주는 함수 }
    this.tutorialEvents = new Set(); // 일어난 일 ('clue'). 안내 칸의 when 조건으로 쓴다.
    // 걸을 수 있는 바닥 (Stage 01의 길). 스테이지가 넣으면 땅에서는 이 안에서만 걷고, 밖에는 내려앉지 못한다.
    // [{ x, y, width, height }(가운데 기준) 또는 { x, y, radius }]. 비어 있으면 어디든 걸을 수 있다.
    this.walkAreas = [];
    this.walkPrev = null; // 마지막으로 길 위에 있던 자리

    // 숫자 입력 창을 처음 열면 사용법을 한 번 알려 준다.
    this.watchFirstUse(this.keypadPanel, 'keypad');
    // H: 조작법 다시 보기
    this.input.keyboard.on('keydown-H', () => this.showHelp());

    this.setupCameras();

    // 스테이지를 시작할 때 구구가 한마디 한다. 조작 안내는 update에서 조건이 맞을 때 띄운다.
    const intro = STAGE_INTRO[this.stage.number];
    if (intro) this.dialog.open(intro);
  }

  // 아직 본 적 없는 조작 안내(js/data/tutorial.js의 TUTORIALS[id])를 보여 준다. 한 번 보면 다시 저절로 뜨지 않는다.
  showTutorialOnce(id) {
    if (tutorialSeen.has(id)) return;
    tutorialSeen.add(id);
    this.openTutorial(TUTORIALS[id]);
  }

  openTutorial(steps) {
    // 시작하자마자 안내가 뜨면 NPC가 아직 한 번도 갱신되지 않아 시야가 안 그려져 있으므로, 0초만큼 갱신해 그려 둔다.
    this.npcs.forEach((npc) => npc.update(0, null));
    this.tutorial.open(steps);
  }

  // 구구 머리 위 말풍선에 한마디를 띄운다 (게임을 멈추지 않는다).
  say(line) {
    this.bubble.say(line);
  }

  // 상황(GUGU_BUBBLES의 이름)에 맞는 말 하나를 골라 구구 머리 위에 띄운다.
  sayBubble(kind) {
    this.bubble.say(Phaser.Utils.Array.GetRandom(GUGU_BUBBLES[kind]));
  }

  // 처음 시야에 들어갔을 때 · 날다가 지칠 때 · 한동안 가만히 있을 때 말풍선을 띄운다.
  updateBubbles(delta, canAct, wasSeen) {
    if (this.guguSeen && !wasSeen && this.time.now - this.lastSeenBubble >= SEEN_BUBBLE_GAP) {
      this.lastSeenBubble = this.time.now;
      this.sayBubble('seen');
    }

    const { gugu } = this;
    if (!gugu.isFlying) this.tiredSaid = false;
    else if (!this.tiredSaid && !gugu.inVent && gugu.stamina < gugu.maxStamina * TIRED_STAMINA) {
      this.tiredSaid = true;
      this.sayBubble('tired');
    }

    const { velocity } = gugu.sprite.body;
    const still = canAct && velocity.x === 0 && velocity.y === 0;
    this.idleTime = still ? this.idleTime + delta : Math.min(this.idleTime, 0);
    if (this.idleTime >= IDLE_BUBBLE_TIME && !this.bubble.isShowing) {
      this.idleTime = -IDLE_BUBBLE_TIME; // 다음 혼잣말은 두 배 더 기다린다
      this.sayBubble('idle');
    }
  }

  // 이 스테이지 안내(stage.tutorial) 중 아직 안 본 칸에서 지금 조건이 맞는 칸만 모아 띄운다.
  updateTutorial() {
    const id = this.stage.tutorial;
    if (!id) return;
    const ready = TUTORIALS[id]
      .map((step, i) => ({ step, seenKey: `${id}:${i}` }))
      .filter(({ step, seenKey }) => !tutorialSeen.has(seenKey) && this.tutorialReady(step));
    if (!ready.length) return;
    ready.forEach(({ seenKey }) => tutorialSeen.add(seenKey));
    this.openTutorial(ready.map(({ step }) => step));
  }

  tutorialReady({ when = 'near', target }) {
    if (when === 'start') return true;
    if (when === 'fly') return this.gugu.isFlying && !this.gugu.inVent;
    if (when === 'near') { // 구구와 강조할 사각형 가장자리 사이가 TUTORIAL_NEAR 이하
      const { x, y } = this.gugu.sprite;
      return this.tutorialTarget(target).some((r) => Math.hypot(
        Math.max(Math.abs(x - r.x) - r.width / 2, 0),
        Math.max(Math.abs(y - r.y) - r.height / 2, 0),
      ) <= TUTORIAL_NEAR);
    }
    return this.tutorialEvents.has(when);
  }

  // 창(키패드 · 방향 자물쇠 · 타이밍)을 처음 열면 사용법 안내(TUTORIALS[id])를 한 번 보여 준다.
  // 안내가 떠 있는 동안에는 그 창이 키 입력을 받지 않는다 (안내를 넘기는 Enter가 창의 입력이 되지 않게).
  watchFirstUse(panel, id) {
    panel.onOpen = () => this.showTutorialOnce(id);
    panel.blocked = () => this.tutorial.blocksInput;
  }

  // H · 조작법 버튼: 기본 조작 안내와 이 스테이지의 새 기능 안내를 다시 보여 준다. 다른 창이 열려 있으면 열지 않는다.
  showHelp() {
    if (this.panels.some((p) => p.isOpen)) return;
    playClick();
    const stageSteps = this.stage.tutorial && this.stage.tutorial !== 'basic' ? TUTORIALS[this.stage.tutorial] : [];
    this.tutorial.open([...TUTORIALS.basic, ...stageSteps]);
  }

  // NPC 시야 부채꼴을 감싸는 사각형 (조작 안내에서 강조할 때 쓴다)
  static viewArea(npc) {
    const size = npc.viewDistance + 60;
    return {
      x: npc.sprite.x + Math.cos(npc.facing) * npc.viewDistance / 2,
      y: npc.sprite.y + Math.sin(npc.facing) * npc.viewDistance / 2,
      width: size,
      height: size,
    };
  }

  // 카메라 둘 (design.md '화면 줌인'): 게임 카메라는 배너 아래 칸에서 ZOOM배로 확대해 구구를 따라가고,
  // UI 카메라는 확대 없이 화면 전체에 배너 · 창 · 팝업을 그린다. 깊이가 BANNER_DEPTH 이상이면 UI로 본다.
  setupCameras() {
    const { width, height } = this.scale;
    const cam = this.cameras.main;
    cam.setViewport(0, BANNER_BOTTOM, width, height - BANNER_BOTTOM);
    if (this.stage.fitView) {
      // 맵 전체가 배너 아래 칸에 다 들어오게 줄여 가운데에 둔다 (구구를 따라가지 않는다).
      cam.setZoom(Math.min(1, (height - BANNER_BOTTOM) / height)).centerOn(width / 2, height / 2);
    } else {
      cam.setZoom(ZOOM).setBounds(0, 0, width, height);
      cam.centerOn(this.gugu.sprite.x, this.gugu.sprite.y);
      cam.startFollow(this.gugu.sprite, true, CAMERA_LERP, CAMERA_LERP);
    }
    this.cameraFocused = false; // 조작 안내가 카메라를 물건 쪽으로 옮겨 둔 동안 true
    this.uiCamera = this.cameras.add(0, 0, width, height);

    // 새로 생긴 오브젝트도 있으므로 매 프레임 나눈다 (cameraFilter: 그리지 않을 카메라 표시).
    const sortLayers = () => {
      this.children.list.forEach((obj) => {
        obj.cameraFilter = obj.depth >= BANNER_DEPTH ? cam.id : this.uiCamera.id;
      });
      // 조작 안내가 닫히면 다시 구구를 따라간다.
      if (this.cameraFocused && !this.tutorial.isOpen && !this.stage.fitView) {
        this.cameraFocused = false;
        cam.startFollow(this.gugu.sprite, true, CAMERA_LERP, CAMERA_LERP);
      }
    };
    sortLayers();
    this.events.on('postupdate', sortLayers);
    this.events.once('shutdown', () => this.events.off('postupdate', sortLayers));
  }

  // 조작 안내가 강조할 사각형을 화면 좌표로 바꾼다. UI(screen: true)는 그대로 두고,
  // 게임 화면 속 물건이면 카메라를 그 가운데로 옮긴 뒤 확대된 화면 위치로 바꾼다.
  screenTarget(name) {
    const rects = this.tutorialTarget(name);
    if (!rects.length || rects.every((r) => r.screen)) return rects;
    const cam = this.cameras.main;
    if (this.stage.fitView) { // 카메라를 옮기지 않고 지금 화면 위치로만 바꾼다
      const view = cam.worldView;
      return rects.map((r) => (r.screen ? r : {
        x: cam.x + (r.x - view.x) * cam.zoom,
        y: cam.y + (r.y - view.y) * cam.zoom,
        width: r.width * cam.zoom,
        height: r.height * cam.zoom,
      }));
    }
    const viewW = cam.width / ZOOM;
    const viewH = cam.height / ZOOM;
    const cx = (Math.min(...rects.map((r) => r.x - r.width / 2)) + Math.max(...rects.map((r) => r.x + r.width / 2))) / 2;
    const cy = (Math.min(...rects.map((r) => r.y - r.height / 2)) + Math.max(...rects.map((r) => r.y + r.height / 2))) / 2;
    const left = Phaser.Math.Clamp(cx - viewW / 2, 0, this.scale.width - viewW);
    const top = Phaser.Math.Clamp(cy - viewH / 2, 0, this.scale.height - viewH);
    cam.stopFollow();
    cam.setScroll(left - (cam.width - viewW) / 2, top - (cam.height - viewH) / 2);
    this.cameraFocused = true;
    return rects.map((r) => ({
      x: cam.x + (r.x - left) * ZOOM,
      y: cam.y + (r.y - top) * ZOOM,
      width: r.width * ZOOM,
      height: r.height * ZOOM,
    }));
  }

  // 조작 안내의 target 이름을 지금 화면 속 사각형 목록 { x, y, width, height }(가운데 기준)으로 바꾼다.
  // 화면에 없는 물건이면 빈 목록을 돌려주고, 그 안내 칸은 건너뛴다.
  tutorialTarget(name) {
    const { sprite } = this.gugu;
    switch (name) {
      case 'gugu': return [{ x: sprite.x, y: sprite.y, width: 56, height: 56 }];
      case 'stamina': return [this.hud.staminaArea];
      case 'keypadPanel': return [this.keypadPanel.area];
      case 'alertGauge': return this.stage.alertGauge ? [this.hud.alertArea] : [];
      case 'student': { // 학생과 시야 부채꼴
        const student = this.students[0];
        return student ? [{ x: student.sprite.x, y: student.sprite.y, width: 300, height: 300 }] : [];
      }
      case 'floorClue':
        return this.floorClues.filter((c) => c.sprite.active)
          .map((c) => ({ x: c.sprite.x, y: c.sprite.y, width: 40, height: 40 }));
      case 'exit': // 키패드와 출입문을 함께
        return [...this.keypads, ...this.tutorialTarget('doors')];
      case 'doors':
        return this.doors.map((d) => ({ x: d.sprite.x, y: d.sprite.y, width: d.width, height: d.height }));
      default: { // 스테이지가 넣은 물건: 사각형 목록, 또는 (움직이는 물건이면) 그 목록을 돌려주는 함수
        const target = this.tutorialTargets[name];
        return (typeof target === 'function' ? target() : target) ?? [];
      }
    }
  }

  get paused() {
    return this.pausePanels.some((p) => p.isOpen);
  }

  update(time, delta) {
    // 실패 · 클리어 화면, 자세히 보기 창, 대사창이 떠 있는 동안에는 모든 움직임을 멈춘다.
    if (this.paused) {
      this.gugu.update(delta, false);
      return;
    }

    const canAct = this.panels.every((p) => !p.isOpen && !p.justClosed);
    this.gugu.update(delta, canAct);
    this.updateFooting();
    this.updateWalkArea();
    if (this.stage.alertGauge) this.updateAlert(delta / 1000);
    this.hud.update();
    this.panels.forEach((p) => {
      p.justClosed = false;
      p.update?.(delta);
    });

    // 날고 있거나 숨어 있는 구구는 들키지 않는다.
    const target = this.gugu.isFlying || this.gugu.hidden ? null : this.gugu.sprite;
    // 키패드를 푸는 동안 학생은 걷지 않고 제자리에 서 있는다. (시야 감지는 그대로, 미화원은 해당 없음)
    this.students.forEach((s) => { s.frozen = this.keypadPanel.isOpen; });
    this.npcs.forEach((npc) => npc.update(delta, target));
    const wasSeen = this.guguSeen;
    this.guguSeen = this.npcs.some((npc) => npc.seesGugu);
    this.updateBubbles(delta, canAct, wasSeen);

    // 시야에서 벗어나면 다시 0부터 센다.
    this.exposure = this.guguSeen ? this.exposure + delta : 0;
    if (this.exposure >= CAUGHT_TIME) {
      this.exposure = 0;
      this.caught();
    }

    if (canAct && !this.popup.isOpen) this.updateTutorial();
  }

  // 발각되면 실패 화면을 띄우고, "다시 하기"를 누르면 '캠퍼스 밖 방생' → 체크포인트로 돌아간다.
  // 주운 단서와 아이템은 그대로 남는다.
  caught(message = '캠퍼스 밖으로 방생되었다...') {
    if (this.popup.isOpen) return;
    this.panels.forEach((p) => { if (p.isOpen) p.close(); });
    this.exposure = 0;
    this.popup.open({
      title: '발각!',
      titleColor: CSS_COLORS.red,
      text: message,
      buttonLabel: '다시 하기',
      onConfirm: () => {
        this.alert = 0;
        this.gugu.respawn(this.checkpoint.x, this.checkpoint.y);
        if (this.stage.startInVent) this.gugu.enterVent();
        this.onRespawn?.(); // 스테이지마다 체크포인트로 돌아갈 때 되돌릴 것이 있으면 여기서 한다
      },
    });
  }

  // 높이 있는 물건을 놓는다. rect: { x, y, width, height } (가운데 기준, 그림은 장면이 따로 그린다)
  // 만든 충돌 사각형을 돌려준다 (구구가 그 위에 올라서 있는지 standingOn과 견줄 때 쓴다).
  addObstacle(rect) {
    const obstacle = this.add.rectangle(rect.x, rect.y, rect.width, rect.height).setVisible(false);
    this.obstacles.add(obstacle);
    return obstacle;
  }

  // 내려앉는 순간 구구가 물건 위에 있으면 그 물건에 올라선다. 걸어서 물건 밖으로 나가면 내려온다.
  updateFooting() {
    const { x, y } = this.gugu.sprite;
    const isOver = (o) => Math.abs(x - o.x) <= o.width / 2 && Math.abs(y - o.y) <= o.height / 2;
    if (this.gugu.isFlying) {
      this.standingOn = null;
    } else if (this.wasFlying) {
      this.standingOn = this.obstacles.getChildren().find(isOver) ?? null;
    } else if (this.standingOn && !isOver(this.standingOn)) {
      // 길로만 걷는 스테이지(walkAreas): 가구 · 건물 위에서는 길이 아닌 쪽 가장자리가 막혀 있다 (날아서만 내려간다).
      const o = this.standingOn;
      if (this.walkAreas.length && this.gugu.knockbackLeft <= 0 && !this.onWalkArea(x, y)) {
        this.gugu.sprite.body.reset(
          Phaser.Math.Clamp(x, o.x - o.width / 2, o.x + o.width / 2),
          Phaser.Math.Clamp(y, o.y - o.height / 2, o.y + o.height / 2),
        );
        this.gugu.updateParts();
      } else {
        this.standingOn = null;
      }
    }
    this.wasFlying = this.gugu.isFlying;
  }

  // walkAreas가 있으면 땅에서는 길 위에서만 걷는다. 걸어서 길 밖으로 나가려 하면 길 가장자리에 막히고(미끄러지듯),
  // 날다가 · 가구에서 · 튕겨서 길 밖에 내려오면 가장 가까운 길 위로 옮긴다. 가구 위에 올라서 있을 때는 해당 없다.
  updateWalkArea() {
    const { gugu } = this;
    if (!this.walkAreas.length) return;
    if (gugu.isFlying || gugu.inVent || this.standingOn || gugu.knockbackLeft > 0) {
      this.walkPrev = null;
      return;
    }
    const { x, y } = gugu.sprite;
    let to = null;
    if (this.onWalkArea(x, y)) {
      this.walkPrev = { x, y };
      return;
    }
    const prev = this.walkPrev;
    if (prev) {
      if (this.onWalkArea(x, prev.y)) to = { x, y: prev.y };
      else if (this.onWalkArea(prev.x, y)) to = { x: prev.x, y };
      else to = prev;
    } else {
      to = this.nearestWalkPoint(x, y);
    }
    gugu.sprite.body.reset(to.x, to.y);
    gugu.updateParts();
    this.walkPrev = to;
  }

  onWalkArea(x, y) {
    return this.walkAreas.some((a) => (a.radius
      ? Phaser.Math.Distance.Between(x, y, a.x, a.y) <= a.radius
      : Math.abs(x - a.x) <= a.width / 2 && Math.abs(y - a.y) <= a.height / 2));
  }

  // 길 위에서 (x, y)와 가장 가까운 점
  nearestWalkPoint(x, y) {
    const points = this.walkAreas.map((a) => {
      if (a.radius) {
        const angle = Phaser.Math.Angle.Between(a.x, a.y, x, y);
        const d = Math.min(a.radius - 1, Phaser.Math.Distance.Between(a.x, a.y, x, y));
        return { x: a.x + Math.cos(angle) * d, y: a.y + Math.sin(angle) * d };
      }
      return {
        x: Phaser.Math.Clamp(x, a.x - a.width / 2 + 1, a.x + a.width / 2 - 1),
        y: Phaser.Math.Clamp(y, a.y - a.height / 2 + 1, a.y + a.height / 2 - 1),
      };
    });
    return points.reduce((best, pt) => (Phaser.Math.Distance.Between(x, y, pt.x, pt.y)
      < Phaser.Math.Distance.Between(x, y, best.x, best.y) ? pt : best));
  }

  // 날고 있으면(환풍구 안 제외) 경계 게이지가 차고, 땅에 있으면 준다.
  updateAlert(seconds) {
    const flapping = this.gugu.isFlying && !this.gugu.inVent;
    const change = flapping ? (this.stage.alertRise ?? ALERT_RISE) : -ALERT_FALL;
    this.alert = Phaser.Math.Clamp(this.alert + change * seconds, 0, ALERT_MAX);
  }

  get alertFull() {
    return this.alert >= ALERT_MAX;
  }

  // 빗자루 · 서류 뭉치에 닿았을 때. 경계 게이지가 가득 찼으면 true(발각)를 돌려준다.
  // 덜 찼으면 (fromX, fromY) 반대쪽으로 튕겨 나가고 게이지가 오른다.
  hitByHazard(fromX, fromY) {
    if (this.alertFull) return true;
    this.gugu.knockback(fromX, fromY);
    this.alert = Math.min(ALERT_MAX, this.alert + ALERT_HIT);
    return false;
  }

  // 스테이지 클리어 화면: 얻은 아이템을 보여 주고, "다음 스테이지"를 누르면 수첩을 비우고 nextSceneKey로 이동한다.
  clearStage(nextSceneKey) {
    if (this.popup.isOpen) return;
    this.panels.forEach((p) => { if (p.isOpen) p.close(); });
    const items = this.stageItems.map((i) => i.name).join(', ');
    this.popup.open({
      title: `Stage ${this.stage.number} 클리어!`,
      titleColor: CSS_COLORS.yellow,
      text: items ? `획득: ${items}` : '', // 얻은 아이템이 없으면 (Stage 01) 설명 줄을 비운다
      buttonLabel: '다음 스테이지',
      onConfirm: () => {
        notebook.reset();
        this.scene.start(nextSceneKey);
      },
    });
  }

  // 정해진 길(path)을 왔다 갔다 하는 NPC를 놓는다.
  // drawLook: 겉모습을 그리는 함수 (예: studentLooks.js의 STUDENT_LOOKS[0])
  // 이렇게 놓은 NPC(학생)는 가까이 온 구구를 쫓아내기로 튕겨 낸다.
  addNpc(path, speed, drawLook) {
    const npc = new Npc(this, path, speed, drawLook);
    npc.onShoo = () => {
      this.gugu.knockback(npc.sprite.x, npc.sprite.y);
      this.showMessage('휙! 쫓겨났다');
    };
    this.npcs.push(npc);
    this.students.push(npc);
  }

  // 청소 미화원을 놓는다. 빗자루에 맞으면 경계 게이지에 따라 튕겨 나가거나 발각된다.
  addJanitor(path, speed) {
    const janitor = new Janitor(this, path, speed, this.gugu.sprite);
    janitor.onBroomHit = () => {
      if (this.hitByHazard(janitor.sprite.x, janitor.sprite.y)) {
        this.caught('빗자루에 쓸려 캠퍼스 밖으로 방생되었다...');
      } else {
        this.showMessage('휙! 빗자루에 쓸렸다');
      }
    };
    this.npcs.push(janitor);
    return janitor;
  }

  // 사서를 놓는다. 책 카트에 부딪히면 빗자루처럼 게이지에 따라 튕겨 나가거나 발각된다.
  addLibrarian(path, speed) {
    const librarian = new Librarian(this, path, speed, this.gugu.sprite);
    librarian.onCartHit = (x, y) => {
      if (this.hitByHazard(x, y)) {
        this.caught('책 카트에 실려 캠퍼스 밖으로 방생되었다...');
      } else {
        this.showMessage('쿵! 책 카트에 부딪혔다');
      }
    };
    this.npcs.push(librarian);
    return librarian;
  }

  // 출입문을 놓는다. 열린 뒤 구구가 닿으면 클리어 화면을 거쳐 nextSceneKey 스테이지로 이동한다.
  addDoor(x, y, width, height, nextSceneKey, draw) {
    const door = new Door(this, x, y, width, height, draw);
    this.physics.add.overlap(this.gugu.sprite, door.sprite, () => {
      if (door.isOpen) this.clearStage(nextSceneKey);
    });
    this.doors.push(door);
    return door;
  }

  // 비밀번호 키패드를 놓는다. Enter로 쪼면 입력 화면이 열린다.
  // code: 정답 4자리 문자열, onSuccess: 맞혔을 때 실행할 함수
  // locked: 아직 쓸 수 없으면 구구가 할 말을 돌려주는 함수 (없거나 빈 값을 돌려주면 입력 화면이 열린다)
  addKeypad(x, y, code, onSuccess, locked = null) {
    drawKeypad(this, x, y);
    this.keypads.push({ x, y, width: 30, height: 38 });
    this.peckables.push({
      x,
      y,
      onPeck: () => {
        const message = locked?.();
        if (message) this.showMessage(message);
        else this.keypadPanel.open(code, onSuccess);
      },
    });
  }

  // 구구 가까이에 있는 물건 하나를 쫀다.
  // 물건에 area({ x, y, width, height })가 있으면 그 사각형 둘레 PECK_RANGE 안에서 쫄 수 있다.
  // 여러 개가 닿으면 구구와 가장 가까운 것을 쫀다 (나란히 놓인 비커 · 버튼).
  handlePeck(x, y) {
    const gapTo = (p) => {
      if (!p.area) return Phaser.Math.Distance.Between(x, y, p.x, p.y);
      const { area: a } = p;
      return Math.max(Math.abs(x - a.x) - a.width / 2, Math.abs(y - a.y) - a.height / 2, 0);
    };
    const inRange = (p) => (p.area
      ? Math.abs(x - p.area.x) <= p.area.width / 2 + PECK_RANGE && Math.abs(y - p.area.y) <= p.area.height / 2 + PECK_RANGE
      : gapTo(p) <= PECK_RANGE);
    const target = this.peckables.filter(inRange).sort((a, b) => gapTo(a) - gapTo(b))[0];
    if (target) target.onPeck();
  }

  // 바닥에 보이는 단서를 놓는다. 구구가 닿으면 사라지고 자세히 보기 창이 열린다.
  addClue(x, y, clue) {
    if (notebook.has(clue.id)) return;
    const item = new Clue(this, x, y, clue);
    this.floorClues.push(item);
    this.physics.add.overlap(this.gugu.sprite, item.sprite, () => {
      item.destroy();
      this.inspect(clue);
    });
  }

  // 가까이 가서 쪼면 살펴볼 수 있는 물건(게시판 · 칠판 등)이나, 밑 · 안에 단서가 숨겨진 물건(벤치 · 소파 등).
  // area: 물건의 사각형 { x, y, width, height }. 몇 번이든 다시 쪼아 볼 수 있다.
  addInspectable(area, clue) {
    this.peckables.push({ area, onPeck: () => this.inspect(clue) });
  }

  // 자세히 보기 창을 열고, 처음 본 단서는 수첩에 자동으로 저장한다.
  // (창을 닫기 전에 발각되어도 남도록 열 때 저장한다)
  inspect(clue) {
    const isNew = !notebook.has(clue.id);
    notebook.add(clue);
    this.notebookPanel.refresh();
    this.inspectPanel.open(clue, () => {
      if (isNew) {
        this.showMessage(`수첩에 저장: ${clue.name}`);
        this.tutorialEvents.add('clue');
      }
    });
  }

  // 아이템 · 출입 권한을 얻는다.
  giveItem(item) {
    inventory.add(item);
    this.stageItems.push(item);
    this.showMessage(`획득: ${item.name}`);
  }

  showMessage(text) {
    // 앞의 글씨가 아직 떠 있으면 겹치지 않게 바로 지우고 새 글씨를 띄운다.
    this.messageTimer?.remove();
    this.message?.destroy();
    const message = this.add.text(20, BANNER_BOTTOM + 14, text, TEXT.normal).setDepth(100);
    this.message = message;
    this.messageTimer = this.time.delayedCall(1500, () => {
      message.destroy();
      this.message = null;
    });
  }
}
