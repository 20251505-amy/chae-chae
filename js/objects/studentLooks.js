import { COLORS } from '../ui/style.js';
import PixelArt from './pixelArt.js';

// 학생 NPC 겉모습 5가지. 위에서 내려다본 가방 멘 학생을 오른쪽(0도)을 보는 모습으로 도트로 그린다 (pixelArt.js).
// design.md의 색 안에서 머리 모양 · 머리 색 · 옷 색 · 가방 색을 다르게 조합한다.
const N = COLORS.navy;

const LOOKS = [
  { style: 'short', hair: COLORS.navy, top: COLORS.teal, bag: COLORS.yellow }, // 짧은 머리
  { style: 'long', hair: COLORS.navy, top: COLORS.coral, bag: COLORS.plum }, // 긴 생머리
  { style: 'cap', hair: COLORS.yellow, top: COLORS.leaf, bag: COLORS.coral }, // 노란 모자
  { style: 'ponytail', hair: COLORS.gray, top: COLORS.yellow, bag: COLORS.teal }, // 묶은 머리
  { style: 'buns', hair: COLORS.navy, top: COLORS.plum, bag: COLORS.cream }, // 양쪽 똥머리
];

function drawStudent(g, { style, hair, top, bag }) {
  const art = new PixelArt();
  art.rect(-16, -9, 9, 18, bag, N); // 등에 멘 가방
  [-1, 1].forEach((side) => art.circle(8, side * 14, 3.5, COLORS.cream)); // 양손
  art.ellipse(0, 0, 18, 34, top); // 어깨와 상의
  if (style === 'long') art.ellipse(-6, 0, 12, 18, hair); // 등으로 내려오는 긴 머리

  // 머리: 얼굴(크림)을 그리고 뒤쪽을 머리카락으로 덮어 앞쪽만 얼굴이 보이게 한다
  art.circle(1, 0, 8, COLORS.cream, N);
  art.ellipse(-3, 0, 11, 14, hair);

  if (style === 'cap') {
    art.rect(6, -6, 6, 12, hair); // 모자 챙
  } else if (style === 'ponytail') {
    art.circle(-10, 0, 4, hair);
  } else if (style === 'buns') {
    [-1, 1].forEach((side) => art.circle(-3, side * 7, 3.5, hair));
  }

  if (style !== 'cap') art.rect(8, -1, 2, 2, N); // 코
  art.draw(g);
}

// STUDENT_LOOKS[i]는 graphics에 i번째 학생을 그리는 함수다.
export const STUDENT_LOOKS = LOOKS.map((look) => (g) => drawStudent(g, look));
