// 자세히 보기 창 안의 종이를 단서 종류(style)마다 다르게 그린다.
// design.md의 색 · 짙은 갈색 외곽선 3px을 쓰고, 종이 테두리는 모서리를 계단으로 깎은 도트 모양이다. 모든 좌표는 종이 칸 가운데(0, 0) 기준이다.
//
// 단서의 style과 쓰는 값:
//   newspaper: masthead, date, headline(줄바꿈 \n), article, photoCaption?(사진 아래 글, 없으면 '▲ 정문의 비둘기') — 신문 조각 (비둘기 사진 포함)
//   diary:     date?, lines[], heading?(기본 '나의 일기'), postit? — 줄 쳐진 일기장 · 필기 노트 (한 줄에 한 문장, postit은 분홍 포스트잇)
//   note:      text, postit?                                  — 테이프 붙은 쪽지 (postit이 있으면 오른쪽 아래 노란 포스트잇)
//   sign:      heading, lines[], postit?                      — 회색 안내판 (postit이 있으면 오른쪽 아래 노란 포스트잇)
//   loanCard:  book, rows[[대출일, 대출자, 비고]...]            — 누런 도서 대출 카드 (칸이 그어진 표)
//   screen:    heading, rows[[제목, 청구기호]...], postit?      — 컴퓨터 모니터 속 검색 결과 창 (postit은 모니터 모서리에)
//   report:    heading, date, rows[[항목, 내용]...], figure      — 하얀 실험 보고서 (스테이플러 침, 항목 표, 오른쪽에 비둘기 그림과 그림 설명)
//   phoneMemo: heading, rows[[부서, 번호]...]                 — 스프링 달린 하얀 메모지에 삐뚤빼뚤한 손글씨 (번호의 ?는 커피 얼룩에 덮인 자리)
//   chalk:     lines[], arrowTo?, postit?                     — 진남색 칠판 (arrowTo가 있으면 그 이름표를 단 소파 그림과 화살표,
//                                                               postit이 있으면 오른쪽 아래에 붙인 노란 포스트잇과 그 위 손글씨)
//   poster:    sheetLines[], heading, clocks[[시, 분]...], clockLabels[], footer — 코르크 게시판
//   photo:     back                                           — 액자 속 사진 (학생과 비둘기)
//   beakers:   labels[], glow?                                — 비커 줄 (glow이면 UV 램프 아래: 어두운 바탕에 약품이 빛난다)
//   score:     heading, notes[], noteLabels[]?, footer?       — 오선 악보 (notes: 도=0 · 레=1 … 시=6, 도는 아래 덧줄)
//   strips:    strips[]                                       — 파쇄기에 잘린 가는 종이 조각들 (조금씩 비뚤게)
//   calendar:  heading, days[{ date, sticker }]               — 탁상달력 (sticker: pigeon · crown · paper 그림만)
//   picture:   rows[[칸...]], caption?                         — 글 없이 그림과 화살표로만 그린 쪽지 (구구도 알아본다)
//              칸: 'arrow' · { icon, label? } (icon: snow · fire · beaker · crown · pigeon · phone · elevator · doorlock · graduate)
//                  · { boxes: '20__' } (글자 칸 줄, _는 비어 있는 노란 칸) · { text }
//   trail:     heading, map{ area, rects[{ x, y, width, height, fill?, label? }], path[{ x, y }] } — 배치도 위 비둘기 발자국 길 (좌표는 방 기준, 종이에 맞게 줄인다)
import Gugu from '../objects/Gugu.js';
import { COLORS, CSS_COLORS, OUTLINE, TEXT } from './style.js';
import { dotEllipse, dotRect, dotRing } from '../objects/pixelArt.js';

export const PAPER_WIDTH = 804;
export const PAPER_HEIGHT = 340;

const W = PAPER_WIDTH;
const H = PAPER_HEIGHT;

// 단서를 그린 게임 오브젝트 목록을 돌려준다. 자세히 보기 창이 컨테이너에 넣는다.
export function drawPaper(scene, clue) {
  return (STYLES[clue.style] ?? drawNote)(scene, clue);
}

const STYLES = {
  newspaper: drawNewspaper,
  diary: drawDiary,
  note: drawNote,
  sign: drawSign,
  loanCard: drawLoanCard,
  screen: drawScreen,
  phoneMemo: drawPhoneMemo,
  report: drawReport,
  chalk: drawChalk,
  poster: drawPoster,
  photo: drawPhoto,
  beakers: drawBeakers,
  score: drawScore,
  strips: drawStrips,
  calendar: drawCalendar,
  trail: drawTrail,
  picture: drawPicture,
};

// (x, y)를 가운데로 하는 종이 한 장: 짙은 갈색 외곽선 3px, 모서리는 계단 모양
function sheet(scene, x, y, w, h, color) {
  const g = scene.add.graphics({ x, y });
  const step = Math.min(3, Math.floor(Math.min(w, h) / 8));
  dotRect(g, -w / 2 - OUTLINE / 2, -h / 2 - OUTLINE / 2, w + OUTLINE, h + OUTLINE, step, COLORS.navy);
  dotRect(g, -w / 2 + OUTLINE / 2, -h / 2 + OUTLINE / 2, w - OUTLINE, h - OUTLINE, step, color);
  return g;
}

// 목에 하얀 점이 있는 비둘기 (구구와 같은 그림)
function pigeon(scene, x, y, scale) {
  const g = scene.add.graphics();
  Gugu.drawLook(g, COLORS.pigeon);
  g.fillStyle(COLORS.cream);
  g.fillCircle(7, 0, 3.5);
  return scene.add.container(x, y, [g]).setScale(scale).setRotation(-Math.PI / 2);
}

// 신문 조각: 제호 · 날짜, 굵은 속보 제목, 왼쪽 비둘기 사진, 오른쪽 기사
function drawNewspaper(scene, clue) {
  const left = -W / 2 + 24;
  const top = -H / 2 + 16;
  const photo = { x: left + 85, y: top + 230, w: 170, h: 130 };
  const rule = scene.add.graphics();
  rule.lineStyle(OUTLINE, COLORS.navy);
  rule.lineBetween(left, top + 40, W / 2 - 24, top + 40);
  rule.lineBetween(left, top + 46, W / 2 - 24, top + 46);
  return [
    sheet(scene, 0, 0, W, H, COLORS.cream),
    rule,
    scene.add.text(left, top + 4, clue.masthead, TEXT.normal),
    scene.add.text(W / 2 - 24, top + 8, clue.date, TEXT.small).setOrigin(1, 0),
    scene.add.text(left, top + 54, clue.headline, { ...TEXT.large, lineSpacing: -4 }),
    sheet(scene, photo.x, photo.y, photo.w, photo.h, COLORS.cream),
    pigeon(scene, photo.x, photo.y, 2.2),
    scene.add.text(photo.x, photo.y + photo.h / 2 + 4, clue.photoCaption ?? '▲ 정문의 비둘기', TEXT.small).setOrigin(0.5, 0),
    scene.add.text(left + photo.w + 20, photo.y - photo.h / 2, clue.article, {
      ...TEXT.normal,
      wordWrap: { width: W - photo.w - 68 },
      lineSpacing: 4,
    }),
  ];
}

// 일기장: 노란 종이에 회색 줄, 왼쪽에 빨간 여백 줄. 한 줄에 한 문장씩 (줄바꿈하지 않는다).
function drawDiary(scene, clue) {
  const left = -W / 2;
  const top = -H / 2;
  const marginX = left + 56;
  const firstLine = top + 90;
  const gap = 58;
  const lines = scene.add.graphics();
  lines.lineStyle(2, COLORS.gray);
  for (let i = 0; i < clue.lines.length; i += 1) {
    const y = firstLine + i * gap + 34;
    lines.lineBetween(left + 10, y, W / 2 - 10, y);
  }
  lines.lineStyle(2, COLORS.red);
  lines.lineBetween(marginX, top + 6, marginX, H / 2 - 6);
  const page = [
    sheet(scene, 0, 0, W, H, COLORS.yellow),
    lines,
    scene.add.text(marginX + 16, top + 20, clue.heading ?? '나의 일기', TEXT.normal),
    ...clue.lines.map((line, i) => scene.add.text(marginX + 16, firstLine + i * gap, line, TEXT.normal)),
  ];
  if (clue.date) page.push(scene.add.text(W / 2 - 24, top + 20, clue.date, TEXT.normal).setOrigin(1, 0));
  // 노란 종이 위에서 눈에 띄게 분홍 포스트잇
  if (clue.postit) page.push(...postit(scene, clue.postit, { color: COLORS.coral }));
  return page;
}

// 포스트잇: 종이 오른쪽 아래에 살짝 기울여 붙인 메모지와 그 위 손글씨 (위치 · 크기 · 색은 종이마다 고른다)
function postit(scene, text, { x = W / 2 - 150, y = H / 2 - 48, w = 260, h = 100, color = COLORS.yellow, tilt = -0.05 } = {}) {
  return [
    sheet(scene, x, y, w, h, color).setRotation(tilt),
    scene.add.text(x, y, text, {
      ...TEXT.memo,
      align: 'center',
      lineSpacing: 6,
      wordWrap: { width: w - 24 },
    }).setOrigin(0.5).setRotation(tilt),
  ];
}

// 쪽지: 가운데 작은 크림색 메모지, 위에 노란 테이프 두 장. postit이 있으면 쪽지를 왼쪽 위로 비키고 오른쪽 아래에 포스트잇
function drawNote(scene, clue) {
  const w = 520;
  const h = 200;
  const x = clue.postit ? -110 : 0;
  const y = clue.postit ? -20 : 10;
  const page = [
    sheet(scene, x, y, w, h, COLORS.cream),
    sheet(scene, x - w / 2 + 40, y - h / 2, 80, 24, COLORS.yellow).setRotation(-0.3),
    sheet(scene, x + w / 2 - 40, y - h / 2, 80, 24, COLORS.yellow).setRotation(0.3),
    scene.add.text(x, y, clue.text, {
      ...TEXT.normal,
      align: 'center',
      wordWrap: { width: w - 60 },
      lineSpacing: 8,
    }).setOrigin(0.5),
  ];
  if (clue.postit) page.push(...postit(scene, clue.postit, { x: W / 2 - 160, y: H / 2 - 70, w: 300, h: 140 }));
  return page;
}

// 안내판: 회색 판에 제목과 항목 (postit이 있으면 오른쪽 아래에 노란 포스트잇)
function drawSign(scene, clue) {
  const page = [
    sheet(scene, 0, 0, W - 80, H - 40, COLORS.gray),
    scene.add.text(0, -H / 2 + 50, clue.heading, TEXT.large).setOrigin(0.5),
    scene.add.text(-W / 2 + 90, -H / 2 + 110, clue.lines.join('\n'), { ...TEXT.normal, lineSpacing: 14 }),
  ];
  if (clue.postit) page.push(...postit(scene, clue.postit));
  return page;
}

// 도서 대출 카드: 누런 마분지 카드, 위에 '도서 대출 카드'와 책 제목, 아래 대출일 · 대출자 · 비고 칸이 그어진 표
function drawLoanCard(scene, clue) {
  const w = W - 140;
  const h = H - 10;
  const left = -w / 2;
  const top = -h / 2;
  const cols = [left + 24, left + 184, left + 344]; // 대출일 · 대출자 · 비고 글자 자리
  const headerY = top + 64;
  const rowGap = 46;
  const grid = scene.add.graphics();
  grid.lineStyle(OUTLINE, COLORS.navy);
  grid.lineBetween(left + 12, top + 52, -left - 12, top + 52); // 제목 아래 굵은 줄
  grid.lineStyle(2, COLORS.gray);
  for (let i = 0; i <= clue.rows.length; i += 1) {
    const y = headerY + 36 + i * rowGap;
    grid.lineBetween(left + 12, y, -left - 12, y);
  }
  [cols[1], cols[2]].forEach((x) => grid.lineBetween(x - 12, top + 52, x - 12, h / 2 - 8));
  const header = { ...TEXT.normal, color: CSS_COLORS.red };
  return [
    sheet(scene, 0, 0, w, h, COLORS.stone),
    grid,
    scene.add.text(cols[0], top + 14, '도서 대출 카드', TEXT.normal),
    scene.add.text(-left - 24, top + 14, clue.book, TEXT.normal).setOrigin(1, 0),
    ...['대출일', '대출자', '비고'].map((label, i) => scene.add.text(cols[i], headerY, label, header)),
    ...clue.rows.flatMap((row, r) => row.map((cell, i) => scene.add.text(
      cols[i], headerY + 46 + r * rowGap, cell, i === 2 ? { ...TEXT.memo, fontSize: '18px' } : TEXT.normal,
    ))),
  ];
}

// 실험 보고서: 하얀 종이 왼쪽 위에 스테이플러 침, 제목과 날짜 아래 굵은 줄, 왼쪽에 항목 · 내용 표(항목 칸은 보도블록색),
// 오른쪽에 테두리 친 비둘기 그림과 그 아래 그림 설명
function drawReport(scene, clue) {
  const w = 720;
  const h = 330;
  const left = -w / 2 + 30;
  const top = -h / 2;
  const labelW = 120;
  const valueW = 350;
  const rowH = 50;
  const tableTop = top + 78;
  const fig = { x: w / 2 - 110, y: 10, size: 150 };
  const g = scene.add.graphics();
  g.fillStyle(COLORS.navy); // 스테이플러 침
  g.fillRect(-w / 2 + 14, top + 14, 22, 4);
  g.lineStyle(OUTLINE, COLORS.navy); // 제목 아래 굵은 줄
  g.lineBetween(left, top + 58, w / 2 - 30, top + 58);
  g.fillStyle(COLORS.stone); // 항목 칸
  g.fillRect(left, tableTop, labelW, rowH * clue.rows.length);
  g.lineStyle(2, COLORS.gray);
  g.strokeRect(left, tableTop, labelW + valueW, rowH * clue.rows.length);
  g.lineBetween(left + labelW, tableTop, left + labelW, tableTop + rowH * clue.rows.length);
  clue.rows.forEach((_, i) => { if (i) g.lineBetween(left, tableTop + rowH * i, left + labelW + valueW, tableTop + rowH * i); });
  g.strokeRect(fig.x - fig.size / 2, fig.y - fig.size / 2, fig.size, fig.size); // 그림 테두리
  return [
    sheet(scene, 0, 0, w, h, COLORS.paper),
    g,
    scene.add.text(left, top + 18, clue.heading, TEXT.normal),
    scene.add.text(w / 2 - 30, top + 24, clue.date, TEXT.small).setOrigin(1, 0),
    ...clue.rows.flatMap(([label, value], i) => [
      scene.add.text(left + labelW / 2, tableTop + rowH * i + rowH / 2, label, { ...TEXT.normal, color: CSS_COLORS.red }).setOrigin(0.5),
      scene.add.text(left + labelW + 14, tableTop + rowH * i + rowH / 2, value, { ...TEXT.memo, fontSize: '20px' }).setOrigin(0, 0.5),
    ]),
    pigeon(scene, fig.x, fig.y, 1.8),
    scene.add.text(fig.x, fig.y + fig.size / 2 + 8, clue.figure, TEXT.small).setOrigin(0.5, 0),
  ];
}

// 내선 번호 메모지: 위에 스프링이 달린 하얀 메모지, 옅은 파란 줄, 부서와 번호를 손글씨로 삐뚤빼뚤하게 적는다.
// 번호의 ? 자리는 글자 없이 커피 얼룩 그림이 덮는다.
function drawPhoneMemo(scene, clue) {
  const w = 540;
  const h = 320;
  const left = -w / 2 + 40;
  const firstRow = -H / 2 + 100;
  const rowGap = 56;
  const numberX = 40;
  const charGap = 28;
  const hand = { ...TEXT.memo, fontSize: '30px' };
  const wobble = (i) => Math.sin(i * 12.9898) * 0.5; // 자리마다 늘 같은 -0.5~0.5 (손글씨 삐뚤빼뚤)
  const g = scene.add.graphics();
  g.lineStyle(2, COLORS.blue, 0.35); // 옅은 줄
  clue.rows.forEach((_, i) => g.lineBetween(-w / 2 + 16, firstRow + i * rowGap + 22, w / 2 - 16, firstRow + i * rowGap + 22));
  g.fillStyle(COLORS.navy); // 스프링
  for (let x = -w / 2 + 30; x < w / 2 - 20; x += 34) g.fillRect(x, -h / 2 - 12, 6, 22);
  const page = [sheet(scene, 0, 0, w, h, COLORS.paper), g,
    scene.add.text(left, -h / 2 + 22, clue.heading, TEXT.memo).setRotation(-0.02)];
  const stains = scene.add.graphics();
  clue.rows.forEach(([name, number], r) => {
    const y = firstRow + r * rowGap;
    page.push(scene.add.text(left + wobble(r) * 8, y, name, hand).setOrigin(0, 0.5).setRotation(wobble(r + 7) * 0.08));
    const hidden = [];
    [...number].forEach((ch, i) => {
      const x = numberX + i * charGap;
      if (ch === '?') { hidden.push(x); return; }
      const k = r * 10 + i;
      page.push(scene.add.text(x, y + wobble(k) * 6, ch, hand).setOrigin(0.5).setRotation(wobble(k + 3) * 0.3));
    });
    if (!hidden.length) return;
    // 커피 얼룩: 옅은 갈색 얼룩, 진한 나무색 테두리, 튄 방울 둘
    const cx = (hidden[0] + hidden[hidden.length - 1]) / 2;
    dotEllipse(stains, cx, y, charGap * hidden.length + 34, 48, COLORS.coffee);
    dotRing(stains, cx + 3, y - 2, charGap * hidden.length + 44, 56, 4, COLORS.gray, 0.8);
    dotEllipse(stains, cx + charGap * hidden.length / 2 + 30, y + 18, 10, 10, COLORS.coffee);
    dotEllipse(stains, cx - charGap * hidden.length / 2 - 26, y - 20, 8, 8, COLORS.coffee);
  });
  page.push(stains);
  return page;
}

// 컴퓨터 화면: 짙은 갈색 모니터 테두리와 받침, 안에 청록 제목줄 창과 제목 · 청구기호 검색 결과 표 (postit이 있으면 테두리 모서리에 노란 포스트잇)
function drawScreen(scene, clue) {
  const bezel = { w: W - 120, h: 290, y: -20 };
  const inner = { w: bezel.w - 32, h: bezel.h - 32 };
  const left = -inner.w / 2;
  const top = bezel.y - inner.h / 2;
  const cols = [left + 24, left + 330]; // 제목 · 청구기호
  const titleBar = 34;
  const tableTop = top + titleBar + 40;
  const rowH = 36;
  const g = scene.add.graphics();
  g.fillStyle(COLORS.navy); // 받침
  g.fillRect(-40, bezel.y + bezel.h / 2, 80, 18);
  g.fillRect(-110, bezel.y + bezel.h / 2 + 18, 220, 10);
  g.fillStyle(COLORS.teal); // 창 제목줄과 창 단추 셋
  g.fillRect(left, top, inner.w, titleBar);
  g.fillStyle(COLORS.cream);
  [0, 1, 2].forEach((i) => g.fillRect(-left - 30 - i * 24, top + 9, 16, 16));
  g.fillStyle(COLORS.stone); // 표 머리줄
  g.fillRect(left + 12, tableTop, inner.w - 24, rowH);
  clue.rows.forEach((_, i) => { // 줄마다 번갈아 옅은 칸
    if (i % 2 === 1) g.fillRect(left + 12, tableTop + rowH * (i + 1), inner.w - 24, rowH);
  });
  g.lineStyle(2, COLORS.gray);
  g.strokeRect(left + 12, tableTop, inner.w - 24, rowH * (clue.rows.length + 1));
  g.lineBetween(cols[1] - 12, tableTop, cols[1] - 12, tableTop + rowH * (clue.rows.length + 1));
  const cell = (x, y, text, style = TEXT.normal) => scene.add.text(x, y + rowH / 2, text, style).setOrigin(0, 0.5);
  const page = [
    sheet(scene, 0, bezel.y, bezel.w, bezel.h, COLORS.navy),
    sheet(scene, 0, bezel.y, inner.w, inner.h, COLORS.cream),
    g,
    scene.add.text(left + 12, top + titleBar / 2, clue.heading, { ...TEXT.normal, color: CSS_COLORS.cream }).setOrigin(0, 0.5),
    scene.add.text(-left - 12, top + titleBar + 8, `검색 결과 ${clue.rows.length}건`, TEXT.small).setOrigin(1, 0),
    cell(cols[0], tableTop, '제목', { ...TEXT.normal, color: CSS_COLORS.red }),
    cell(cols[1], tableTop, '청구기호', { ...TEXT.normal, color: CSS_COLORS.red }),
    ...clue.rows.flatMap(([title, number], i) => [
      cell(cols[0], tableTop + rowH * (i + 1), title),
      cell(cols[1], tableTop + rowH * (i + 1), number),
    ]),
  ];
  if (clue.postit) page.push(...postit(scene, clue.postit, { x: W / 2 - 150, y: H / 2 - 46, w: 300, h: 100, tilt: 0.06 }));
  return page;
}

// 칠판: 진남색 판에 크림색 글씨. arrowTo가 있으면 오른쪽 아래에 소파 그림과 그쪽을 가리키는 화살표
function drawChalk(scene, clue) {
  const chalk = { ...TEXT.chalk, lineSpacing: 10, wordWrap: { width: W - 120 } };
  const board = [
    sheet(scene, 0, 0, W, H, COLORS.navy),
    scene.add.text(-W / 2 + 40, -H / 2 + 30, clue.lines.join('\n'), chalk),
  ];
  if (clue.postit) {
    // 포스트잇: 오른쪽 아래에 살짝 기울여 붙인 노란 메모지, 위쪽에 더 진한 노란 띠(접착 부분)
    const note = { x: W / 2 - 130, y: H / 2 - 85, size: 200 };
    const tilt = 0.06;
    board.push(
      sheet(scene, note.x, note.y, note.size, note.size - 40, COLORS.yellow).setRotation(tilt),
      scene.add.text(note.x, note.y + 4, clue.postit, {
        ...TEXT.memo,
        align: 'center',
        lineSpacing: 6,
        wordWrap: { width: note.size - 24 },
      }).setOrigin(0.5).setRotation(tilt),
    );
  }
  if (!clue.arrowTo) return board;
  const doodle = scene.add.graphics();
  doodle.lineStyle(OUTLINE, COLORS.cream);
  const sofa = { x: W / 2 - 120, y: H / 2 - 60 };
  doodle.strokeRoundedRect(sofa.x - 50, sofa.y - 18, 100, 36, 8);
  doodle.lineBetween(sofa.x - 200, sofa.y - 60, sofa.x - 64, sofa.y - 4);
  doodle.lineBetween(sofa.x - 64, sofa.y - 4, sofa.x - 84, sofa.y - 2);
  doodle.lineBetween(sofa.x - 64, sofa.y - 4, sofa.x - 72, sofa.y - 22);
  return [
    ...board,
    doodle,
    scene.add.text(sofa.x, sofa.y + 26, clue.arrowTo, { ...TEXT.chalk, fontSize: '16px' }).setOrigin(0.5, 0),
  ];
}

// 시곗바늘만 있는 시계 (숫자 없음)
function clock(scene, x, y, hour, minute) {
  const r = 52;
  const g = scene.add.graphics();
  g.fillStyle(COLORS.cream);
  g.fillCircle(x, y, r);
  g.lineStyle(OUTLINE, COLORS.navy);
  g.strokeCircle(x, y, r);
  for (let i = 0; i < 12; i += 1) {
    const a = (i / 12) * Math.PI * 2;
    const inner = i % 3 === 0 ? r - 12 : r - 7;
    g.lineBetween(x + Math.cos(a) * inner, y + Math.sin(a) * inner, x + Math.cos(a) * (r - 2), y + Math.sin(a) * (r - 2));
  }
  const hand = (turn, length, width) => {
    const a = turn * Math.PI * 2 - Math.PI / 2; // 12시 방향이 0
    g.lineStyle(width, COLORS.navy);
    g.lineBetween(x, y, x + Math.cos(a) * length, y + Math.sin(a) * length);
  };
  hand(((hour % 12) + minute / 60) / 12, r - 24, 6);
  hand(minute / 60, r - 10, 3);
  g.fillStyle(COLORS.navy);
  g.fillCircle(x, y, 5);
  return g;
}

// 코르크 게시판: 왼쪽에 시간표 종이, 오른쪽에 시계 그림 두 개가 있는 포스터
function drawPoster(scene, clue) {
  const sheetX = -W / 2 + 140;
  const posterX = 120;
  const posterW = 500;
  const clockY = 10;
  return [
    sheet(scene, 0, 0, W, H, COLORS.gray),
    sheet(scene, sheetX, -20, 220, 220, COLORS.cream).setRotation(-0.04),
    scene.add.text(sheetX, -110, '연습 시간표', TEXT.normal).setOrigin(0.5, 0),
    scene.add.text(sheetX, -70, clue.sheetLines.join('\n'), { ...TEXT.normal, align: 'center', lineSpacing: 10 })
      .setOrigin(0.5, 0),
    sheet(scene, posterX, 0, posterW, H - 40, COLORS.yellow),
    scene.add.text(posterX, -H / 2 + 36, clue.heading, TEXT.normal).setOrigin(0.5, 0),
    ...clue.clocks.flatMap(([hour, minute], i) => {
      const x = posterX + (i === 0 ? -110 : 110);
      return [
        clock(scene, x, clockY, hour, minute),
        scene.add.text(x, clockY + 62, clue.clockLabels[i], TEXT.normal).setOrigin(0.5, 0),
      ];
    }),
    scene.add.text(posterX, H / 2 - 36, clue.footer, TEXT.small).setOrigin(0.5, 1),
    // 압정
    ...[[sheetX, -125], [posterX - posterW / 2 + 20, -H / 2 + 34], [posterX + posterW / 2 - 20, -H / 2 + 34]]
      .map(([x, y]) => scene.add.circle(x, y, 7, COLORS.red).setStrokeStyle(2, COLORS.navy)),
  ];
}

// 액자: 두꺼운 회색 테 안에 사진(학생과 비둘기), 오른쪽에 뒷면 글씨
function drawPhoto(scene, clue) {
  const frameX = -W / 2 + 190;
  const person = scene.add.graphics();
  person.fillStyle(COLORS.gray);
  person.fillEllipse(frameX - 40, 60, 140, 70); // 어깨
  person.lineStyle(OUTLINE, COLORS.navy);
  person.strokeEllipse(frameX - 40, 60, 140, 70);
  person.fillStyle(COLORS.navy);
  person.fillCircle(frameX - 40, 0, 40); // 머리
  person.lineStyle(OUTLINE, COLORS.cream);
  person.strokeCircle(frameX - 56, 6, 10); // 안경
  person.strokeCircle(frameX - 24, 6, 10);
  return [
    sheet(scene, frameX, 10, 300, 270, COLORS.gray),
    sheet(scene, frameX, 10, 250, 220, COLORS.cream),
    person,
    pigeon(scene, frameX + 70, 70, 1.6),
    scene.add.text(frameX + 190, -110, clue.back, {
      ...TEXT.normal,
      wordWrap: { width: W / 2 - 50 },
      lineSpacing: 8,
    }),
  ];
}

// 비커 줄: 유리 비커마다 약품과 아래 온도 라벨. glow이면(UV 램프 아래) 진남색 바탕에 약품이 노랗게 빛난다.
function drawBeakers(scene, clue) {
  const { glow } = clue;
  const gap = W / clue.labels.length;
  const items = [sheet(scene, 0, 0, W, H, glow ? COLORS.navy : COLORS.cream)];
  clue.labels.forEach((label, i) => {
    const x = -W / 2 + gap * (i + 0.5);
    items.push(
      sheet(scene, x, -20, 110, 170, COLORS.cream),
      sheet(scene, x, 15, 110, 100, glow ? COLORS.yellow : COLORS.gray),
      sheet(scene, x, 110, 90, 36, COLORS.cream),
      scene.add.text(x, 110, label, TEXT.normal).setOrigin(0.5),
    );
  });
  return items;
}

// 오선 악보: 크림 종이에 제목, 진남색 오선 다섯 줄과 음표. noteLabels가 있으면 음표 아래에 계이름을 적는다.
// 음 높이 notes[i]: 도=0(아래 덧줄) · 레=1(첫째 줄 아래) · 미=2(첫째 줄) … 한 칸 · 한 줄씩 올라간다.
function drawScore(scene, clue) {
  const gap = 24; // 오선 줄 사이
  const bottom = 50; // 첫째 줄(미) y
  const left = -W / 2 + 60;
  const right = W / 2 - 60;
  const g = scene.add.graphics();
  g.lineStyle(2, COLORS.navy);
  for (let i = 0; i < 5; i += 1) g.lineBetween(left, bottom - i * gap, right, bottom - i * gap);
  g.lineStyle(OUTLINE, COLORS.navy);
  g.lineBetween(left, bottom, left, bottom - 4 * gap);
  g.lineBetween(right, bottom, right, bottom - 4 * gap);

  const step = (right - left - 100) / Math.max(1, clue.notes.length - 1);
  const labels = [];
  clue.notes.forEach((pitch, i) => {
    const x = left + 60 + i * step;
    const y = bottom - (pitch - 2) * (gap / 2);
    g.lineStyle(2, COLORS.navy);
    if (pitch === 0) g.lineBetween(x - 22, y, x + 22, y); // 도의 덧줄
    g.fillStyle(COLORS.navy);
    g.fillEllipse(x, y, 28, 20);
    g.lineBetween(x + 13, y, x + 13, y - 62);
    if (clue.noteLabels) labels.push(scene.add.text(x, bottom + 56, clue.noteLabels[i], TEXT.normal).setOrigin(0.5));
  });

  return [
    sheet(scene, 0, 0, W, H, COLORS.cream),
    scene.add.text(0, -H / 2 + 34, clue.heading, TEXT.normal).setOrigin(0.5),
    g,
    ...labels,
    ...(clue.footer ? [scene.add.text(0, H / 2 - 26, clue.footer, TEXT.small).setOrigin(0.5)] : []),
  ];
}

// 파쇄기 종이 조각: 회색 바탕에 가는 크림색 띠가 조금씩 비뚤게 놓이고, 띠마다 글 한 토막
function drawStrips(scene, clue) {
  const gap = (H - 80) / clue.strips.length;
  const items = [sheet(scene, 0, 0, W, H, COLORS.gray)];
  clue.strips.forEach((text, i) => {
    const y = -H / 2 + 40 + gap * (i + 0.5);
    const tilt = (i % 2 === 0 ? -1 : 1) * 0.03;
    items.push(
      sheet(scene, (i - 1) * 30, y, W - 200, 56, COLORS.cream).setRotation(tilt),
      scene.add.text((i - 1) * 30, y, text, TEXT.normal).setOrigin(0.5).setRotation(tilt),
    );
  });
  return items;
}

// 탁상달력: 크림 종이 위 제목, 날짜 칸마다 날짜와 스티커 그림 (글씨 설명은 없다)
function drawCalendar(scene, clue) {
  const gap = W / clue.days.length;
  const items = [
    sheet(scene, 0, 0, W, H, COLORS.cream),
    scene.add.text(0, -H / 2 + 30, clue.heading, TEXT.normal).setOrigin(0.5),
  ];
  clue.days.forEach(({ date, sticker }, i) => {
    const x = -W / 2 + gap * (i + 0.5);
    items.push(
      sheet(scene, x, 20, gap - 40, 240, COLORS.cream),
      sheet(scene, x, -80, gap - 40, 40, COLORS.red),
      scene.add.text(x, -80, date, { ...TEXT.normal, color: CSS_COLORS.cream }).setOrigin(0.5),
      ...calendarSticker(scene, x, 40, sticker),
    );
  });
  return items;
}

function calendarSticker(scene, x, y, sticker) {
  if (sticker === 'pigeon') return [scene.add.circle(x, y, 54, COLORS.yellow).setStrokeStyle(OUTLINE, COLORS.navy), pigeon(scene, x, y, 2)];
  const g = scene.add.graphics();
  g.lineStyle(OUTLINE, COLORS.navy);
  if (sticker === 'crown') {
    const points = [[-40, 25], [-40, -20], [-20, 5], [0, -30], [20, 5], [40, -20], [40, 25]].map(([px, py]) => ({ x: x + px, y: y + py }));
    g.fillStyle(COLORS.yellow);
    g.fillPoints(points, true);
    g.strokePoints(points, true);
  } else {
    g.fillStyle(COLORS.gray);
    g.fillRect(x - 32, y - 40, 64, 80);
    g.strokeRect(x - 32, y - 40, 64, 80);
    g.lineStyle(2, COLORS.cream);
    [-20, -6, 8, 22].forEach((dy) => g.lineBetween(x - 22, y + dy, x + 22, y + dy));
  }
  return [g];
}

// 배치도: 크림 종이 위 방 테두리와 가구(회색 칸 · 이름표), 그 위로 발가락이 가는 쪽을 가리키는 비둘기 발자국 길 (화살표 없음)
function drawTrail(scene, clue) {
  const { area, rects, path } = clue.map;
  const scale = Math.min((W - 80) / area.width, (H - 90) / area.height);
  const centerY = 24;
  const to = (x, y) => ({ x: (x - area.x) * scale, y: (y - area.y) * scale + centerY });
  const g = scene.add.graphics();
  g.lineStyle(OUTLINE, COLORS.navy);
  g.strokeRect(-area.width * scale / 2, centerY - area.height * scale / 2, area.width * scale, area.height * scale);
  const labels = [];
  rects.forEach((r) => {
    const p = to(r.x, r.y);
    const [w, h] = [r.width * scale, r.height * scale];
    g.fillStyle(r.fill ?? COLORS.gray);
    g.fillRect(p.x - w / 2, p.y - h / 2, w, h);
    g.lineStyle(2, COLORS.navy);
    g.strokeRect(p.x - w / 2, p.y - h / 2, w, h);
    if (r.label) labels.push(scene.add.text(p.x, p.y, r.label, TEXT.small).setOrigin(0.5));
  });

  // 발자국은 길을 따라 일정한 간격으로, 왼발 · 오른발이 번갈아 조금씩 비껴 찍힌다.
  const STEP = 26;
  let foot = 1;
  for (let i = 1; i < path.length; i += 1) {
    const [a, b] = [to(path[i - 1].x, path[i - 1].y), to(path[i].x, path[i].y)];
    const angle = Math.atan2(b.y - a.y, b.x - a.x);
    const length = Phaser.Math.Distance.Between(a.x, a.y, b.x, b.y);
    for (let t = STEP / 2; t < length; t += STEP) {
      foot = -foot;
      const side = foot * 5;
      footprint(g, a.x + Math.cos(angle) * t - Math.sin(angle) * side, a.y + Math.sin(angle) * t + Math.cos(angle) * side, angle);
    }
  }
  return [
    sheet(scene, 0, 0, W, H, COLORS.cream),
    scene.add.text(0, -H / 2 + 28, clue.heading, TEXT.normal).setOrigin(0.5),
    g,
    ...labels,
  ];
}

// 비둘기 발자국: 둥근 발바닥에서 앞으로 넓게 뻗은 발가락 셋, 뒤로 짧은 발가락 하나 (화살촉처럼 보이지 않게 발가락을 벌린다)
function footprint(g, x, y, angle) {
  g.lineStyle(2, COLORS.navy);
  [-0.75, 0, 0.75].forEach((d) => g.lineBetween(x, y, x + Math.cos(angle + d) * 10, y + Math.sin(angle + d) * 10));
  g.lineBetween(x, y, x - Math.cos(angle) * 5, y - Math.sin(angle) * 5);
  g.fillStyle(COLORS.navy);
  g.fillCircle(x, y, 2.5);
}

// 그림 쪽지: 크림 종이 위 노란 테이프, 줄마다 그림 칸을 화살표로 잇는다. 글은 칸 아래 작은 번호 · 숫자뿐이다.
const PICTURE_ICON = 96;
const PICTURE_ARROW = 56;
const PICTURE_BOX = 38;

function pictureCellWidth(cell) {
  if (cell === 'arrow') return PICTURE_ARROW;
  if (cell.boxes) return cell.boxes.length * PICTURE_BOX + 8;
  if (cell.text) return cell.text.length * 22 + 16;
  return cell.icon === 'pigeon' ? PICTURE_ICON + 24 : PICTURE_ICON; // 비둘기 스티커는 둥근 판이 더 크다
}

function drawPicture(scene, clue) {
  const items = [
    sheet(scene, 0, 0, W, H, COLORS.cream),
    sheet(scene, -W / 2 + 60, -H / 2, 90, 26, COLORS.yellow).setRotation(-0.3),
    sheet(scene, W / 2 - 60, -H / 2, 90, 26, COLORS.yellow).setRotation(0.3),
  ];
  const rowGap = (H - 60) / clue.rows.length;
  clue.rows.forEach((row, r) => {
    const y = -H / 2 + 30 + rowGap * (r + 0.5) - 10;
    const total = row.reduce((sum, cell) => sum + pictureCellWidth(cell), 0);
    let x = -total / 2;
    row.forEach((cell) => {
      const w = pictureCellWidth(cell);
      items.push(...pictureCell(scene, x + w / 2, y, cell));
      x += w;
    });
  });
  if (clue.caption) items.push(scene.add.text(W / 2 - 30, H / 2 - 20, clue.caption, TEXT.small).setOrigin(1, 1));
  return items;
}

function pictureCell(scene, x, y, cell) {
  if (cell === 'arrow') {
    const g = scene.add.graphics();
    g.lineStyle(5, COLORS.navy);
    g.lineBetween(x - 18, y, x + 14, y);
    g.fillStyle(COLORS.navy);
    g.fillTriangle(x + 20, y, x + 8, y - 10, x + 8, y + 10);
    return [g];
  }
  if (cell.boxes) {
    const left = x - (cell.boxes.length * PICTURE_BOX) / 2;
    return [...cell.boxes].flatMap((ch, i) => {
      const bx = left + PICTURE_BOX * (i + 0.5);
      const blank = ch === '_';
      return [
        sheet(scene, bx, y, PICTURE_BOX - 6, 48, blank ? COLORS.yellow : COLORS.cream),
        ...(blank ? [] : [scene.add.text(bx, y, ch, TEXT.normal).setOrigin(0.5)]),
      ];
    });
  }
  if (cell.text) return [scene.add.text(x, y, cell.text, TEXT.large).setOrigin(0.5)];
  const items = pictureIcon(scene, x, y, cell.icon);
  if (cell.label) items.push(scene.add.text(x, y + 62, cell.label, TEXT.normal).setOrigin(0.5));
  return items;
}

function pictureIcon(scene, x, y, icon) {
  if (icon === 'crown' || icon === 'pigeon') return calendarSticker(scene, x, y, icon);
  const g = scene.add.graphics();
  g.lineStyle(OUTLINE, COLORS.navy);
  switch (icon) {
    case 'snow': // 눈송이: 파란 선 세 개가 엇갈린다
      g.lineStyle(6, COLORS.blue);
      [0, 60, 120].forEach((deg) => {
        const a = Phaser.Math.DegToRad(deg);
        g.lineBetween(x - Math.cos(a) * 36, y - Math.sin(a) * 36, x + Math.cos(a) * 36, y + Math.sin(a) * 36);
      });
      break;
    case 'fire': { // 불꽃: 빨간 불 속에 노란 불
      const flame = (s) => [[0, -44], [22, -6], [26, 18], [0, 38], [-26, 18], [-22, -6]]
        .map(([px, py]) => ({ x: x + px * s, y: y + py * s }));
      g.fillStyle(COLORS.red);
      g.fillPoints(flame(1), true);
      g.strokePoints(flame(1), true);
      g.fillStyle(COLORS.yellow);
      g.fillPoints(flame(0.5).map((pt) => ({ x: pt.x, y: pt.y + 12 })), true);
      break;
    }
    case 'beaker': // 비커: 크림 유리에 회색 약품
      g.fillStyle(COLORS.cream);
      g.fillRect(x - 24, y - 36, 48, 72);
      g.fillStyle(COLORS.gray);
      g.fillRect(x - 24, y, 48, 36);
      g.strokeRect(x - 24, y - 36, 48, 72);
      break;
    case 'phone': { // 다이얼 전화기: 빨간 사다리꼴 몸통, 크림 다이얼과 구멍 여덟 개, 위에 양 끝이 볼록한 수화기
      const body = [[-26, -10], [26, -10], [40, 36], [-40, 36]].map(([px, py]) => ({ x: x + px, y: y + py }));
      g.fillStyle(COLORS.red);
      g.fillPoints(body, true);
      g.strokePoints(body, true);
      g.fillStyle(COLORS.cream);
      g.fillCircle(x, y + 14, 15);
      g.strokeCircle(x, y + 14, 15);
      g.fillStyle(COLORS.navy);
      for (let i = 0; i < 8; i += 1) {
        const a = Phaser.Math.DegToRad(i * 36 - 160);
        g.fillCircle(x + Math.cos(a) * 10, y + 14 + Math.sin(a) * 10, 2.5);
      }
      g.fillRoundedRect(x - 30, y - 30, 60, 10, 4); // 수화기 손잡이
      g.fillRoundedRect(x - 44, y - 34, 20, 22, 6); // 귀 대는 쪽
      g.fillRoundedRect(x + 24, y - 34, 20, 22, 6); // 입 대는 쪽
      break;
    }
    case 'elevator': // 엘리베이터: 회색 문 두 짝, 위에 노란 위 · 아래 표시
      g.fillStyle(COLORS.gray);
      g.fillRect(x - 32, y - 26, 64, 66);
      g.strokeRect(x - 32, y - 26, 64, 66);
      g.lineBetween(x, y - 26, x, y + 40);
      g.fillStyle(COLORS.yellow);
      g.fillTriangle(x - 14, y - 34, x - 4, y - 34, x - 9, y - 44);
      g.fillTriangle(x + 4, y - 44, x + 14, y - 44, x + 9, y - 34);
      break;
    case 'doorlock': // 도어락: 회색 판에 버튼 3×3, 노란 불빛
      g.fillStyle(COLORS.gray);
      g.fillRoundedRect(x - 28, y - 40, 56, 80, 8);
      g.strokeRoundedRect(x - 28, y - 40, 56, 80, 8);
      g.fillStyle(COLORS.cream);
      for (let r = 0; r < 3; r += 1) for (let c = 0; c < 3; c += 1) g.fillCircle(x - 14 + c * 14, y - 16 + r * 16, 5);
      g.fillStyle(COLORS.yellow);
      g.fillCircle(x, y + 30, 5);
      break;
    case 'graduate': // 졸업 모자를 쓴 사람
      g.fillStyle(COLORS.gray);
      g.fillRoundedRect(x - 26, y + 2, 52, 40, 12);
      g.strokeRoundedRect(x - 26, y + 2, 52, 40, 12);
      g.fillStyle(COLORS.cream);
      g.fillCircle(x, y - 14, 18);
      g.strokeCircle(x, y - 14, 18);
      g.fillStyle(COLORS.navy);
      g.fillPoints([{ x: x - 30, y: y - 32 }, { x, y: y - 44 }, { x: x + 30, y: y - 32 }, { x, y: y - 22 }], true);
      g.lineStyle(2, COLORS.yellow);
      g.lineBetween(x + 22, y - 32, x + 24, y - 14);
      break;
    default:
      break;
  }
  return [g];
}
