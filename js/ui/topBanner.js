import { COLORS, TEXT } from './style.js';
import { drawWoodFrame, drawPixelBox, FRAME_BORDER } from './frame.js';

// 플레이 화면 위쪽 배너 (design.md): 화면 너비의 나무 창 하나에 왼쪽은 스테이지 이름판,
// 오른쪽은 날기 · 경계 막대와 조작법 · 수첩 버튼(Hud.js)을 담는다. 게임 화면(물건 · NPC · 구구)보다 항상 위에 그린다.
const MARGIN = 6; // 화면 가장자리와 배너 사이
const HEIGHT = 70;
const BADGE_HEIGHT = 32;
const BADGE_PADDING = 10;
const GAP = 12; // 노란 칸과 구역 이름 사이
export const BANNER_DEPTH = 89; // 게임 화면 위, 배너 안 UI(Hud 90)와 창들(100~) 아래
export const BANNER_MIDDLE = MARGIN + HEIGHT / 2; // 배너 가운데 높이 (Hud가 막대 · 버튼을 맞춘다)
export const BANNER_BOTTOM = MARGIN + HEIGHT; // 배너 아래 끝 (안내 메시지 · 수첩 창을 그 아래에 둔다)

export function drawTopBanner(scene, number, name) {
  const g = scene.add.graphics();
  drawWoodFrame(g, MARGIN, MARGIN, scene.scale.width - MARGIN * 2, HEIGHT);

  // 스테이지 이름판: 노란 도트 칸 'STAGE 01'과 구역 이름
  const badgeText = scene.add.text(0, BANNER_MIDDLE, `STAGE ${number}`, TEXT.normal).setOrigin(0, 0.5);
  const nameText = scene.add.text(0, BANNER_MIDDLE, name, TEXT.normal).setOrigin(0, 0.5);
  const left = MARGIN + FRAME_BORDER + 8;
  const badgeWidth = badgeText.width + BADGE_PADDING * 2;
  drawPixelBox(g, left, BANNER_MIDDLE - BADGE_HEIGHT / 2, badgeWidth, BADGE_HEIGHT, COLORS.yellow);
  badgeText.x = left + BADGE_PADDING;
  nameText.x = left + badgeWidth + GAP;
  return scene.add.container(0, 0, [g, badgeText, nameText]).setDepth(BANNER_DEPTH);
}
