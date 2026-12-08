import { notebook } from '../systems/notebook.js';
import { TEXT } from './style.js';
import { drawWoodFrame, FRAME_BORDER } from './frame.js';
import { BANNER_BOTTOM } from './topBanner.js';
import { playClick } from '../systems/sfx.js';

// 발자국 수첩 화면. N 키로 열고 닫으며, 열려 있어도 게임은 멈추지 않는다.
// design.md에 따라 나무 창에 짙은 갈색 글자로 그린다.
const WIDTH = 320;
const PADDING = FRAME_BORDER + 12;

export default class NotebookPanel {
  constructor(scene) {
    const x = scene.scale.width - WIDTH - 20;
    const y = BANNER_BOTTOM + 8; // 위쪽 배너 아래부터
    const height = scene.scale.height - y - 20;

    this.container = scene.add.container(x, y).setDepth(100).setVisible(false);
    const box = scene.add.graphics();
    drawWoodFrame(box, 0, 0, WIDTH, height);
    this.container.add(box);
    this.container.add(scene.add.text(PADDING, PADDING, '발자국 수첩', TEXT.normal));
    this.list = scene.add.text(PADDING, PADDING + 40, '', {
      ...TEXT.small,
      wordWrap: { width: WIDTH - PADDING * 2 },
      lineSpacing: 6,
    });
    this.container.add(this.list);

    scene.input.keyboard.on('keydown-N', () => this.toggle());
  }

  toggle() {
    playClick();
    this.container.setVisible(!this.container.visible);
    this.refresh();
  }

  refresh() {
    this.list.setText(notebook.clues.length
      ? notebook.clues.map((c) => `• ${c.name}`).join('\n')
      : '아직 모은 단서가 없다.');
  }
}
