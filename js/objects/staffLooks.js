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

// 교직원(가방 멘 직원): 회색 정장 어깨, 진남색 머리, 등에 노란 가방, 앞으로 든 크림색 휴대폰
export function drawWorker(g) {
  g.lineStyle(2, COLORS.navy);
  g.fillStyle(COLORS.yellow);
  g.fillRoundedRect(-18, -10, 11, 20, 3); // 가방 (구구가 올라타는 곳)
  g.strokeRoundedRect(-18, -10, 11, 20, 3);
  g.fillStyle(COLORS.gray);
  g.fillEllipse(0, 0, 18, 34);
  g.strokeEllipse(0, 0, 18, 34);
  g.fillStyle(COLORS.navy);
  g.fillCircle(0, 0, 8);
  g.fillStyle(COLORS.cream);
  g.fillRect(9, -4, 7, 10); // 휴대폰
  g.strokeRect(9, -4, 7, 10);
}

// 로비 경비원: 진남색 몸 위에 진남색 경비 모자(크림색 테 · 노란 배지), 앞쪽 크림색 눈
export function drawGuard(g) {
  g.lineStyle(2, COLORS.cream);
  g.fillStyle(COLORS.navy);
  g.fillCircle(0, 0, 14);
  g.strokeCircle(-3, 0, 9);
  g.fillStyle(COLORS.yellow);
  g.fillCircle(-3, 0, 3);
  g.fillStyle(COLORS.cream);
  g.fillCircle(9, 0, 3.5);
}

// 고정형 CCTV: 회색 몸통과 앞쪽 진남색 렌즈
export function drawCamera(g) {
  g.lineStyle(2, COLORS.navy);
  g.fillStyle(COLORS.gray);
  g.fillRoundedRect(-12, -8, 22, 16, 3);
  g.strokeRoundedRect(-12, -8, 22, 16, 3);
  g.fillStyle(COLORS.navy);
  g.fillCircle(12, 0, 5);
  g.fillStyle(COLORS.red);
  g.fillCircle(-7, -3, 2);
}

// 비서: 진남색 몸에 노란 머리핀, 앞으로 든 크림색 서류철, 앞쪽 크림색 눈
export function drawSecretary(g) {
  g.lineStyle(2, COLORS.navy);
  g.fillStyle(COLORS.navy);
  g.fillCircle(0, 0, 14);
  g.fillStyle(COLORS.yellow);
  g.fillCircle(-6, -8, 3.5); // 머리핀
  g.strokeCircle(-6, -8, 3.5);
  g.fillStyle(COLORS.cream);
  g.fillRect(12, -9, 7, 18); // 서류철
  g.strokeRect(12, -9, 7, 18);
  g.fillCircle(8, 0, 3.5);
}
