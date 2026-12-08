import { COLORS } from '../ui/style.js';
import PixelArt from './pixelArt.js';

// 학생이 아닌 NPC 겉모습. design.md의 '그 밖의 NPC'(짙은 갈색 원 + 앞쪽 크림색 눈)에 표시를 하나 더한다.
// 모두 도트로 그리고 (pixelArt.js), 오른쪽(0도)을 보는 모습으로 그린다.
const N = COLORS.navy;

// 따로 표시가 없는 NPC (청소 미화원 · 사서): 짙은 갈색 원 몸과 앞쪽 크림색 눈
export function drawPlain(g) {
  new PixelArt()
    .circle(0, 0, 14, N)
    .circle(8, 0, 3.5, COLORS.cream)
    .draw(g);
}

// 실험실 조교: 흰 가운(크림색 원 테) 위에 짙은 갈색 머리와 앞쪽 크림색 눈
export function drawAssistant(g) {
  new PixelArt()
    .circle(0, 0, 17, COLORS.cream)
    .line(4, -15, 4, 15, N) // 가운 앞섶
    .circle(-2, 0, 10, N)
    .circle(5, 0, 3.5, COLORS.cream)
    .draw(g);
}

// 조리원: 짙은 갈색 몸 위에 크림색 위생모, 앞쪽 크림색 눈
export function drawCook(g) {
  new PixelArt()
    .circle(0, 0, 14, N)
    .circle(-3, 0, 8, COLORS.cream)
    .line(-3, -6, -3, 6, N) // 모자 주름
    .circle(8, 0, 3.5, COLORS.cream)
    .draw(g);
}

// 교직원(가방 멘 직원): 나무색 정장 어깨, 짙은 갈색 머리, 등에 노란 가방, 앞으로 든 크림색 휴대폰
export function drawWorker(g) {
  new PixelArt()
    .rect(-18, -10, 11, 20, COLORS.yellow, N) // 가방 (구구가 올라타는 곳)
    .ellipse(0, 0, 18, 34, COLORS.gray, N)
    .circle(0, 0, 8, N)
    .rect(9, -4, 7, 10, COLORS.cream) // 휴대폰
    .draw(g);
}

// 로비 경비원: 짙은 갈색 몸 위에 짙은 갈색 경비 모자(크림색 테 · 노란 배지), 앞쪽 크림색 눈
export function drawGuard(g) {
  new PixelArt()
    .circle(0, 0, 14, N)
    .circle(-3, 0, 9, N, COLORS.cream)
    .circle(-3, 0, 3, COLORS.yellow)
    .circle(9, 0, 3.5, COLORS.cream)
    .draw(g);
}

// 고정형 CCTV: 나무색 몸통과 앞쪽 짙은 갈색 렌즈, 빨간 불빛
export function drawCamera(g) {
  new PixelArt()
    .rect(-12, -8, 22, 16, COLORS.gray)
    .circle(12, 0, 5, N)
    .rect(-9, -5, 4, 4, COLORS.red)
    .draw(g);
}

// 비서: 짙은 갈색 몸에 노란 머리핀, 앞으로 든 크림색 서류철, 앞쪽 크림색 눈
export function drawSecretary(g) {
  new PixelArt()
    .circle(0, 0, 14, N)
    .circle(-6, -8, 3.5, COLORS.yellow) // 머리핀
    .rect(12, -9, 7, 18, COLORS.cream) // 서류철
    .circle(8, 0, 3.5, COLORS.cream)
    .draw(g);
}
