// design.md의 색 · 글꼴 · 글자 크기. 모든 화면과 그래픽은 여기 값만 쓴다.
// 시작 화면 일러스트(밤의 총장실)의 따뜻한 나무색 · 새우깡 주황에 맞춘 팔레트.
// 키 이름(navy · gray)은 코드 전체에서 쓰는 역할 이름이라 그대로 두고 값만 바꿨다.
export const COLORS = {
  cream: 0xf4e4c8, // 베이지 종이: 바닥 · 배경, 팝업 바탕
  navy: 0x3b2314, // 짙은 갈색: 글자, 외곽선, 그림자, NPC 몸
  gray: 0x9c6b3f, // 나무 갈색: 가구 · 벽 같은 배경 사물
  pigeon: 0x8e9aaf, // 비둘기 회색: 구구만
  yellow: 0xffb13b, // 새우깡 주황: 단서, 아이템, 버튼, 열린 문, 평소 시야
  red: 0xd9472f, // 커튼 빨강: 구구를 본 시야, 발각 · 실패, 서류 뭉치 외곽
  // 따뜻한 느낌의 꾸밈 색 (일러스트의 화분 · 창밖 · 책등에서 고른 색)
  grass: 0x9cc069, // 잔디
  leaf: 0x5e8c3a, // 짙은 잎 · 덤불
  stone: 0xe2c394, // 보도블록
  coral: 0xee8a73, // 산호 분홍
  teal: 0x4fa3a5, // 청록
  plum: 0x9a6a9e, // 자두 보라
  blue: 0x4a86c8, // 파랑: 눈송이
  paper: 0xfffaf0, // 하얀 메모지
  coffee: 0xc4935f, // 커피 얼룩
};

export const CSS_COLORS = {
  cream: '#F4E4C8',
  navy: '#3B2314',
  yellow: '#FFB13B',
  red: '#D9472F',
};

export const OUTLINE = 3; // 외곽선 두께

// DNF Bit Bit(던파 비트비트체): 시작 화면 제목처럼 굵은 도트 글씨. 큰 글씨 · 보통 글씨에 쓴다.
export const FONT_FAMILY = 'DNFBitBitv2';
// Galmuri11(갈무리) 굵게: 작은 글씨(16px)는 비트비트체가 뭉개져 더 얇은 도트 글씨를 쓴다.
export const SMALL_FONT_FAMILY = 'Galmuri11';
export const FONT_FAMILIES = [FONT_FAMILY, SMALL_FONT_FAMILY]; // 게임을 시작하기 전에 모두 불러온다
const FONT = `'${FONT_FAMILY}', sans-serif`;
const SMALL_FONT = `'${SMALL_FONT_FAMILY}', sans-serif`;
const FONT_STYLE = 'normal';
export const TEXT = {
  large: { fontFamily: FONT, fontStyle: FONT_STYLE, fontSize: '40px', color: CSS_COLORS.navy },
  // 성공 · 실패 문구: 시작 화면 제목 그림처럼 두꺼운 짙은 갈색 테두리와 그림자 (글자 색은 노랑 또는 빨강으로 바꿔 쓴다)
  headline: {
    fontFamily: FONT, fontStyle: FONT_STYLE, fontSize: '40px', color: CSS_COLORS.yellow,
    stroke: CSS_COLORS.navy, strokeThickness: 8,
    shadow: { offsetX: 4, offsetY: 4, color: CSS_COLORS.navy, fill: true, stroke: true },
  },
  normal: { fontFamily: FONT, fontStyle: FONT_STYLE, fontSize: '22px', color: CSS_COLORS.navy },
  small: { fontFamily: SMALL_FONT, fontStyle: 'bold', fontSize: '16px', color: CSS_COLORS.navy },
  // 칠판 글씨(단서 창의 칠판) · 칠판 포스트잇 메모: 얇은 도트 글씨 Galmuri11
  chalk: { fontFamily: SMALL_FONT, fontStyle: FONT_STYLE, fontSize: '22px', color: CSS_COLORS.cream },
  memo: { fontFamily: SMALL_FONT, fontStyle: 'bold', fontSize: '22px', color: CSS_COLORS.navy },
};
