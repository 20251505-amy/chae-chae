// 바깥 스테이지의 바닥(잔디 · 길 · 광장), 잔디 꾸밈(풀 · 꽃 · 덤불 · 고양이)과 디자인용 건물. 충돌 판정은 없고 그림만 그린다.
// 실제 서울교대 배치를 본떴다: 정문(사향문)을 들어서면 왼쪽에 미술2관(1층 다솜채 카페),
// 오른쪽에 사향융합체육관이 있다. (서울교대 캠퍼스맵 · 나무위키 참고)
// design.md: 짙은 갈색 외곽선 3px, 모서리는 계단 모양 · 원은 도트 원(도트 느낌). 바닥은 잔디, 길은 보도블록 색으로 나타낸다.
import { COLORS, CSS_COLORS, OUTLINE, TEXT } from '../ui/style.js';
import PixelArt, { PX, dotRect, dotEllipse, dotRing } from './pixelArt.js';

const { navy, gray, cream } = COLORS;
const FLOOR_DEPTH = -6;
const BUILDING_DEPTH = -5;
const DECOR_DEPTH = -5.5; // 덤불 · 고양이 (길 위, 건물 · 물건 · NPC 아래)
const CAT_SCALE = 1.5; // 고양이 그림 크기 (구구보다 조금 크게)

// 바깥 바닥: 화면 전체 잔디 위에 보도블록 길(walkways 사각형들 + 둥근 광장)을 도트로 그린다.
// 걸을 수 있는 경계(장면의 walkAreas)는 사각형 그대로이고, 그림의 가장자리만 아주 살짝(±3px) 구불구불하다.
// walkways: [{ x, y, width, height }] (가운데 기준), plaza: { x, y, radius }
const WOBBLE = 2.5; // 가장자리가 흔들리는 정도 (픽셀)
const BRICK_W = 32; // 보도블록 한 장 (가로)
const BRICK_H = 16; // 보도블록 한 장 (세로)

function inRect(r, x, y) {
  return Math.abs(x - r.x) <= r.width / 2 && Math.abs(y - r.y) <= r.height / 2;
}

function makePathTest(walkways, plaza) {
  return (x, y) => {
    const wx = x + WOBBLE * Math.sin(y * 0.045 + 1.3) + WOBBLE * 0.5 * Math.sin(y * 0.11);
    const wy = y + WOBBLE * Math.sin(x * 0.04) + WOBBLE * 0.5 * Math.sin(x * 0.13 + 2);
    return walkways.some((r) => inRect(r, wx, wy)) || Math.hypot(wx - plaza.x, wy - plaza.y) <= plaza.radius;
  };
}

export function drawGround(scene, walkways, plaza) {
  const { width, height } = scene.scale;
  const g = scene.add.graphics().setDepth(FLOOR_DEPTH);
  g.fillStyle(COLORS.grass);
  g.fillRect(0, 0, width, height);

  const isPath = makePathTest(walkways, plaza);
  const inPlaza = (x, y) => Math.hypot(x - plaza.x, y - plaza.y) < plaza.radius - 6;
  // 칸 종류: 0 잔디 · 1 보도블록 · 2 블록 줄눈 · 3 길 가장자리
  const kind = (x, y) => {
    if (!isPath(x, y)) return 0;
    if (!isPath(x - PX, y) || !isPath(x + PX, y) || !isPath(x, y - PX) || !isPath(x, y + PX)) return 3;
    if (inPlaza(x, y)) return 1;
    const row = Math.floor(y / BRICK_H);
    const joint = y % BRICK_H < PX || (x + (row % 2) * (BRICK_W / 2)) % BRICK_W < PX;
    return joint ? 2 : 1;
  };
  const styles = { 1: [COLORS.stone, 1], 2: [COLORS.gray, 0.35], 3: [navy, 0.6] };
  for (let y = 0; y < height; y += PX) {
    let start = 0;
    let current = kind(0, y);
    for (let x = PX; x <= width; x += PX) {
      const next = x < width ? kind(x, y) : -1;
      if (next === current) continue;
      if (current) {
        g.fillStyle(...styles[current]);
        g.fillRect(start, y, x - start, PX);
      }
      start = x;
      current = next;
    }
  }
  // 광장: 블록 대신 동심원 줄눈
  for (let r = plaza.radius - 18; r > 10; r -= 18) dotRing(g, plaza.x, plaza.y, r * 2, r * 2, 2, gray, 0.35);
  return g;
}

// 잔디 꾸밈: 풀 포기와 작은 꽃을 길 · avoid 사각형(건물 · 물건) 밖에 흩뿌린다. 매번 같은 자리에 놓이게 정해진 난수를 쓴다.
export function drawGrassDecor(scene, walkways, plaza, avoid) {
  const { width, height } = scene.scale;
  const g = scene.add.graphics().setDepth(FLOOR_DEPTH);
  const isPath = makePathTest(walkways, plaza);
  let seed = 7;
  const random = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  const free = (x, y, margin) => !isPath(x, y)
    && ![[-margin, 0], [margin, 0], [0, -margin], [0, margin]].some(([dx, dy]) => isPath(x + dx, y + dy))
    && !avoid.some((r) => inRect({ ...r, width: r.width + margin * 2, height: r.height + margin * 2 }, x, y));
  const snap = (v) => Math.round(v / PX) * PX;

  // 옅은 잔디 얼룩
  for (let i = 0; i < 260; i += 1) {
    const x = snap(random() * width);
    const y = snap(random() * height);
    if (!free(x, y, 4)) continue;
    g.fillStyle(COLORS.leaf, 0.25);
    g.fillRect(x, y, PX * 2, PX);
  }
  // 풀 포기: 가운데 긴 잎 하나와 양옆 짧은 잎
  for (let i = 0; i < 150; i += 1) {
    const x = snap(random() * width);
    const y = snap(random() * height);
    if (!free(x, y, 10)) continue;
    g.fillStyle(COLORS.leaf);
    g.fillRect(x, y - 6, PX, 8);
    g.fillRect(x - 4, y - 2, PX, 4);
    g.fillRect(x + 4, y - 2, PX, 4);
  }
  // 작은 꽃: 꽃잎 네 장과 노란 꽃술
  const petals = [COLORS.coral, cream, COLORS.plum, COLORS.yellow];
  for (let i = 0; i < 45; i += 1) {
    const x = snap(random() * width);
    const y = snap(random() * height);
    if (!free(x, y, 14)) continue;
    g.fillStyle(petals[i % petals.length]);
    [[-4, 0], [4, 0], [0, -4], [0, 4]].forEach(([dx, dy]) => g.fillRect(x + dx - 1, y + dy - 1, 4, 4));
    g.fillStyle(i % petals.length === 3 ? COLORS.coral : COLORS.yellow);
    g.fillRect(x - 1, y - 1, 4, 4);
  }
  return g;
}

// 덤불: 짙은 잎 타원 둘셋에 밝은 잎 점 (충돌 없음)
export function drawBush(scene, x, y, size) {
  const g = scene.add.graphics({ x, y }).setDepth(DECOR_DEPTH);
  const art = new PixelArt()
    .ellipse(-size * 0.25, 2, size * 0.7, size * 0.6, COLORS.leaf)
    .ellipse(size * 0.25, 2, size * 0.7, size * 0.6, COLORS.leaf)
    .ellipse(0, -size * 0.12, size * 0.7, size * 0.6, COLORS.leaf);
  [[-size * 0.25, -2], [size * 0.15, -size * 0.2], [size * 0.3, 4]].forEach(([dx, dy]) => art.rect(dx, dy, 4, 4, COLORS.grass));
  art.draw(g);
  return g;
}

// 고양이 (위에서 본 모습, 오른쪽을 본다). kind: 'tabby'(웅크려 자는 노란 줄무늬 고양이, 숨 쉬듯 부풀었다 줄어든다)
// · 'tuxedo'(엎드린 검은 고양이, 크림색 가슴과 발, 노란 눈). 장식이라 충돌 · 감지는 없다.
export function drawCat(scene, x, y, kind) {
  const g = scene.add.graphics();
  const art = new PixelArt();
  if (kind === 'tabby') {
    art.ellipse(-14, 8, 22, 8, COLORS.yellow) // 몸을 감은 꼬리
      .circle(0, 0, 13, COLORS.yellow) // 동그랗게 만 몸
      .line(-6, -10, -2, -4, gray).line(-10, -4, -4, 0, gray).line(-9, 4, -3, 4, gray) // 줄무늬
      .circle(8, -4, 7, COLORS.yellow) // 머리
      .triangle(4, -10, 8, -10, 5, -15, COLORS.yellow) // 귀
      .triangle(10, -9, 14, -6, 14, -12, COLORS.yellow)
      .rect(8, -4, 4, 2, navy) // 감은 눈
      .rect(14, -2, 2, 2, COLORS.coral); // 코
  } else {
    art.rect(-26, -2, 12, 4, navy) // 꼬리
      .ellipse(-4, 0, 26, 20, navy) // 몸
      .ellipse(2, 0, 10, 10, cream) // 가슴
      .rect(8, -8, 4, 4, cream).rect(8, 4, 4, 4, cream) // 앞발
      .circle(12, 0, 7, navy) // 머리
      .triangle(9, -6, 13, -6, 10, -12, navy) // 귀
      .triangle(9, 6, 13, 6, 10, 12, navy)
      .rect(14, -4, 2, 2, COLORS.yellow).rect(14, 2, 2, 2, COLORS.yellow); // 눈
  }
  art.draw(g);
  const cat = scene.add.container(x, y, [g]).setDepth(DECOR_DEPTH).setScale(CAT_SCALE);
  if (kind === 'tabby') {
    scene.tweens.add({ targets: cat, scaleX: CAT_SCALE * 1.05, scaleY: CAT_SCALE * 1.05, duration: 1400, ease: 'Sine.easeInOut', yoyo: true, repeat: -1 });
  }
  return cat;
}

// 위에서 본 건물: 그림자, 회색 옥상, 안쪽 난간 줄, 옥상 실외기, 크림색 이름판
// b: { x, y, width, height, name, sub?, roof?(옥상 색, 없으면 나무색) } (가운데 기준)
export function drawBuilding(scene, b) {
  const g = scene.add.graphics().setDepth(BUILDING_DEPTH);
  const left = b.x - b.width / 2;
  const top = b.y - b.height / 2;
  dotRect(g, left + 8, top + 8, b.width, b.height, 3, navy, 0.35);
  dotRect(g, left - OUTLINE / 2, top - OUTLINE / 2, b.width + OUTLINE, b.height + OUTLINE, 3, navy);
  dotRect(g, left + OUTLINE / 2, top + OUTLINE / 2, b.width - OUTLINE, b.height - OUTLINE, 3, b.roof ?? gray);
  g.lineStyle(2, navy, 0.35);
  g.strokeRect(left + 8, top + 8, b.width - 16, b.height - 16);
  // 옥상 실외기 두 대 (팬 날개 원)
  [[left + 24, top + 24], [left + 52, top + 24]].forEach(([ux, uy]) => {
    g.fillStyle(cream);
    g.fillRect(ux - 10, uy - 10, 20, 20);
    g.lineStyle(2, navy);
    g.strokeRect(ux - 10, uy - 10, 20, 20);
    dotRing(g, ux, uy, 12, 12, 2, navy);
  });

  const label = b.sub ? `${b.name}\n${b.sub}` : b.name;
  const text = scene.add.text(b.x, b.y + 6, label, {
    ...TEXT.small,
    align: 'center',
    backgroundColor: CSS_COLORS.cream,
    padding: { x: 8, y: 4 },
  }).setOrigin(0.5).setDepth(BUILDING_DEPTH);
  return [g, text];
}

// 정문 기둥 한 쌍과 이름표. 길(가로)의 왼쪽 끝에 세운다.
// x: 기둥 가로 위치, y: 길 가운데, gap: 두 기둥 사이 (길 폭)
export function drawGate(scene, x, y, gap, name) {
  const g = scene.add.graphics().setDepth(BUILDING_DEPTH);
  [-1, 1].forEach((side) => {
    const py = y + side * (gap / 2 + 12);
    dotRect(g, x - 12 + 5, py - 12 + 5, 24, 24, 2, navy, 0.35);
    dotRect(g, x - 12 - OUTLINE / 2, py - 12 - OUTLINE / 2, 24 + OUTLINE, 24 + OUTLINE, 2, navy);
    dotRect(g, x - 12 + OUTLINE / 2, py - 12 + OUTLINE / 2, 24 - OUTLINE, 24 - OUTLINE, 2, gray);
    dotEllipse(g, x, py, 10, 10, cream);
  });
  if (!name) return [g];
  const text = scene.add.text(x + 20, y - gap / 2 - 30, name, TEXT.small).setOrigin(0, 0.5).setDepth(BUILDING_DEPTH);
  return [g, text];
}
