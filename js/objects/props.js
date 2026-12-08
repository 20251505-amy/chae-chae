// 스테이지에 놓는 물건들의 그림. 위에서 내려다본 귀여운 카툰 모양을 도트 느낌으로 그린다.
// design.md: 모든 물건에 짙은 갈색 외곽선 3px, 모서리는 계단 모양, 원은 도트 원(pixelArt.js). 가구 · 벽 같은 배경 사물은 나무색이 바탕이다.
// 함수마다 (x, y)를 가운데로 하는 Graphics 하나를 돌려준다. 충돌 · 쪼기 판정은 장면이 따로 맡는다.
import { COLORS, OUTLINE } from '../ui/style.js';
import { dotRect, dotEllipse, dotRing } from './pixelArt.js';

const { navy, gray, cream, yellow, red } = COLORS;
const SPINES = [cream, COLORS.coral, yellow, COLORS.teal, COLORS.plum, COLORS.leaf]; // 책장 · 카트의 여러 색 책등

function create(scene, x, y, depth = -2) {
  return scene.add.graphics({ x, y }).setDepth(depth);
}

// 짙은 갈색 외곽선(line)을 두른 칸. 둥근 모서리(radius) 대신 모서리를 계단으로 깎는다.
function box(g, x, y, w, h, fill, radius = 4, line = OUTLINE) {
  const step = Math.min(Math.round(radius / 2), Math.floor(Math.min(w, h) / 6));
  dotRect(g, x - line / 2, y - line / 2, w + line, h + line, step, navy);
  dotRect(g, x + line / 2, y + line / 2, w - line, h - line, step, fill);
}

// 도트 원. line이 있으면 짙은 갈색 테두리를 두른다.
function dot(g, x, y, r, fill, line = 0) {
  if (line) dotEllipse(g, x, y, r * 2 + line, r * 2 + line, navy);
  dotEllipse(g, x, y, r * 2 - line, r * 2 - line, fill);
}

// 공원 벤치: 나무 판자 세 줄과 양 끝의 진남색 팔걸이
export function drawBench(scene, x, y, width, height) {
  const g = create(scene, x, y);
  const slatH = (height - 8) / 3;
  for (let i = 0; i < 3; i += 1) {
    box(g, -width / 2 + 6, -height / 2 + 2 + i * (slatH + 2), width - 12, slatH, gray, 3, 2);
  }
  [-1, 1].forEach((side) => box(g, side * (width / 2 - 5) - 5, -height / 2 - 3, 10, height + 6, navy, 3));
  return g;
}

// 둥근 쓰레기통: 테두리 · 어두운 안쪽 · 구겨진 종이 뭉치 · 양옆 손잡이
export function drawTrashCan(scene, x, y, size) {
  const g = create(scene, x, y);
  const r = size / 2;
  [-1, 1].forEach((side) => box(g, side * (r + 1) - 4, -5, 8, 10, gray, 2, 2));
  dot(g, 0, 0, r, gray, OUTLINE);
  dotEllipse(g, 0, 0, (r - 6) * 2, (r - 6) * 2, navy, 0.35);
  dot(g, -4, -3, 6, cream, 2);
  dot(g, 5, 4, 5, cream, 2);
  return g;
}

// 정문 안내판: 기둥 두 개 위의 회색 판, 안쪽 크림색 면에 글줄과 노란 학교 표시
export function drawSign(scene, x, y, width, height) {
  const g = create(scene, x, y);
  [-1, 1].forEach((side) => box(g, side * (width / 2 - 18) - 4, height / 2 - 6, 8, 16, navy, 2));
  box(g, -width / 2, -height / 2, width, height, gray, 6);
  box(g, -width / 2 + 6, -height / 2 + 6, width - 12, height - 12, cream, 3, 2);
  dot(g, -width / 2 + 20, 0, 7, yellow, 2);
  g.lineStyle(3, navy);
  [-6, 0, 6].forEach((dy, i) => g.lineBetween(-width / 2 + 34, dy, width / 2 - 14 - i * 14, dy));
  return g;
}

// 비밀번호 키패드: 작은 화면 · 버튼 3×3 · 노란 불빛
export function drawKeypad(scene, x, y) {
  const g = create(scene, x, y, -1);
  box(g, -15, -19, 30, 38, gray, 5);
  box(g, -10, -14, 20, 7, cream, 2, 2);
  for (let row = 0; row < 3; row += 1) {
    for (let col = 0; col < 3; col += 1) dot(g, -7 + col * 7, 1 + row * 6, 2, navy);
  }
  dot(g, 10, -10.5, 2.5, yellow);
  return g;
}

// 출입문: 문틀 안의 문짝과 손잡이. 잠기면 회색, 열리면 노랑.
export function drawDoor(g, width, height, isOpen) {
  g.clear();
  box(g, -width / 2 - 3, -height / 2 - 6, width + 6, height + 12, navy, 3);
  box(g, -width / 2, -height / 2, width, height, isOpen ? yellow : gray, 2, 2);
  g.lineStyle(2, navy);
  g.strokeRect(-width / 2 + 4, -height / 2 + 8, width - 8, height / 2 - 14);
  g.strokeRect(-width / 2 + 4, 6, width - 8, height / 2 - 14);
  dot(g, -width / 2 + 5, 0, 3, cream, 2);
}

// 엘리베이터 문 (Stage 08): 나무색 문틀 안에 회색 철문 두 짝이 가운데에서 맞닿고, 문틀 위에 노란 위 · 아래 표시등.
// 열리면 두 짝이 위아래로 밀려나 가운데에 노란 엘리베이터 안이 보인다.
export function drawElevatorDoor(g, width, height, isOpen) {
  g.clear();
  box(g, -width / 2 - 6, -height / 2 - 10, width + 12, height + 20, gray, 3);
  const slide = isOpen ? height / 2 - 12 : 0;
  box(g, -width / 2, -height / 2, width, height, isOpen ? yellow : navy, 2, 2);
  box(g, -width / 2, -height / 2, width, height / 2 - slide, COLORS.pigeon, 2, 2);
  box(g, -width / 2, slide, width, height / 2 - slide, COLORS.pigeon, 2, 2);
  dot(g, -width / 2 - 10, -8, 3, isOpen ? yellow : cream, 2);
  dot(g, -width / 2 - 10, 8, 3, isOpen ? yellow : cream, 2);
}

// 바닥에 떨어진 신문 조각: 노란 종이에 제목 줄과 글줄, 접힌 자국
export function drawPaperScrap(scene, x, y) {
  const g = create(scene, x, y, -1);
  g.fillStyle(yellow);
  g.lineStyle(OUTLINE, navy);
  const points = [{ x: -14, y: -10 }, { x: 12, y: -12 }, { x: 15, y: 9 }, { x: -12, y: 12 }];
  g.fillPoints(points, true);
  g.strokePoints(points, true);
  g.lineStyle(3, navy);
  g.lineBetween(-9, -5, 8, -6);
  g.lineStyle(1.5, navy);
  g.lineBetween(-9, 1, 9, 0);
  g.lineBetween(-8, 6, 6, 5);
  return g;
}

// 책상: 회색 상판에 테두리 줄, 서류 몇 장과 연필꽂이
export function drawDesk(scene, x, y, width, height, { papers = true } = {}) {
  const g = create(scene, x, y);
  box(g, -width / 2, -height / 2, width, height, gray, 8);
  g.lineStyle(2, navy, 0.35);
  g.strokeRect(-width / 2 + 8, -height / 2 + 8, width - 16, height - 16);
  if (papers) {
    box(g, width / 2 - 70, -height / 2 + 14, 40, 30, cream, 2, 2);
    box(g, width / 2 - 62, -height / 2 + 20, 40, 30, cream, 2, 2);
  }
  dot(g, width / 2 - 20, height / 2 - 20, 9, navy, 0);
  dot(g, width / 2 - 22, height / 2 - 22, 2, cream);
  dot(g, width / 2 - 17, height / 2 - 18, 2, yellow);
  return g;
}

// 소파: 산호 분홍 등받이, 양옆 팔걸이, 방석 두 개와 크림색 쿠션
export function drawSofa(scene, x, y, width, height) {
  const g = create(scene, x, y);
  const back = height * 0.32;
  const arm = 22;
  box(g, -width / 2, -height / 2, width, back + 6, COLORS.coral, 8);
  [-1, 1].forEach((side) => box(g, side > 0 ? width / 2 - arm : -width / 2, -height / 2 + 4, arm, height - 4, COLORS.coral, 8));
  const seatW = (width - arm * 2) / 2;
  [0, 1].forEach((i) => box(g, -width / 2 + arm + i * seatW, -height / 2 + back, seatW, height - back, COLORS.coral, 6, 2));
  box(g, -width / 2 + arm + 8, -height / 2 + back + 4, 26, 18, cream, 6, 2);
  return g;
}

// 동아리 게시판: 회색 테두리 안 크림색 판에 붙은 종이들과 빨간 압정
export function drawBulletinBoard(scene, x, y, width, height) {
  const g = create(scene, x, y);
  box(g, -width / 2, -height / 2, width, height, gray, 4);
  box(g, -width / 2 + 5, -height / 2 + 5, width - 10, height - 10, cream, 2, 2);
  const count = Math.floor(width / 50);
  for (let i = 0; i < count; i += 1) {
    const px = -width / 2 + 14 + i * ((width - 28) / count);
    const tall = i % 2 === 0;
    box(g, px, -height / 2 + 9, 32, tall ? height - 18 : height - 24, i % 3 === 1 ? yellow : cream, 1, 2);
    dot(g, px + 16, -height / 2 + 11, 3, red);
  }
  return g;
}

// 칠판: 회색 테두리 안 진남색 판, 크림색 낙서 줄, 아래 분필 받침
export function drawChalkboard(scene, x, y, width, height) {
  const g = create(scene, x, y);
  box(g, -width / 2, -height / 2, width, height, gray, 4);
  g.fillStyle(navy);
  g.fillRect(-width / 2 + 5, -height / 2 + 5, width - 10, height - 14);
  g.lineStyle(2, cream);
  g.lineBetween(-width / 2 + 16, -8, -width / 2 + 90, -8);
  g.lineBetween(-width / 2 + 16, 2, -width / 2 + 130, 2);
  dotRing(g, width / 2 - 40, -3, 14, 14, 2, cream);
  g.lineBetween(width / 2 - 70, -3, width / 2 - 52, -3);
  box(g, -width / 2 + 30, height / 2 - 8, 16, 5, cream, 2, 1);
  return g;
}

// 천장 환풍구: 회색 틀에 진남색 살, 네 귀퉁이 나사
export function drawVent(scene, x, y, width, height) {
  const g = create(scene, x, y);
  box(g, -width / 2, -height / 2, width, height, gray, 4);
  g.fillStyle(navy, 0.35);
  g.fillRect(-width / 2 + 8, -height / 2 + 8, width - 16, height - 16);
  g.lineStyle(3, navy);
  for (let ly = -height / 2 + 13; ly < height / 2 - 8; ly += 7) g.lineBetween(-width / 2 + 10, ly, width / 2 - 10, ly);
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sy]) => dot(g, sx * (width / 2 - 4), sy * (height / 2 - 4), 2, cream));
  return g;
}

// 새우깡 봉지: 위아래가 톱니 모양으로 접힌 노란 봉지, 가운데 크림색 그림 칸에 과자 두 개
export function drawSnackBag(scene, x, y, width, height) {
  const g = create(scene, x, y, -1);
  const w = width / 2;
  const h = height / 2;
  const teeth = 5;
  const points = [];
  for (let i = 0; i <= teeth * 2; i += 1) points.push({ x: -w + (i * width) / (teeth * 2), y: -h + (i % 2) * 3 });
  for (let i = teeth * 2; i >= 0; i -= 1) points.push({ x: -w + (i * width) / (teeth * 2), y: h - (i % 2) * 3 });
  g.fillStyle(yellow);
  g.fillPoints(points, true);
  g.lineStyle(OUTLINE, navy);
  g.strokePoints(points, true);
  dotEllipse(g, 0, 1, width * 0.6, height * 0.5, cream);
  dotRing(g, 0, 1, width * 0.6, height * 0.5, 2, navy);
  g.lineStyle(2, navy);
  [-4, 4].forEach((dx) => {
    g.beginPath();
    g.arc(dx, 3, 3.5, Math.PI, 0);
    g.strokePath();
  });
  return g;
}

// 발코니 창문: 회색 창틀 안 크림색 유리 세 칸, 유리에 비친 빛줄기
export function drawWindow(scene, x, y, width, height) {
  const g = create(scene, x, y);
  box(g, -width / 2, -height / 2, width, height, gray, 3);
  const pane = (height - 16) / 3;
  for (let i = 0; i < 3; i += 1) {
    const py = -height / 2 + 4 + i * (pane + 4);
    box(g, -width / 2 + 4, py, width - 8, pane, cream, 1, 2);
    g.lineStyle(2, gray);
    g.lineBetween(-width / 2 + 7, py + pane - 10, width / 2 - 7, py + 10);
  }
  return g;
}

// 책상 위 액자: 회색 테 안의 사진 (사람은 진남색, 비둘기는 회색)
export function drawPhotoFrame(scene, x, y, width, height) {
  const g = create(scene, x, y, -1);
  box(g, -width / 2, -height / 2, width, height, gray, 2);
  box(g, -width / 2 + 4, -height / 2 + 4, width - 8, height - 8, cream, 1, 1);
  dot(g, -4, 0, 4, navy);
  dot(g, 5, 2, 3, gray);
  return g;
}

// 교탁: 회색 상판과 안쪽 테두리 줄, 크림색 출석부, 분필 통
export function drawLectern(scene, x, y, width, height) {
  const g = create(scene, x, y);
  box(g, -width / 2, -height / 2, width, height, gray, 6);
  g.lineStyle(2, navy, 0.35);
  g.strokeRect(-width / 2 + 6, -height / 2 + 6, width - 12, height - 12);
  box(g, -width / 2 + 14, -height / 2 + 10, 34, height - 20, cream, 2, 2);
  g.lineStyle(2, navy);
  g.lineBetween(-width / 2 + 31, -height / 2 + 12, -width / 2 + 31, height / 2 - 12);
  box(g, width / 2 - 34, -8, 20, 16, navy, 3, 2);
  [-29, -24, -19].forEach((cx) => dot(g, width / 2 + cx + 4, 0, 2, cream));
  return g;
}

// 강의실 책상: 긴 회색 상판, 아래(뒤)쪽에 진남색 의자 두 개
export function drawClassDesk(scene, x, y, width, height) {
  const g = create(scene, x, y);
  [-1, 1].forEach((side) => {
    box(g, side * width / 4 - 14, height / 2 - 2, 28, 18, gray, 6, 2);
    box(g, side * width / 4 - 14, height / 2 + 12, 28, 6, navy, 3, 1);
  });
  box(g, -width / 2, -height / 2, width, height, gray, 5);
  g.lineStyle(2, navy, 0.35);
  g.lineBetween(-width / 2 + 8, height / 2 - 7, width / 2 - 8, height / 2 - 7);
  return g;
}

// 칸막이 벽: 회색 벽돌 띠에 진남색 외곽선 (rect는 가운데 기준)
export function drawWall(scene, rect) {
  const g = create(scene, rect.x, rect.y);
  const { width: w, height: h } = rect;
  box(g, -w / 2, -h / 2, w, h, gray, 3);
  g.lineStyle(2, navy, 0.35);
  for (let bx = -w / 2 + 40; bx < w / 2; bx += 40) g.lineBetween(bx, -h / 2 + 3, bx, h / 2 - 3);
  return g;
}

// 책 표지 그림 (진남색): circle · triangle · square · star
function mark(g, shape, cx, cy, r) {
  g.fillStyle(navy);
  if (shape === 'circle') dotEllipse(g, cx, cy, r * 2, r * 2, navy);
  if (shape === 'square') g.fillRect(cx - r, cy - r, r * 2, r * 2);
  if (shape === 'triangle') g.fillTriangle(cx, cy - r, cx - r, cy + r * 0.8, cx + r, cy + r * 0.8);
  if (shape === 'star') {
    const points = [];
    for (let i = 0; i < 10; i += 1) {
      const angle = -Math.PI / 2 + i * Math.PI / 5;
      const len = i % 2 === 0 ? r : r * 0.45;
      points.push({ x: cx + Math.cos(angle) * len, y: cy + Math.sin(angle) * len });
    }
    g.fillPoints(points, true);
  }
}

// 높은 책장: 나무색 틀과 안쪽 테두리 줄. books이면 위 · 아래 두 줄로 꽂힌 여러 색 책등(SPINES)을 그린다.
// slots: 빈 칸 가운데 좌표 [{ x, y }] (책장 가운데 기준). 진남색 35% 칸으로 그린다.
export function drawBookshelf(scene, x, y, width, height, { books = true, slots = [] } = {}) {
  const g = create(scene, x, y);
  box(g, -width / 2, -height / 2, width, height, gray, 4);
  g.lineStyle(2, navy, 0.35);
  g.strokeRect(-width / 2 + 6, -height / 2 + 6, width - 12, height - 12);
  if (books) {
    const spineH = height / 2 - 10;
    [-height / 2 + 7, 3].forEach((top, row) => {
      for (let i = 0, bx = -width / 2 + 10; bx < width / 2 - 20; i += 1, bx += 14) {
        box(g, bx, top, 10, (i + row) % 3 === 0 ? spineH - 4 : spineH, SPINES[(i * 2 + row) % SPINES.length], 1, 2);
      }
    });
  }
  slots.forEach((s) => {
    g.fillStyle(navy, 0.35);
    g.fillRect(s.x - 12, s.y - 16, 24, 32);
    g.lineStyle(2, navy);
    g.strokeRect(s.x - 12, s.y - 16, 24, 32);
  });
  return g;
}

// 책 한 권. standing이면 칸에 꽂힌 노란 책등, 아니면 누워 있는 크림색 책. 가운데에 표지 그림(shape).
export function drawBook(scene, x, y, shape, standing) {
  const g = create(scene, x, y, -1);
  if (standing) {
    box(g, -10, -15, 20, 30, yellow, 2, 2);
    mark(g, shape, 0, 0, 5);
  } else {
    box(g, -20, -13, 40, 26, cream, 3, 2);
    g.lineStyle(2, navy);
    g.lineBetween(-14, -11, -14, 11);
    mark(g, shape, 3, 0, 7);
  }
  return g;
}

// 사서 책 카트: 회색 수레에 꽂힌 책등, 뒤쪽(사서 쪽) 진남색 손잡이. 오른쪽이 앞이다.
export function drawCart(scene, x, y) {
  const g = scene.add.graphics({ x, y });
  g.lineStyle(OUTLINE, navy);
  g.lineBetween(-24, -12, -24, 12);
  g.lineBetween(-24, -10, -20, -10);
  g.lineBetween(-24, 10, -20, 10);
  box(g, -20, -15, 40, 30, gray, 4);
  [-14, -6, 2, 10].forEach((bx, i) => box(g, bx, -11, 6, 22, SPINES[i + 1], 1, 2));
  return g;
}

// 검색 PC 책상: 회색 상판 위에 진남색 모니터(크림색 화면)와 크림색 자판
export function drawPcDesk(scene, x, y, width, height) {
  const g = create(scene, x, y);
  box(g, -width / 2, -height / 2, width, height, gray, 6);
  box(g, -26, -height / 2 + 6, 52, 26, navy, 3, 2);
  g.fillStyle(cream);
  g.fillRect(-21, -height / 2 + 10, 42, 18);
  box(g, -24, height / 2 - 20, 48, 12, cream, 2, 2);
  [-16, -8, 0, 8, 16].forEach((kx) => dot(g, kx, height / 2 - 14, 1.5, navy));
  return g;
}

// 실험대: 긴 회색 상판에 안쪽 테두리 줄, 크림색 타일 줄눈, 가스 꼭지 두 개
export function drawLabBench(scene, x, y, width, height) {
  const g = create(scene, x, y);
  box(g, -width / 2, -height / 2, width, height, gray, 6);
  g.lineStyle(2, navy, 0.35);
  g.strokeRect(-width / 2 + 6, -height / 2 + 6, width - 12, height - 12);
  g.lineStyle(2, cream, 0.6);
  for (let tx = -width / 2 + 40; tx < width / 2 - 10; tx += 40) g.lineBetween(tx, -height / 2 + 8, tx, height / 2 - 8);
  g.lineBetween(-width / 2 + 8, 0, width / 2 - 8, 0);
  [-1, 1].forEach((side) => dot(g, side * (width / 2 - 18), -height / 2 + 14, 4, navy));
  return g;
}

// 비커: 위에서 본 크림색 유리 원과 따르는 주둥이, 안쪽 약품(평소 회색, UV 아래에서는 노랗게 빛난다)
export function drawBeaker(scene, x, y, glow) {
  const g = create(scene, x, y, glow ? 41 : -1);
  g.fillStyle(cream);
  g.fillTriangle(-4, -12, 4, -12, 0, -18);
  dot(g, 0, 0, 13, cream, 2);
  dot(g, 0, 0, 8, glow ? yellow : gray);
  if (glow) {
    dotRing(g, 0, 0, 36, 36, 2, yellow, 0.6);
  }
  return g;
}

// 시약장: 회색 장에 문 두 짝(가운데 줄 · 진남색 손잡이), 위에 크림색 약병 줄
export function drawCabinet(scene, x, y, width, height) {
  const g = create(scene, x, y);
  box(g, -width / 2, -height / 2, width, height, gray, 4);
  g.lineStyle(2, navy);
  g.lineBetween(0, -height / 2 + 4, 0, height / 2 - 4);
  dot(g, -6, 8, 3, navy);
  dot(g, 6, 8, 3, navy);
  for (let bx = -width / 2 + 14; bx < width / 2 - 8; bx += 18) dot(g, bx, -height / 2 + 12, 5, cream, 2);
  return g;
}

// 개수대: 회색 조리대에 크림색 개수통 두 개, 진남색 수도꼭지
export function drawSink(scene, x, y, width, height) {
  const g = create(scene, x, y);
  box(g, -width / 2, -height / 2, width, height, gray, 6);
  [-1, 1].forEach((side) => {
    box(g, side * width / 4 - 34, -height / 2 + 14, 68, height - 24, cream, 8, 2);
    dot(g, side * width / 4, -height / 2 + 9, 4, navy);
    dot(g, side * width / 4 + 10, 4, 3, navy, 0);
  });
  return g;
}

// 화이트보드: 회색 테 안 크림색 판, 진남색 글줄과 동그라미, 아래 마커 받침
export function drawWhiteboard(scene, x, y, width, height) {
  const g = create(scene, x, y);
  box(g, -width / 2, -height / 2, width, height, gray, 4);
  g.fillStyle(cream);
  g.fillRect(-width / 2 + 5, -height / 2 + 5, width - 10, height - 14);
  g.lineStyle(2, navy);
  g.lineBetween(-width / 2 + 16, -8, -width / 2 + 100, -8);
  g.lineBetween(-width / 2 + 16, 2, -width / 2 + 140, 2);
  dotRing(g, width / 2 - 40, -3, 14, 14, 2, navy);
  box(g, -width / 2 + 30, height / 2 - 8, 16, 5, red, 2, 1);
  box(g, -width / 2 + 50, height / 2 - 8, 16, 5, navy, 2, 1);
  return g;
}

// UV 램프 스위치: 벽에 붙은 회색 판, 진남색 스위치, 노란 램프 표시
export function drawUvSwitch(scene, x, y) {
  const g = create(scene, x, y, -1);
  box(g, -13, -19, 26, 38, gray, 5);
  box(g, -6, -10, 12, 18, navy, 3, 2);
  dot(g, 0, 13, 3, yellow);
  return g;
}

// 그랜드 피아노: 위에서 본 회색 몸통(오른쪽이 둥근 날개 모양), 열린 뚜껑 줄, 아래쪽 진남색 건반 띠와 크림색 흰건반
export function drawGrandPiano(scene, x, y, width, height) {
  const g = create(scene, x, y);
  const half = OUTLINE / 2;
  dotRect(g, -width / 2 - half, -height / 2 - half, width * 0.7 + OUTLINE, height + OUTLINE, 4, navy);
  dotEllipse(g, width * 0.15, 0, width * 0.7 + OUTLINE, height + OUTLINE, navy);
  dotRect(g, -width / 2 + half, -height / 2 + half, width * 0.7 - OUTLINE, height - OUTLINE, 4, gray);
  dotEllipse(g, width * 0.15, 0, width * 0.7 - OUTLINE, height - OUTLINE, gray);
  g.fillStyle(gray);
  g.fillRect(-width / 2 + 2, -height / 2 + 2, width * 0.66, height - 4);
  g.lineStyle(2, navy, 0.35);
  g.lineBetween(-width / 2 + 10, -height / 2 + 12, width / 2 - 20, height / 2 - 30);
  box(g, -width / 2 + 10, height / 2 - 22, width * 0.6, 16, navy, 2, 2);
  for (let kx = -width / 2 + 14; kx < -width / 2 + width * 0.6 + 4; kx += 10) {
    g.fillStyle(cream);
    g.fillRect(kx, height / 2 - 19, 7, 10);
  }
  return g;
}

// 바닥 건반 하나: 크림색 건반(밟으면 노랑)에 진남색 외곽선
export function drawFloorKey(scene, x, y, width, height, pressed = false) {
  const g = create(scene, x, y, -3);
  box(g, -width / 2, -height / 2, width, height, pressed ? yellow : cream, 3);
  return g;
}

// 이젤: 회색 세 다리 위 크림색 캔버스, 노랑 · 회색 물감 자국
export function drawEasel(scene, x, y, width, height) {
  const g = create(scene, x, y);
  g.lineStyle(OUTLINE, navy);
  g.lineBetween(-width / 2 + 6, height / 2, 0, -height / 2);
  g.lineBetween(width / 2 - 6, height / 2, 0, -height / 2);
  box(g, -width / 2, -height / 2 + 6, width, height - 16, cream, 2);
  dot(g, -width / 6, 0, 7, yellow);
  box(g, 0, -6, width / 3, 10, gray, 2, 2);
  return g;
}

// 조각상: 회색 네모 받침대 위 크림색 둥근 흉상과 진남색 받침 줄
export function drawStatue(scene, x, y, width, height) {
  const g = create(scene, x, y);
  box(g, -width / 2, -height / 2, width, height, gray, 4);
  g.lineStyle(2, navy, 0.35);
  g.strokeRect(-width / 2 + 6, -height / 2 + 6, width - 12, height - 12);
  dot(g, 0, 4, width / 4, cream, 2);
  dot(g, 0, -6, width / 7, cream, 2);
  return g;
}

// 보면대: 진남색 받침 점 위 회색 판과 크림색 악보
export function drawMusicStand(scene, x, y, width, height) {
  const g = create(scene, x, y);
  dot(g, 0, height / 2 - 2, 5, navy);
  box(g, -width / 2, -height / 2, width, height - 8, gray, 3);
  box(g, -width / 2 + 6, -height / 2 + 4, width - 12, height - 18, cream, 1, 2);
  g.lineStyle(1.5, navy, 0.6);
  [-6, -1, 4].forEach((dy) => g.lineBetween(-width / 2 + 10, dy, width / 2 - 10, dy));
  return g;
}

// 조리대: 회색 상판에 크림색 도마, 진남색 냄비 두 개
export function drawKitchenCounter(scene, x, y, width, height) {
  const g = create(scene, x, y);
  box(g, -width / 2, -height / 2, width, height, gray, 6);
  g.lineStyle(2, navy, 0.35);
  g.strokeRect(-width / 2 + 6, -height / 2 + 6, width - 12, height - 12);
  box(g, -width / 2 + 16, -12, 60, 24, cream, 3, 2);
  [width / 2 - 70, width / 2 - 30].forEach((cx) => {
    dot(g, cx, 0, 14, navy);
    dot(g, cx, 0, 9, gray, 2);
  });
  return g;
}

// 마스터키 (Stage 07 조리대 위): 노란 고리 머리, 대롱, 아래로 난 이빨 둘.
// broken이면 대롱 가운데가 끊겨 두 조각이 어긋나 있다 (왼쪽 조각은 살짝 위, 오른쪽 조각은 살짝 아래로).
export function drawMasterKey(scene, x, y, broken) {
  const g = create(scene, x, y, -1);
  const lift = broken ? -3 : 0;
  const drop = broken ? 4 : 0;
  const gap = broken ? 6 : 0;
  dot(g, -22, lift, 11, yellow, OUTLINE);
  dot(g, -22, lift, 4, gray);
  if (broken) {
    box(g, -12, lift - 3, 12, 6, yellow, 0, 2);
    box(g, gap, drop - 3, 22, 6, yellow, 0, 2);
  } else {
    box(g, -12, -3, 34, 6, yellow, 0, 2);
  }
  box(g, gap + 12, drop + 2, 4, 6, yellow, 0, 2);
  box(g, gap + 18, drop + 2, 4, 9, yellow, 0, 2);
  return g;
}

// 주방 서랍장: 회색 장에 서랍 세 칸(위 · 가운데 · 아래)과 크림색 손잡이
export function drawDrawers(scene, x, y, width, height) {
  const g = create(scene, x, y);
  box(g, -width / 2, -height / 2, width, height, gray, 4);
  const h = (height - 12) / 3;
  for (let i = 0; i < 3; i += 1) {
    const top = -height / 2 + 6 + i * h;
    box(g, -width / 2 + 6, top, width - 12, h - 4, gray, 2, 2);
    box(g, -8, top + h / 2 - 5, 16, 6, cream, 2, 1);
  }
  return g;
}

// 식탁: 회색 상판에 크림색 식판 두 개(노란 반찬), 위아래 진남색 의자
export function drawDiningTable(scene, x, y, width, height) {
  const g = create(scene, x, y);
  [-1, 1].forEach((side) => [-width / 4, width / 4].forEach((cx) => box(g, cx - 12, side > 0 ? height / 2 - 2 : -height / 2 - 10, 24, 12, navy, 4, 1)));
  box(g, -width / 2, -height / 2, width, height, gray, 6);
  [-width / 4, width / 4].forEach((cx) => {
    box(g, cx - 20, -12, 40, 24, cream, 3, 2);
    dot(g, cx - 8, -2, 4, yellow);
    dot(g, cx + 8, 3, 4, gray);
  });
  return g;
}

// 배식대: 세로로 긴 회색 대에 크림색 반찬통 줄, 안쪽(아래로 숨을 수 있는 자리)은 진남색 35% 그늘
export function drawServingCounter(scene, x, y, width, height) {
  const g = create(scene, x, y);
  g.fillStyle(navy, 0.35);
  g.fillRect(-width / 2 + 4, -height / 2 + 4, width - 8, height - 8);
  g.lineStyle(OUTLINE, navy);
  g.strokeRect(-width / 2, -height / 2, width, height);
  for (let ty = -height / 2 + 30; ty < height / 2 - 10; ty += 50) {
    box(g, -width / 2 + 6, ty - 16, width - 12, 32, gray, 4, 2);
    box(g, -width / 2 + 14, ty - 10, width - 28, 20, cream, 3, 2);
  }
  return g;
}

// 교직원 사물함: 회색 칸 두 개, 진남색 자물쇠
export function drawLocker(scene, x, y, width, height) {
  const g = create(scene, x, y);
  box(g, -width / 2, -height / 2, width, height, gray, 4);
  g.lineStyle(2, navy);
  g.lineBetween(0, -height / 2 + 4, 0, height / 2 - 4);
  [-1, 1].forEach((side) => [-8, 0, 8].forEach((dy) => g.lineBetween(side * width / 4 - 8, -height / 4 + dy / 2, side * width / 4 + 8, -height / 4 + dy / 2)));
  box(g, -6, 6, 12, 12, navy, 3, 1);
  dot(g, 0, 12, 2, yellow);
  return g;
}

// 바닥 음식 부스러기: 노란 과자 조각 몇 개
export function drawCrumbs(scene, x, y) {
  const g = create(scene, x, y, -1);
  [[-6, -3, 5], [5, -5, 4], [2, 5, 6], [-7, 6, 3]].forEach(([cx, cy, r]) => dot(g, cx, cy, r, yellow, 2));
  return g;
}

// 스피드게이트 한 칸: 위아래 회색 기둥과 가운데 날개. 닫히면 회색 날개가 칸을 막고, 열리면 노란 날개가 기둥 쪽으로 접힌다.
// g: 다시 그릴 Graphics (가운데 기준), laneHeight: 칸 높이
export function drawSpeedGate(g, width, laneHeight, open) {
  g.clear();
  [-1, 1].forEach((side) => {
    box(g, -width / 2, side * laneHeight / 2 - 6, width, 12, gray, 3);
    if (open) box(g, -3, side * (laneHeight / 2 - 12) - 4, 6, 8, yellow, 2, 2);
  });
  if (!open) box(g, -3, -laneHeight / 2 + 6, 6, laneHeight - 12, gray, 2, 2);
}

// 로비 소파: 등받이 · 팔걸이가 있는 소파 그림을 그대로 쓰고, 위에 노란 학보를 펼쳐 둔다
export function drawLobbySofa(scene, x, y, width, height) {
  const g = drawSofa(scene, x, y, width, height);
  box(g, 10, -4, 44, 28, yellow, 2, 2);
  g.lineStyle(1.5, navy, 0.6);
  [4, 10, 16].forEach((dy) => g.lineBetween(16, dy, 48, dy));
  return g;
}

// 파쇄기: 회색 통에 진남색 투입구, 안쪽에 비치는 크림색 종이 띠
export function drawShredder(scene, x, y, width, height) {
  const g = create(scene, x, y);
  box(g, -width / 2, -height / 2, width, height, gray, 6);
  box(g, -width / 2 + 8, -height / 2 + 8, width - 16, 8, navy, 2, 1);
  g.lineStyle(2, cream);
  for (let sx = -width / 2 + 14; sx < width / 2 - 10; sx += 7) g.lineBetween(sx, -height / 2 + 22, sx + 2, height / 2 - 8);
  return g;
}

// 서류 캐비닛: 회색 장에 가로 서랍 세 칸, 서랍마다 크림색 이름표와 진남색 손잡이
export function drawFileCabinet(scene, x, y, width, height) {
  const g = create(scene, x, y);
  box(g, -width / 2, -height / 2, width, height, gray, 4);
  const w = (width - 12) / 3;
  for (let i = 0; i < 3; i += 1) {
    const left = -width / 2 + 6 + i * w;
    box(g, left, -height / 2 + 6, w - 4, height - 12, gray, 2, 2);
    box(g, left + w / 2 - 12, -height / 2 + 12, 20, 10, cream, 1, 1);
    box(g, left + w / 2 - 10, 6, 16, 5, navy, 2, 1);
  }
  return g;
}

// 탁상달력: 진남색 받침 위 크림색 달력과 빨간 머리띠, 노란 스티커 하나
export function drawDeskCalendar(scene, x, y) {
  const g = create(scene, x, y, -1);
  box(g, -16, -12, 32, 26, cream, 2, 2);
  box(g, -16, -12, 32, 8, red, 2, 2);
  dot(g, 6, 5, 4, yellow);
  return g;
}
