// 배경음악: 장난스러운 코믹 잠입 곡 (보컬 없음, 120bpm, 4/4박, 8마디를 끝없이 되풀이).
// 소리 파일 없이 Web Audio로 그때그때 연주한다. 시작 화면부터 엔딩까지 끊기지 않고 이어진다.
// 화음: Cm | Cm | Ab | G | Cm | Cm | Fm | G (다단조, 반음씩 미끄러지는 꾸밈음으로 장난스럽게)
// 같은 소리를 되풀이해 겹치지 않고, 느낌이 다른 악기를 한 겹씩 쌓는다:
//   멜로디 — 짧게 끊는 네모파를 한 옥타브 낮추고 날카로운 소리를 깎아 부드럽게 (메아리 없음)
//   튜바 베이스 — 1 · 3박에 낮고 동글동글한 "붐…붐" (움-파의 '움', 밑음과 5도)
//   마림바 — 2 · 4박에 "똥" 하는 나무 건반 소리 (움-파의 '파'). 밑음과 5도만 쳐서 멜로디의 반음 꾸밈음과 부딪히지 않는다
//   우드블록 — 엇박에 "똑 · 딱" 하는 낮은 나무 소리 (살금살금 코믹한 느낌)
//   북 — 쿵 · 착 · 칙, 마지막 마디에 착착착 채우기
import { audio, output } from './audio.js';

const BPM = 120;
const STEP = 60 / BPM / 4; // 16분음표 한 칸 (0.125초)
const STEPS_PER_BAR = 16;
const BARS = 8;
const LOOP_STEPS = STEPS_PER_BAR * BARS;
const VOLUME = 0.07; // 효과음(0.12)보다 작게
const LOOKAHEAD = 0.15; // 이만큼(초) 앞까지 미리 연주를 예약한다
const TICK_MS = 25;
const MELODY_SHIFT = -12; // 멜로디를 한 옥타브 낮춰 귀에 덜 날카롭게

// 멜로디: 마디마다 [칸(0~15), 음(MIDI 번호, 60 = 가운데 도), 길이(칸)]
const MELODY = [
  [[0, 72, 1], [2, 75, 1], [4, 79, 1], [6, 78, 1], [7, 79, 2], [10, 75, 1], [12, 72, 2]],
  [[0, 74, 1], [2, 75, 1], [4, 77, 1], [6, 76, 1], [7, 77, 2], [10, 74, 1], [12, 71, 2]],
  [[0, 72, 1], [2, 75, 1], [4, 80, 1], [6, 79, 1], [8, 77, 1], [10, 75, 1], [12, 72, 1], [14, 75, 1]],
  [[0, 74, 2], [4, 71, 1], [6, 72, 1], [7, 73, 1], [8, 74, 2], [12, 67, 2]],
  [[0, 72, 1], [2, 75, 1], [4, 79, 1], [6, 78, 1], [7, 79, 2], [10, 75, 1], [12, 72, 2]],
  [[0, 74, 1], [2, 75, 1], [4, 77, 1], [5, 78, 1], [6, 79, 2], [10, 77, 1], [12, 75, 1], [14, 74, 1]],
  [[0, 72, 1], [2, 77, 1], [4, 80, 1], [6, 79, 1], [7, 78, 1], [8, 77, 2], [10, 75, 1], [12, 74, 2]],
  [[0, 71, 1], [2, 74, 1], [4, 77, 1], [6, 80, 1], [8, 79, 2], [10, 77, 1], [11, 74, 1], [12, 71, 2]],
];

// 마디마다 튜바 베이스 밑음
const ROOTS = [36, 36, 32, 31, 36, 36, 29, 31]; // C · C · Ab · G · C · C · F · G

// 튜바 베이스: 1박에 밑음, 3박에 5도
function bassNotes(bar) {
  const root = ROOTS[bar];
  return [[0, root], [8, root + 7]];
}

// 튜바 한 음: 세모파를 낮은 소리만 남게 걸러 동글동글하게, 살짝 아래에서 제 음으로 "부웅" 올라붙고 천천히 잦아든다
function tuba(ctx, time, midi) {
  const osc = ctx.createOscillator();
  const filter = ctx.createBiquadFilter();
  const gain = ctx.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(freq(midi) * 0.97, time);
  osc.frequency.exponentialRampToValueAtTime(freq(midi), time + 0.05);
  filter.type = 'lowpass';
  filter.frequency.value = 600;
  gain.gain.setValueAtTime(0.001, time);
  gain.gain.linearRampToValueAtTime(0.75, time + 0.03);
  gain.gain.exponentialRampToValueAtTime(0.001, time + 0.4);
  osc.connect(filter).connect(gain).connect(bus);
  osc.start(time);
  osc.stop(time + 0.42);
}

let started = false;
let timer = null; // 예약 반복 (setInterval)
let bus = null; // 배경음악 전체 음량
let noise = null;
let step = 0;
let nextTime = 0;

const freq = (midi) => 440 * 2 ** ((midi - 69) / 12);

// 멜로디 한 음: 네모파에서 높은 소리를 걸러 부드럽게, 짧게 끊어 친다 (시작은 크게, 길이 안에 잦아든다)
function melodyNote(ctx, time, midi, length) {
  const osc = ctx.createOscillator();
  const filter = ctx.createBiquadFilter();
  const gain = ctx.createGain();
  osc.type = 'square';
  osc.frequency.setValueAtTime(freq(midi + MELODY_SHIFT), time);
  filter.type = 'lowpass';
  filter.frequency.value = 3500; // 너무 깎으면 멜로디가 아래 소리에 먹혀 답답해진다
  gain.gain.setValueAtTime(0.45, time);
  gain.gain.exponentialRampToValueAtTime(0.001, time + length);
  osc.connect(filter).connect(gain).connect(bus);
  osc.start(time);
  osc.stop(time + length + 0.02);
}

// 마림바: 사인파 바탕음에 4배 높은 소리를 아주 조금 섞어 나무 건반처럼 "똥" 하고 빠르게 잦아든다
function marimba(ctx, time, midi) {
  [[1, 0.32], [4, 0.06]].forEach(([mult, volume]) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.frequency.setValueAtTime(freq(midi) * mult, time);
    gain.gain.setValueAtTime(volume, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + (mult === 1 ? 0.3 : 0.08));
    osc.connect(gain).connect(bus);
    osc.start(time);
    osc.stop(time + 0.32);
  });
}

// 우드블록: 사인파가 아주 짧게 "똑" (high이면 조금 더 높은 "딱")
function woodblock(ctx, time, high) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const pitch = high ? 760 : 560;
  osc.frequency.setValueAtTime(pitch, time);
  osc.frequency.exponentialRampToValueAtTime(pitch * 0.7, time + 0.04);
  gain.gain.setValueAtTime(0.4, time);
  gain.gain.exponentialRampToValueAtTime(0.001, time + 0.06);
  osc.connect(gain).connect(bus);
  osc.start(time);
  osc.stop(time + 0.08);
}

// 쿵: 낮은 사인파가 빠르게 떨어진다
function kick(ctx, time) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.frequency.setValueAtTime(140, time);
  osc.frequency.exponentialRampToValueAtTime(45, time + 0.12);
  gain.gain.setValueAtTime(0.55, time); // 튜바와 같은 박에 울려 튜바를 덮지 않게 작고 짧게
  gain.gain.exponentialRampToValueAtTime(0.001, time + 0.1);
  osc.connect(gain).connect(bus);
  osc.start(time);
  osc.stop(time + 0.16);
}

// 치 · 착: 잡음을 걸러 짧게 낸다 (high이면 높은 칙, 아니면 탁한 착)
function hit(ctx, time, high, volume, length) {
  const src = ctx.createBufferSource();
  src.buffer = noise;
  const filter = ctx.createBiquadFilter();
  filter.type = high ? 'highpass' : 'bandpass';
  filter.frequency.value = high ? 5000 : 1800;
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(volume, time);
  gain.gain.exponentialRampToValueAtTime(0.001, time + length);
  src.connect(filter).connect(gain).connect(bus);
  src.start(time);
  src.stop(time + length + 0.02);
}

// 한 칸(16분음표)에 나는 소리를 모두 예약한다.
function playStep(ctx, s, time) {
  const bar = Math.floor(s / STEPS_PER_BAR);
  const pos = s % STEPS_PER_BAR;

  MELODY[bar].filter(([p]) => p === pos)
    .forEach(([, midi, len]) => melodyNote(ctx, time, midi, len * STEP * 0.8));
  bassNotes(bar).filter(([p]) => p === pos).forEach(([, midi]) => tuba(ctx, time, midi));
  // 마림바 '파': 2 · 4박에 밑음과 5도를 한 옥타브 위에서 함께
  if (pos === 4 || pos === 12) [12, 19].forEach((up) => marimba(ctx, time, ROOTS[bar] + up));
  if (pos === 6 || pos === 14) woodblock(ctx, time, pos === 6);

  if (pos === 0 || pos === 8) kick(ctx, time);
  if (pos === 4 || pos === 12) hit(ctx, time, false, 0.5, 0.09);
  if (bar === BARS - 1 && pos >= 13) hit(ctx, time, false, 0.35, 0.06); // 마지막 마디 채우기: 착착착
  if (pos % 4 === 2) hit(ctx, time, true, 0.25, 0.03);
}

function schedule() {
  const ctx = audio();
  // 탭이 가려져 예약이 밀렸으면 지금부터 다시 맞춘다.
  if (nextTime < ctx.currentTime) nextTime = ctx.currentTime + 0.05;
  while (nextTime < ctx.currentTime + LOOKAHEAD) {
    playStep(ctx, step, nextTime);
    step = (step + 1) % LOOP_STEPS;
    nextTime += STEP;
  }
}

// 배경음악을 처음부터 튼다. 이미 나오고 있으면 그대로 둔다.
// 시작 화면이 열릴 때 부른다. 브라우저가 첫 입력 전까지 소리를 막으면, 첫 키 · 클릭 때부터 들린다 (audio.js).
export function startBgm() {
  if (started) return;
  started = true;
  const ctx = audio();
  bus = ctx.createGain();
  bus.gain.value = VOLUME;
  bus.connect(output());
  noise = ctx.createBuffer(1, ctx.sampleRate * 0.2, ctx.sampleRate);
  const data = noise.getChannelData(0);
  for (let i = 0; i < data.length; i += 1) data[i] = Math.random() * 2 - 1;
  step = 0;
  nextTime = ctx.currentTime + 0.1;
  timer = setInterval(schedule, TICK_MS);
}

// 배경음악을 끈다 (Stage 10 성공 뒤). 이미 예약된 소리도 바로 멈추도록 음량 줄을 끊는다. startBgm으로 다시 틀 수 있다.
export function stopBgm() {
  if (!started) return;
  started = false;
  clearInterval(timer);
  bus.disconnect();
}
