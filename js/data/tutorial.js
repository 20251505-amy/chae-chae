// 화면 강조 조작 안내의 문구. 안내마다 화면의 물건 하나(또는 여러 개)를 밝게 강조하고 옆에 설명을 띄운다.
// 한 칸: { target, key, text }
//   target: 강조할 물건 이름 (StageScene.tutorialTarget이 화면 속 사각형으로 바꾼다. 화면에 없으면 그 칸은 건너뛴다)
//   key: 설명 창 위의 노란 이름표 (누를 키나 물건 이름)
//   text: 구구의 설명

// 기본 조작 안내: Stage 01에 처음 들어왔을 때, 그리고 H를 누르면 다시 보여 준다.
export const BASIC_TUTORIAL = [
  { target: 'gugu', key: '방향키 / WASD', text: '이게 나, 구구야! 방향키나 WASD로 걸어 다녀.' },
  { target: 'stamina', key: '스태미나', text: '날개 힘이야. 날면 줄어들고, 땅에 있으면 다시 차올라. 다 떨어지면 저절로 내려앉아.' },
  { target: 'gugu', key: '스페이스', text: '스페이스를 누르고 있는 동안 날 수 있어. 날고 있으면 사람 눈에 안 띄고, 벤치나 건물도 넘어가. 떼면 그 자리에 내려앉아.' },
  { target: 'student', key: '노란 부채꼴', text: '사람 앞의 노란 부채꼴이 사람 눈이야. 땅에 있는 구구가 1.5초 동안 보이면 들켜서 처음 자리로 돌아가. 부채꼴이 빨개지면 지금 보이고 있다는 뜻! 너무 가까이 가면 쫓겨나.' },
  { target: 'floorClue', key: '단서 줍기', text: '바닥에 떨어진 노란 종이는 닿기만 하면 주울 수 있어.' },
  { target: 'peckables', key: 'Enter', text: '벤치, 쓰레기통, 안내판 같은 물건은 가까이 가서 Enter로 쪼아 봐. 숨은 단서를 찾거나 자세히 볼 수 있어.' },
  { target: 'notebook', key: 'N', text: '찾은 단서는 발자국 수첩에 저절로 적혀. N을 누르거나 이 버튼을 누르면 열고 닫을 수 있어. 수첩을 펴도 게임은 멈추지 않으니 조심!' },
  { target: 'exit', key: '다음 스테이지', text: '단서를 모아 퍼즐을 풀면 출입문이 노랗게 열려 (정문은 키패드에 비밀번호 4자리). 열린 문에 닿으면 다음 스테이지로!' },
  { target: 'help', key: 'H', text: '조작법을 다시 보고 싶으면 언제든 H를 누르거나 이 버튼을 눌러.' },
];

// 숫자 입력 창(키패드 · 숫자 자물쇠)을 처음 열었을 때 한 번만 보여 준다.
export const KEYPAD_TUTORIAL = [
  { target: 'keypadPanel', key: '마지막 문제', text: '키패드는 이 스테이지의 마지막 문제야. 단서로 알아낸 비밀번호를 맞히면 출입문이 열려!' },
  { target: 'keypadPanel', key: '방향키 / WASD', text: '방향키나 WASD로 숫자를 고르고, Enter로 쪼아 눌러.' },
  { target: 'keypadPanel', key: '틀리면?', text: '숫자를 다 누르면 바로 맞는지 확인해. 틀리면 "틀렸다!"가 뜨고 처음부터 다시 누르면 돼. 그만두려면 "닫기"를 쪼아.' },
  { target: 'doors', key: '출입문', text: '비밀번호를 맞힌 다음엔 노랗게 열린 출입문까지 걸어가서 닿아야 다음 스테이지로 넘어가!' },
];

// 방향 자물쇠 창(Stage 03 사물함)을 처음 열었을 때 한 번만 보여 준다.
export const DIRECTION_LOCK_TUTORIAL = [
  { target: 'lockPanel', key: '방향키 / WASD', text: '방향 자물쇠는 방향키나 WASD로 네 번 밀어서 열어. 민 방향이 칸에 차례로 들어가.' },
  { target: 'lockPanel', key: '틀리면?', text: '네 번 다 밀었는데 "덜컥!"이면 틀린 거야. 다시 밀면 처음부터 들어가. 그만두려면 Enter로 닫아.' },
];

// 새우깡 꺼내기 창(Stage 10)을 처음 열었을 때 한 번만 보여 준다.
export const TIMING_TUTORIAL = [
  { target: 'timingPanel', key: 'Enter', text: '막대 위를 오가는 표시가 노란 칸 안에 들어왔을 때 Enter를 눌러. 성공하면 새우깡 1개를 꺼내!' },
  { target: 'timingPanel', key: '조심', text: '빗나가면 봉지가 바스락거려서 들켜. 이 창이 떠 있어도 총장님은 계속 고개를 돌리니 서둘러!' },
];

// 새 기능이 처음 나오는 스테이지에서 시작 대사 뒤에 보여 준다 (H를 누르면 기본 안내 뒤에 이어서 다시 보여 준다).
export const STAGE_TUTORIALS = {
  stage02: [
    { target: 'alertGauge', key: '경계 게이지', text: '여기선 날갯짓 소리를 조심해. 날면 이 막대가 차오르고, 땅에 있으면 천천히 줄어들어.' },
    { target: 'janitor', key: '빗자루', text: '미화원 아저씨는 3초마다 앞쪽으로 빗자루를 휘둘러 (빨간 부채꼴). 맞으면 튕겨 나가고 경계 게이지가 확 올라. 날고 있어도 맞아!' },
    { target: 'alertGauge', key: '발각!', text: '경계 게이지가 가득 차서 빨개진 채로 빗자루에 맞으면 그대로 발각이야. 너무 오래 날지 말자.' },
  ],
  stage03: [
    { target: 'wallDoors', key: '벽', text: '강의실과 복도 사이 벽은 날아도 못 넘어. 앞문이랑 뒷문으로만 지나갈 수 있어.' },
    { target: 'locks', key: '자물쇠', text: '교탁 서랍과 사물함에 자물쇠가 달려 있어. 둘 다 열어야 키패드를 누를 수 있어. 한 번 연 자물쇠는 들켜도 열린 채로 남아.' },
  ],
  stage04: [
    { target: 'alertGauge', key: '정숙 게이지', text: '도서관에선 날갯짓 소리가 크게 울려. 날면 정숙 게이지가 차고, 가득 차면 사서 선생님이 소리 난 쪽을 2초 동안 쳐다봐.' },
    { target: 'librarian', key: '책 카트', text: '사서 선생님이 미는 책 카트에 부딪히면 튕겨 나가고 게이지가 올라. 게이지가 가득 찬 채 부딪히면 발각! 날고 있어도 부딪혀.' },
    { target: 'puzzleShelf', key: '내려앉기', text: '높은 가구 위에 날아가서 스페이스를 떼면 그 위에 내려앉아 걸을 수 있어. 가장자리 밖으로 걸어 나가면 바닥으로 내려와.' },
    { target: 'puzzleShelf', key: '책 꽂기', text: '책장 위에 올라서서 누워 있는 책 가까이에서 Enter로 쪼면 왼쪽 빈 칸부터 꽂혀. 먼저 검색 PC와 사서 데스크 자물쇠를 열어야 해.' },
  ],
  stage05: [
    { target: 'uvSwitch', key: 'UV 램프', text: '스위치를 Enter로 쪼면 8초 동안 방이 어두워지고 비커가 빛나. 그동안 비커를 쪼아 봐! 켜져 있을 때 또 쪼면 8초부터 다시 세.' },
    { target: 'assistant', key: '조교 시야', text: '조교 선생님은 학생보다 멀리, 넓게 봐. 대신 UV 램프로 어두울 때는 시야가 절반으로 줄어들어.' },
  ],
  stage06: [
    { target: 'soundDoor', key: '방음문', text: '벽은 날아도 못 넘고, 방음문으로만 지나갈 수 있어. 문은 3초 열리고 3초 닫혀. 노랄 때 지나가! 닫힐 때 걸쳐 있으면 튕겨 나가.' },
    { target: 'floorKeys', key: '바닥 건반', text: '건반은 걸어서 올라서면 눌려 (날고 있으면 안 눌려). 틀린 음을 밟으면 처음부터야.' },
    { target: 'floorKeys', key: '조심', text: '건반이 붙어 있어서 옆으로 걸어가면 사이에 있는 건반도 눌려! 건반 아래로 돌아오거나, 날아서 넘어가 원하는 건반 위에 내려앉자.' },
  ],
  stage07: [
    { target: 'crumbs', key: '부스러기', text: '바닥 부스러기를 걸어서 밟으면 저절로 먹어 버려. 먹으면 10초 동안 배불러서 날 수 없어 (스태미나 아래에 빨간 "배불러!"). 날 때는 안 먹어.' },
    { target: 'serving', key: '숨기', text: '배식대 밑으로 걸어 들어가면 숨어서 아무한테도 안 보여 (구구가 반투명해져). 밖으로 나오거나 날면 다시 보여.' },
    { target: 'drawers', key: '서랍장', text: '서랍장은 위 · 가운데 · 아래 세 칸이야. 쪼면 구구랑 가장 가까운 높이의 칸이 열려. 원하는 칸 옆에 서서 쪼자.' },
  ],
  stage08: [
    { target: 'gates', key: '스피드게이트', text: '게이트는 걸어서도 날아서도 못 지나가. 출입 카드가 있는 사람만 통과해.' },
    { target: 'workers', key: '가방 타기', text: '휴대폰만 보는 직원은 구구를 못 봐. 날아서 직원 바로 위에서 스페이스를 떼면 가방에 올라타. 같이 게이트를 지나가고, 타고 있는 동안은 아무한테도 안 보여!' },
    { target: 'workers', key: '스페이스', text: '내리고 싶으면 스페이스를 눌러 날아오르면 돼.' },
    { target: 'cctvs', key: 'CCTV', text: '천장 CCTV는 한 방향만 비추고 구구를 따라보지 않아. 날고 있거나 가방에 타고 있으면 못 봐.' },
  ],
  stage09: [
    { target: 'cctv', key: '회전 CCTV', text: '이 CCTV는 좌우로 고개를 돌리며 훑어. 부채꼴이 지나가는 때를 피해서 움직이자. 날고 있으면 못 봐.' },
  ],
  stage10: [
    { target: 'vent', key: '스페이스', text: '처음엔 천장 환풍구 안에 떠 있어. 스페이스를 눌렀다 떼면 아래로 내려가. 들키면 여기로 돌아와.' },
    { target: 'president', key: '총장님', text: '총장님은 창밖과 방 안을 번갈아 봐. 창밖을 볼 땐 못 보지만, 방 안을 볼 땐 아주 멀리까지 넓게 봐!' },
    { target: 'snackBag', key: '새우깡', text: '책상 위에 내려앉아 봉지를 Enter로 쪼면 꺼내기가 시작돼. 딱 1개만! 또 쪼거나, 날면서 봉지에 부딪히면 바로 들켜.' },
    { target: 'alertGauge', key: '경계 게이지', text: '새우깡을 꺼낸 뒤 들키면 총장님이 서류 뭉치를 던져. 날면 차오르는 이 게이지가 가득 찬 채로 맞으면 환풍구로 돌아가.' },
    { target: 'balcony', key: '탈출', text: '새우깡 1개를 꺼낸 뒤 이 창문에 닿으면 탈출 성공!' },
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
