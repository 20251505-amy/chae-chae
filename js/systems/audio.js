// 효과음(sfx.js)과 배경음악(bgm.js)이 함께 쓰는 Web Audio 오디오.
// 모든 소리는 output()(전체 음량)을 거쳐 나가므로, 소리 끄기는 이 음량만 0으로 만든다.
// 브라우저는 키 · 클릭 같은 입력 전에는 소리를 막는다. 그 전에 만든 오디오는 멈춰 있다가 첫 입력 때 깨운다.

let context = null;
let master = null;
let muted = false;

export function audio() {
  if (!context) {
    context = new (window.AudioContext || window.webkitAudioContext)();
    master = context.createGain();
    master.connect(context.destination);
    const wake = () => {
      if (context.state === 'suspended') context.resume();
    };
    window.addEventListener('pointerdown', wake);
    window.addEventListener('keydown', wake);
  }
  if (context.state === 'suspended') context.resume();
  return context;
}

// 모든 소리가 지나가는 전체 음량 (소리 끄기 · 켜기가 바꾼다)
export function output() {
  audio();
  return master;
}

export function isMuted() {
  return muted;
}

export function setMuted(value) {
  muted = value;
  output().gain.value = muted ? 0 : 1;
}
