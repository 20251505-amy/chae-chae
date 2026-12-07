// 화면 강조 조작 안내의 문구. 안내마다 화면의 물건 하나(또는 여러 개)를 밝게 강조하고 옆에 설명을 띄운다.
// 한 칸: { target, when?, key, text }
//   target: 강조할 물건 이름 (StageScene.tutorialTarget이 화면 속 사각형으로 바꾼다. 화면에 없으면 그 칸은 건너뛴다)
//   key: 설명 창 위의 노란 이름표 (누를 키나 물건 이름)
//   text: 구구의 설명

// 기본 조작 안내: Stage 01에서 칸마다 조건(when)이 맞는 순간 그 칸만 띄운다. H를 누르면 전부 다시 보여 준다.
//   when: 'start'(시작 대사 뒤 바로) · 'fly'(처음 날았을 때) · 'near'(구구가 target 가까이 갔을 때, 기본값)
//         · 그 밖의 이름(장면이 tutorialEvents에 넣는 일: 'clue' 처음 단서를 주운 뒤, 'dash' Stage 09 문이 열린 뒤, 'snack' 새우깡을 꺼낸 뒤)
export const BASIC_TUTORIAL = [
  { target: 'gugu', when: 'start', key: '방향키 · 스페이스', text: '방향키로 걷고, 스페이스를 누르는 동안 날아!' },
  { target: 'help', when: 'start', key: 'H', text: '안내를 다시 보려면 H!' },
  { target: 'stamina', when: 'fly', key: '날기', text: '2초면 바닥나! 다 쓰면 1초 동안 못 날아. 땅에서 다시 차올라.' },
  { target: 'student', key: '노란 부채꼴', text: '사람 눈이야. 땅에서 1.5초 보이면 들켜! 날면 안 보여.' },
  { target: 'floorClue', key: '단서', text: '노란 종이는 닿으면 주워.' },
  { target: 'notebook', when: 'clue', key: 'N', text: '주운 단서는 수첩에! N으로 열어. 게임은 안 멈춰.' },
  { target: 'peckables', key: 'Enter', text: '가까이에서 Enter로 쪼면 숨은 단서가 나와.' },
  { target: 'exit', key: '출입문', text: '키패드를 풀면 문이 열려. 열린 문에 닿으면 다음 스테이지!' },
];

// 숫자 입력 창(키패드 · 숫자 자물쇠)을 처음 열었을 때 한 번만 보여 준다.
export const KEYPAD_TUTORIAL = [
  { target: 'keypadPanel', key: '마지막 문제', text: '이 스테이지의 마지막 문제! 방향키로 고르고 Enter로 눌러.' },
  { target: 'keypadPanel', key: '틀리면?', text: '틀리면 처음부터 다시. 그만두려면 "닫기".' },
  { target: 'doors', key: '출입문', text: '맞히면 열린 문까지 걸어가서 닿아!' },
];

// 방향 자물쇠 창(Stage 03 사물함)을 처음 열었을 때 한 번만 보여 준다.
export const DIRECTION_LOCK_TUTORIAL = [
  { target: 'lockPanel', key: '방향키', text: '방향키로 네 번 밀어서 열어.' },
  { target: 'lockPanel', key: '틀리면?', text: '"덜컥!" 하면 다시 밀어. Enter로 닫기.' },
];

// 새우깡 꺼내기 창(Stage 10)을 처음 열었을 때 한 번만 보여 준다.
export const TIMING_TUTORIAL = [
  { target: 'timingPanel', key: 'Enter', text: '표시가 노란 칸에 들어오면 Enter!' },
  { target: 'timingPanel', key: '조심', text: '빗나가면 들켜. 총장님도 계속 고개를 돌려!' },
];

// 새 기능이 처음 나오는 스테이지의 안내. 기본 안내처럼 칸마다 조건(when)이 맞을 때 뜬다.
export const STAGE_TUTORIALS = {
  stage02: [
    { target: 'alertGauge', when: 'fly', key: '경계 게이지', text: '날면 차올라. 땅에선 천천히 줄어.' },
    { target: 'janitor', key: '빗자루', text: '빨간 부채꼴에 맞으면 튕겨 나가. 게이지가 꽉 찼으면 발각!' },
  ],
  stage03: [
    { target: 'wallDoors', when: 'start', key: '벽', text: '벽은 날아도 못 넘어. 앞문 · 뒷문으로만!' },
    { target: 'locks', key: '자물쇠', text: '자물쇠 두 개를 열어야 키패드가 눌려.' },
  ],
  stage04: [
    { target: 'alertGauge', when: 'fly', key: '정숙 게이지', text: '날면 차올라. 꽉 차면 사서 선생님이 쳐다봐!' },
    { target: 'librarian', key: '책 카트', text: '부딪히면 튕겨 나가. 게이지가 꽉 찼으면 발각!' },
    { target: 'puzzleShelf', key: '내려앉기', text: '가구 위에서 스페이스를 떼면 올라서서 걸을 수 있어.' },
    { target: 'puzzleShelf', key: '책 꽂기', text: '책 옆에서 Enter! 자물쇠 두 개를 먼저 열어야 해.' },
  ],
  stage05: [
    { target: 'uvSwitch', key: 'UV 램프', text: '쪼면 8초 동안 어두워지고 비커에 온도가 떠올라!' },
    { target: 'beakers', key: '비커', text: '어두울 때 비커를 정해진 차례로 쪼면 문이 열려. 틀리면 처음부터!' },
    { target: 'assistant', key: '조교', text: '멀리, 넓게 봐. 어두울 땐 시야가 반으로!' },
  ],
  stage06: [
    { target: 'soundDoor', key: '방음문', text: '3초 열리고 3초 닫혀. 노랄 때 지나가!' },
    { target: 'floorKeys', key: '바닥 건반', text: '걸어서 밟으면 소리 나. 틀리면 처음부터.' },
    { target: 'floorKeys', key: '조심', text: '옆으로 걸으면 사이 건반도 눌려. 날아서 넘어가!' },
  ],
  stage07: [
    { target: 'crumbs', key: '부스러기', text: '밟으면 먹어서 10초 동안 못 날아. 피해 가!' },
    { target: 'serving', key: '숨기', text: '배식대 밑에 들어가면 아무도 못 봐.' },
    { target: 'drawers', key: '서랍장', text: '쪼면 구구랑 가장 가까운 높이의 칸이 열려.' },
  ],
  stage08: [
    { target: 'gates', key: '스피드게이트', text: '카드 있는 사람만 지나가. 날아도 못 넘어.' },
    { target: 'workers', key: '가방 타기', text: '직원 위에서 스페이스를 떼면 가방에 타. 내릴 땐 스페이스!' },
    { target: 'cctvs', key: 'CCTV', text: '한 방향만 봐. 날거나 가방에 타면 안 보여.' },
    { target: 'elevatorButtons', key: '버튼판', text: '층 버튼을 정해진 차례로 쪼면 엘리베이터가 열려. 틀리면 처음부터!' },
  ],
  stage09: [
    { target: 'cctv', key: '회전 CCTV', text: '좌우로 훑어. 부채꼴이 지나갈 때를 피해!' },
    { target: 'doors', when: 'dash', key: '서둘러!', text: '문은 6초만 열려. 닫히기 전에 문에 닿아!' },
  ],
  stage10: [
    { target: 'vent', when: 'start', key: '스페이스', text: '스페이스를 눌렀다 떼면 내려가.' },
    { target: 'president', when: 'start', key: '총장님', text: '방 안을 볼 땐 아주 멀리 봐. 창밖 볼 때 움직여!' },
    { target: 'snackBag', key: '새우깡', text: '책상에 내려앉아 Enter로 쪼아. 딱 1개만!' },
    { target: 'alertGauge', when: 'snack', key: '서류 뭉치', text: '이제 들키면 서류가 날아와. 게이지가 꽉 찬 채 맞으면 환풍구로!' },
    { target: 'balcony', when: 'snack', key: '탈출', text: '이 창문에 닿으면 탈출!' },
  ],
};

// 스테이지 정보의 tutorial 값과 창의 첫 사용(watchFirstUse)으로 찾는다.
export const TUTORIALS = {
  basic: BASIC_TUTORIAL,
  keypad: KEYPAD_TUTORIAL,
  directionLock: DIRECTION_LOCK_TUTORIAL,
  timing: TIMING_TUTORIAL,
  ...STAGE_TUTORIALS,
};
