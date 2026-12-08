// 효과음. 소리 파일 없이 브라우저의 Web Audio로 그때그때 만든다.
// 딸깍 소리: 버튼 누르기, 게임 시작, 대사 · 안내 넘기기 · 닫기, 단서 창 닫기, 수첩 · 조작법 열기, 다음 스테이지로 넘어가기.

let context = null;

// 처음 소리를 낼 때 오디오를 만든다 (브라우저는 키 · 클릭 같은 입력 뒤에만 소리를 허락한다).
function audio() {
  if (!context) context = new (window.AudioContext || window.webkitAudioContext)();
  if (context.state === 'suspended') context.resume();
  return context;
}

// 짧은 8비트 "삐릭": 네모파 660Hz에서 990Hz로 올라가며 0.09초 만에 잦아든다.
export function playClick() {
  const ctx = audio();
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'square';
  osc.frequency.setValueAtTime(660, now);
  osc.frequency.setValueAtTime(990, now + 0.04);
  gain.gain.setValueAtTime(0.12, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
  osc.connect(gain).connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.1);
}
