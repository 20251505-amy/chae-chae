import TitleScene from './scenes/TitleScene.js';
import StoryScene from './scenes/StoryScene.js';
import Stage01Scene from './scenes/Stage01Scene.js';
import Stage02Scene from './scenes/Stage02Scene.js';
import Stage03Scene from './scenes/Stage03Scene.js';
import Stage04Scene from './scenes/Stage04Scene.js';
import Stage05Scene from './scenes/Stage05Scene.js';
import Stage06Scene from './scenes/Stage06Scene.js';
import Stage07Scene from './scenes/Stage07Scene.js';
import Stage08Scene from './scenes/Stage08Scene.js';
import Stage09Scene from './scenes/Stage09Scene.js';
import Stage10Scene from './scenes/Stage10Scene.js';
import FlashbackScene from './scenes/FlashbackScene.js';
import EndingScene from './scenes/EndingScene.js';
import { CSS_COLORS, FONT_FAMILIES } from './ui/style.js';

const scenes = [TitleScene, StoryScene, Stage01Scene, Stage02Scene, Stage03Scene, Stage04Scene, Stage05Scene, Stage06Scene, Stage07Scene, Stage08Scene, Stage09Scene, Stage10Scene, FlashbackScene, EndingScene];

// 개발 확인용: index.html?stage=1 처럼 열면 해당 스테이지부터 시작한다.
const stageByParam = { 1: Stage01Scene, 2: Stage02Scene, 3: Stage03Scene, 4: Stage04Scene, 5: Stage05Scene, 6: Stage06Scene, 7: Stage07Scene, 8: Stage08Scene, 9: Stage09Scene, 10: Stage10Scene };
const startStage = stageByParam[new URLSearchParams(location.search).get('stage')];
if (startStage) {
  scenes.splice(scenes.indexOf(startStage), 1);
  scenes.unshift(startStage);
}

// PC 가로 화면 (16:9). 창 크기에 맞춰 비율을 유지한 채 확대·축소하고 가운데에 둔다.
const config = {
  type: Phaser.AUTO,
  parent: 'game',
  backgroundColor: CSS_COLORS.cream,
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
    width: 1280,
    height: 720,
  },
  // 탑다운 시점이므로 중력은 0으로 둔다.
  physics: {
    default: 'arcade',
    arcade: { gravity: { x: 0, y: 0 } },
  },
  scene: scenes,
};

// 글꼴(style.js의 FONT_FAMILIES: 기본 · 작은 글씨)을 먼저 불러온 뒤 게임을 시작한다. 불러오지 못해도 기본 글꼴로 시작한다.
// 캔버스 글씨는 한 번 그리면 다시 그리지 않으므로, 글꼴 파일이 늦게 오면 그 글씨만 기본 글꼴로 남아 글씨체가 뒤섞인다.
// 그래서 글꼴 파일을 모두 받은 뒤에 시작한다.
const fontFaces = [...document.fonts].filter((face) => FONT_FAMILIES.includes(face.family.replace(/["']/g, '')));
const fontLoads = fontFaces.length
  ? fontFaces.map((face) => face.load())
  : FONT_FAMILIES.map((family) => document.fonts.load(`22px '${family}'`, '가나다')); // 글꼴 목록을 아직 못 읽었을 때
Promise.all(fontLoads)
  .catch(() => {});

export const whenAssetsReady = () => Promise.all(fontLoads).catch(() => {});

let game;
let paused = false;
let pausedScenes = [];

export function createGame() {
  if (!game) game = new Phaser.Game(config);
  return game;
}

export function pauseGame() {
  if (!game || paused) return;
  paused = true;
  pausedScenes = game.scene.getScenes(true);
  pausedScenes.forEach((scene) => scene.scene.pause());
  game.sound.pauseAll();
}

export function resumeGame(ringerSilent) {
  if (!game || !paused) return;
  paused = false;
  pausedScenes.forEach((scene) => scene.scene.resume());
  pausedScenes = [];
  game.sound.resumeAll();
  if (typeof ringerSilent === 'boolean') game.sound.setMute(ringerSilent);
}
