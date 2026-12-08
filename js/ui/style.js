// design.md의 색 · 글꼴 · 글자 크기. 모든 화면과 그래픽은 여기 값만 쓴다.
export const COLORS = {
  cream: 0xf4ebd9, // 바닥 · 배경, 팝업 바탕
  navy: 0x2b2d42, // 글자, 외곽선, 그림자, NPC 몸
  gray: 0x8e9aaf, // 구구, 가구 · 벽 같은 배경 사물
  yellow: 0xffb547, // 강조: 단서, 아이템, 버튼, 열린 문, 평소 시야
  red: 0xe5533d, // 위험: 구구를 본 시야, 발각 · 실패, 서류 뭉치 외곽
};

export const CSS_COLORS = {
  cream: '#F4EBD9',
  navy: '#2B2D42',
  yellow: '#FFB547',
  red: '#E5533D',
};

export const OUTLINE = 3; // 외곽선 두께

// Do Hyeon(도현체): 각지고 굵은 글씨라 작은 글씨도 또렷하게 읽힌다. 굵기가 하나뿐이라 따로 굵게 하지 않는다.
export const FONT_FAMILY = 'Do Hyeon';
// 칠판 글씨(단서 창의 칠판)는 분필 느낌의 Poor Story, 포스트잇 메모는 손글씨 느낌의 Gaegu
export const CHALK_FONT_FAMILY = 'Poor Story';
export const MEMO_FONT_FAMILY = 'Gaegu';
export const FONT_FAMILIES = [FONT_FAMILY, CHALK_FONT_FAMILY, MEMO_FONT_FAMILY]; // 게임을 시작하기 전에 모두 불러온다
const FONT = `${FONT_FAMILY}, sans-serif`;
const FONT_STYLE = 'normal';
export const TEXT = {
  large: { fontFamily: FONT, fontStyle: FONT_STYLE, fontSize: '40px', color: CSS_COLORS.navy },
  normal: { fontFamily: FONT, fontStyle: FONT_STYLE, fontSize: '22px', color: CSS_COLORS.navy },
  small: { fontFamily: FONT, fontStyle: FONT_STYLE, fontSize: '16px', color: CSS_COLORS.navy },
  chalk: { fontFamily: `'${CHALK_FONT_FAMILY}', sans-serif`, fontStyle: FONT_STYLE, fontSize: '22px', color: CSS_COLORS.cream },
  memo: { fontFamily: `'${MEMO_FONT_FAMILY}', sans-serif`, fontStyle: FONT_STYLE, fontSize: '22px', color: CSS_COLORS.navy },
};
