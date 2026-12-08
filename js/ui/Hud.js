import { COLORS, TEXT } from './style.js';
import { createButton } from './button.js';
import { drawPixelBar } from './frame.js';
import { BANNER_MIDDLE } from './topBanner.js';
import { isMuted, setMuted } from '../systems/audio.js';
import { playClick } from '../systems/sfx.js';

// 플레이 화면 UI (design.md 배치: 위쪽 배너(topBanner.js) 오른쪽에 날기 막대, 그 옆에 소리 · 조작법 · 수첩 버튼)
const MARGIN = 28; // 화면 오른쪽 끝에서 수첩 버튼까지 (배너 나무 테 안쪽)
const TOP = BANNER_MIDDLE; // 위에서부터 UI 가운데까지
const BAR_WIDTH = 160;
const BAR_HEIGHT = 16;
const ROW_GAP = 10; // 스태미나 막대와 경계 게이지 사이
const BUTTON_GAP = 12; // 버튼 사이
const LABEL_WIDTH = 72; // 막대 왼쪽 이름표('날기') 자리 (조작 안내에서 막대와 함께 강조한다)

export default class Hud {
  // onNotebook: 수첩 버튼을 눌렀을 때 부를 함수 / onHelp: 조작법 버튼을 눌렀을 때 부를 함수
  // getAlert: 경계 게이지 비율(0~1)을 돌려주는 함수. 있으면 스태미나 막대 아래에 경계 게이지를 그린다.
  // alertLabel: 게이지 이름표 (Stage 04는 '정숙')
  constructor(scene, gugu, onNotebook, onHelp, getAlert = null, alertLabel = '경계') {
    this.gugu = gugu;
    this.getAlert = getAlert;
    const depth = 90;

    this.notebookButton = createButton(scene, 0, TOP, '수첩 (N)', onNotebook).setDepth(depth);
    this.notebookButton.x = scene.scale.width - MARGIN - this.notebookButton.width / 2;
    this.helpButton = createButton(scene, 0, TOP, '조작법 (H)', onHelp).setDepth(depth);
    this.helpButton.x = this.notebookButton.x - this.notebookButton.width / 2 - BUTTON_GAP - this.helpButton.width / 2;
    // 소리 버튼: 배경음악 · 효과음을 함께 끄고 켠다. 글자는 지금 상태 ('소리 켬' / '소리 끔')
    const soundLabel = () => (isMuted() ? '소리 끔' : '소리 켬');
    this.soundButton = createButton(scene, 0, TOP, soundLabel(), () => {
      setMuted(!isMuted());
      this.soundButton.list[1].setText(soundLabel());
      playClick();
    }).setDepth(depth);
    this.soundButton.x = this.helpButton.x - this.helpButton.width / 2 - BUTTON_GAP - this.soundButton.width / 2;

    // 날기 막대: 나무색 도트 칸 막대 위에 남은 만큼 노랗게 채운다.
    this.barX = this.soundButton.x - this.soundButton.width / 2 - 16 - BAR_WIDTH;
    // 경계 게이지가 있으면 두 막대를 배너 가운데에 위아래로 나란히 둔다.
    this.barY = getAlert ? TOP - BAR_HEIGHT - ROW_GAP / 2 : TOP - BAR_HEIGHT / 2;
    scene.add.text(this.barX - 8, this.barY + BAR_HEIGHT / 2, '날기', TEXT.small).setOrigin(1, 0.5).setDepth(depth);
    this.bar = scene.add.graphics().setDepth(depth);

    this.alertY = this.barY + BAR_HEIGHT + ROW_GAP;
    if (getAlert) {
      scene.add.text(this.barX - 8, this.alertY + BAR_HEIGHT / 2, alertLabel, TEXT.small)
        .setOrigin(1, 0.5).setDepth(depth);
    }
    this.update();
  }

  // 조작 안내에서 강조할 자리 { x, y, width, height } (가운데 기준)
  get staminaArea() {
    return {
      x: this.barX + (BAR_WIDTH - LABEL_WIDTH) / 2,
      y: this.barY + BAR_HEIGHT / 2,
      width: BAR_WIDTH + LABEL_WIDTH,
      height: BAR_HEIGHT + 8,
      screen: true, // 화면에 고정된 UI (조작 안내가 카메라를 옮기지 않는다)
    };
  }

  get alertArea() {
    return { ...this.staminaArea, y: this.alertY + BAR_HEIGHT / 2 };
  }

  static buttonArea(button) {
    return { x: button.x, y: button.y, width: button.width, height: button.height, screen: true };
  }

  update() {
    const ratio = this.gugu.stamina / this.gugu.maxStamina;
    this.bar.clear();
    drawPixelBar(this.bar, this.barX, this.barY, BAR_WIDTH, BAR_HEIGHT, ratio, COLORS.yellow);

    // 경계 게이지: 평소 노랑, 가득 차면 빨강
    if (!this.getAlert) return;
    const alert = this.getAlert();
    drawPixelBar(this.bar, this.barX, this.alertY, BAR_WIDTH, BAR_HEIGHT, alert, alert >= 1 ? COLORS.red : COLORS.yellow);
  }
}
