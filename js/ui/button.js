import { TEXT, COLORS } from './style.js';
import { drawPixelBox } from './frame.js';

// design.md의 버튼: 모서리를 계단으로 깎은 노랑 도트 칸, 짙은 갈색 외곽선 3px, 짙은 갈색 글자 22px.
// 가리키면 1.05배, 누르면 0.95배가 되고, 손을 떼면 onClick을 부른다.
const HEIGHT = 44;
const PADDING_X = 16;

export function createButton(scene, x, y, label, onClick) {
  const text = scene.add.text(0, 0, label, TEXT.normal).setOrigin(0.5);
  const width = text.width + PADDING_X * 2;

  const bg = scene.add.graphics();
  drawPixelBox(bg, -width / 2, -HEIGHT / 2, width, HEIGHT, COLORS.yellow);

  const button = scene.add.container(x, y, [bg, text])
    .setSize(width, HEIGHT)
    .setInteractive({ useHandCursor: true });

  button.on('pointerover', () => button.setScale(1.05));
  button.on('pointerout', () => button.setScale(1));
  button.on('pointerdown', () => button.setScale(0.95));
  button.on('pointerup', () => {
    button.setScale(1.05);
    onClick();
  });

  return button;
}
