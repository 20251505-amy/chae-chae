import { COLORS, OUTLINE } from './style.js';

// design.md의 UI 틀: 시작 화면 제목 그림처럼 모서리를 계단 모양으로 깎은 도트(픽셀) 상자.
// 좌표는 모두 왼쪽 위 기준이다.
const STEP = 4; // 모서리 계단 한 칸
const WOOD = 5; // 나무 테 두께
const SHADOW = 6; // 오른쪽 아래 그림자
export const FRAME_BORDER = OUTLINE + WOOD + OUTLINE; // 나무 창 바깥에서 안쪽 크림 면까지

// 모서리를 두 칸 계단으로 깎은 사각형을 채운다.
export function fillPixelRect(g, x, y, w, h, color, alpha = 1) {
  g.fillStyle(color, alpha);
  g.fillRect(x + STEP * 2, y, w - STEP * 4, h);
  g.fillRect(x + STEP, y + STEP, w - STEP * 2, h - STEP * 2);
  g.fillRect(x, y + STEP * 2, w, h - STEP * 4);
}

// 나무 창: 그림자 · 짙은 갈색 외곽선 · 나무 테 · 안쪽 외곽선 · 크림 면 (대사창 · 팝업 · 자세히 보기 · 키패드 등)
export function drawWoodFrame(g, x, y, w, h) {
  fillPixelRect(g, x + SHADOW, y + SHADOW, w, h, COLORS.navy, 0.35);
  fillPixelRect(g, x, y, w, h, COLORS.navy);
  fillPixelRect(g, x + OUTLINE, y + OUTLINE, w - OUTLINE * 2, h - OUTLINE * 2, COLORS.gray);
  const inner = OUTLINE + WOOD;
  fillPixelRect(g, x + inner, y + inner, w - inner * 2, h - inner * 2, COLORS.navy);
  fillPixelRect(g, x + FRAME_BORDER, y + FRAME_BORDER, w - FRAME_BORDER * 2, h - FRAME_BORDER * 2, COLORS.cream);
}

// 도트 칸: 짙은 갈색 외곽선 안에 color를 채우고, 위는 밝게 · 아래는 어둡게 띠를 둘러 볼록하게 (버튼 · 키패드 칸 · 말풍선)
export function drawPixelBox(g, x, y, w, h, color) {
  fillPixelRect(g, x, y, w, h, COLORS.navy);
  const inX = x + OUTLINE;
  const inY = y + OUTLINE;
  const inW = w - OUTLINE * 2;
  const inH = h - OUTLINE * 2;
  fillPixelRect(g, inX, inY, inW, inH, color);
  g.fillStyle(COLORS.cream, 0.5);
  g.fillRect(inX + STEP, inY, inW - STEP * 2, 3);
  g.fillStyle(COLORS.navy, 0.2);
  g.fillRect(inX + STEP, inY + inH - 4, inW - STEP * 2, 4);
}

// 도트 칸 막대 (날기 · 경계 게이지): 나무색 바탕 위에 ratio만큼 color로 채우고 8px마다 칸을 나눈다.
export function drawPixelBar(g, x, y, w, h, ratio, color) {
  g.fillStyle(COLORS.navy);
  g.fillRect(x - OUTLINE, y - OUTLINE, w + OUTLINE * 2, h + OUTLINE * 2);
  g.fillStyle(COLORS.gray);
  g.fillRect(x, y, w, h);
  g.fillStyle(color);
  g.fillRect(x, y, w * ratio, h);
  g.fillStyle(COLORS.cream, 0.5);
  g.fillRect(x, y, w * ratio, 3);
  g.fillStyle(COLORS.navy, 0.35);
  for (let i = 8; i < w; i += 8) g.fillRect(x + i, y, 1, h);
}
