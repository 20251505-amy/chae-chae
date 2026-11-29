import { COLORS } from '../ui/style.js';

// 학생이 아닌 NPC 겉모습. design.md의 '그 밖의 NPC'(진남색 원 + 앞쪽 크림색 눈)에 표시를 하나 더한다.
// 오른쪽(0도)을 보는 모습으로 그린다.

// 실험실 조교: 흰 가운(크림색 원 테) 위에 진남색 머리와 앞쪽 크림색 눈
export function drawAssistant(g) {
  g.lineStyle(2, COLORS.navy);
  g.fillStyle(COLORS.cream);
  g.fillCircle(0, 0, 17);
  g.strokeCircle(0, 0, 17);
  g.lineBetween(4, -15, 4, 15); // 가운 앞섶
  g.fillStyle(COLORS.navy);
  g.fillCircle(-2, 0, 10);
  g.fillStyle(COLORS.cream);
  g.fillCircle(5, 0, 3.5);
}

// 조리원: 진남색 몸 위에 크림색 위생모, 앞쪽 크림색 눈
export function drawCook(g) {
  g.lineStyle(2, COLORS.navy);
  g.fillStyle(COLORS.navy);
  g.fillCircle(0, 0, 14);
  g.fillStyle(COLORS.cream);
  g.fillCircle(-3, 0, 8);
  g.strokeCircle(-3, 0, 8);
  g.lineBetween(-3, -6, -3, 6); // 모자 주름
  g.fillCircle(8, 0, 3.5);
}
