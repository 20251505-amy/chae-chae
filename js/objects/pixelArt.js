import { COLORS } from '../ui/style.js';

// 도트(픽셀) 그림 (design.md: 시작 화면 제목 글씨 같은 도트 느낌).
// 원 · 타원 · 사각형 · 세모 · 선을 PX 크기 칸에 맞춰 칠하고, 마지막에 바깥 둘레에 짙은 갈색 테두리 한 칸을 두른다.
// 좌표는 화면 픽셀 그대로 쓰고 (0, 0)이 그림 가운데다. 그린 뒤 draw(graphics)로 옮긴다.
export const PX = 2; // 도트 한 칸 크기 (화면 픽셀)

export default class PixelArt {
  constructor() {
    this.cells = new Map(); // "열,행" → 색
  }

  // 칸 (i, j)의 가운데가 inside(x, y)를 만족하면 칠한다. stroke가 있으면 도형의 가장자리 칸을 stroke 색으로 칠한다.
  fill(left, top, right, bottom, inside, color, stroke) {
    const i0 = Math.floor(left / PX);
    const i1 = Math.ceil(right / PX);
    const j0 = Math.floor(top / PX);
    const j1 = Math.ceil(bottom / PX);
    const hit = (i, j) => inside((i + 0.5) * PX, (j + 0.5) * PX);
    for (let i = i0; i <= i1; i += 1) {
      for (let j = j0; j <= j1; j += 1) {
        if (!hit(i, j)) continue;
        const edge = stroke !== undefined && (!hit(i - 1, j) || !hit(i + 1, j) || !hit(i, j - 1) || !hit(i, j + 1));
        this.cells.set(`${i},${j}`, edge ? stroke : color);
      }
    }
    return this;
  }

  ellipse(x, y, w, h, color, stroke) {
    const rx = w / 2;
    const ry = h / 2;
    return this.fill(x - rx, y - ry, x + rx, y + ry,
      (px, py) => ((px - x) / rx) ** 2 + ((py - y) / ry) ** 2 <= 1, color, stroke);
  }

  circle(x, y, r, color, stroke) {
    return this.ellipse(x, y, r * 2, r * 2, color, stroke);
  }

  rect(x, y, w, h, color, stroke) {
    return this.fill(x, y, x + w, y + h,
      (px, py) => px >= x && px <= x + w && py >= y && py <= y + h, color, stroke);
  }

  triangle(x1, y1, x2, y2, x3, y3, color) {
    const side = (ax, ay, bx, by, px, py) => (bx - ax) * (py - ay) - (by - ay) * (px - ax);
    return this.fill(Math.min(x1, x2, x3), Math.min(y1, y2, y3), Math.max(x1, x2, x3), Math.max(y1, y2, y3),
      (px, py) => {
        const a = side(x1, y1, x2, y2, px, py);
        const b = side(x2, y2, x3, y3, px, py);
        const c = side(x3, y3, x1, y1, px, py);
        return (a >= 0 && b >= 0 && c >= 0) || (a <= 0 && b <= 0 && c <= 0);
      }, color);
  }

  // 한 칸 굵기의 곧은 선
  line(x1, y1, x2, y2, color) {
    const steps = Math.max(1, Math.ceil(Math.hypot(x2 - x1, y2 - y1) / PX));
    for (let s = 0; s <= steps; s += 1) {
      const t = s / steps;
      this.cells.set(`${Math.floor((x1 + (x2 - x1) * t) / PX)},${Math.floor((y1 + (y2 - y1) * t) / PX)}`, color);
    }
    return this;
  }

  // 칠한 칸 바깥 둘레에 짙은 갈색 테두리 한 칸을 두르고, 같은 색이 이어진 칸은 한 번에 graphics에 그린다.
  draw(g) {
    const ring = new Map();
    this.cells.forEach((_, key) => {
      const [i, j] = key.split(',').map(Number);
      [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([di, dj]) => {
        const k = `${i + di},${j + dj}`;
        if (!this.cells.has(k)) ring.set(k, COLORS.navy);
      });
    });
    const all = new Map([...ring, ...this.cells]);

    const rows = new Map(); // 행 → [[열, 색], ...]
    all.forEach((color, key) => {
      const [i, j] = key.split(',').map(Number);
      if (!rows.has(j)) rows.set(j, []);
      rows.get(j).push([i, color]);
    });
    rows.forEach((row, j) => {
      row.sort((a, b) => a[0] - b[0]);
      let start = 0;
      for (let n = 1; n <= row.length; n += 1) {
        const runEnds = n === row.length || row[n][0] !== row[n - 1][0] + 1 || row[n][1] !== row[start][1];
        if (!runEnds) continue;
        g.fillStyle(row[start][1]);
        g.fillRect(row[start][0] * PX, j * PX, (row[n - 1][0] - row[start][0] + 1) * PX, PX);
        start = n;
      }
    });
  }
}

// 아래 셋은 Graphics에 바로 그리는 도트 도형이다 (가구 · 바닥 그림, props.js · floors.js · campus.js).

// 모서리를 step 크기 두 칸 계단으로 깎은 사각형 (step이 0이면 그냥 사각형)
export function dotRect(g, x, y, w, h, step, color, alpha = 1) {
  g.fillStyle(color, alpha);
  if (step <= 0) {
    g.fillRect(x, y, w, h);
    return;
  }
  g.fillRect(x + step * 2, y, w - step * 4, h);
  g.fillRect(x + step, y + step, w - step * 2, h - step * 2);
  g.fillRect(x, y + step * 2, w, h - step * 4);
}

// 타원의 가로 반폭을 PX 줄마다 PX 단위로 맞춘다.
function rowHalves(w, h) {
  const rx = w / 2;
  const ry = h / 2;
  const rows = [];
  for (let dy = -ry; dy < ry; dy += PX) {
    const mid = Math.min(Math.abs(dy), Math.abs(dy + PX)); // 줄의 가운데 쪽 가장자리
    const half = rx * Math.sqrt(Math.max(0, 1 - (mid / ry) ** 2));
    rows.push({ dy, half: Math.round(half / PX) * PX });
  }
  return rows;
}

// 도트 타원 채우기 (원은 w = h)
export function dotEllipse(g, x, y, w, h, color, alpha = 1) {
  g.fillStyle(color, alpha);
  rowHalves(w, h).forEach(({ dy, half }) => {
    if (half > 0) g.fillRect(x - half, y + dy, half * 2, PX);
  });
}

// 도트 타원 테두리: 가운데 선 기준 line 두께
export function dotRing(g, x, y, w, h, line, color, alpha = 1) {
  g.fillStyle(color, alpha);
  const inner = rowHalves(w - line, h - line);
  const innerTop = -(h - line) / 2;
  rowHalves(w + line, h + line).forEach(({ dy, half }) => {
    if (half <= 0) return;
    const row = inner[Math.floor((dy - innerTop) / PX)];
    const hole = row && dy >= innerTop ? row.half : 0;
    if (hole <= 0) {
      g.fillRect(x - half, y + dy, half * 2, PX);
      return;
    }
    g.fillRect(x - half, y + dy, half - hole, PX);
    g.fillRect(x + hole, y + dy, half - hole, PX);
  });
}
