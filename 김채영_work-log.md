# 작업 로그

## 2026-11-18 15:59
- **요청 요약:** 기획안과 스테이지 표를 바탕으로 spec.md를 채우고, index.html과 필요한 파일 만들기
- **수정한 파일:** spec.md, index.html, css/style.css, js/main.js, js/scenes/TitleScene.js
- **판단 근거:** 시점·화면 비율·조작·MVP는 답을 받지 못해 [미정]으로 두고, 게임 기능 없이 Phaser 실행만 확인하는 최소 구조로 만들었다.

## 2026-11-18 (기획안 비교)
- **요청 요약:** 오늘 쓴 기획안과 spec.md를 비교해 다른 부분을 목록으로 알려 주기 (코드 수정 없음)
- **수정한 파일:** 없음
- **판단 근거:** 코드를 고치지 말라는 요청에 따라 비교 결과만 목록으로 정리했다.

## 2026-11-18 16:08
- **요청 요약:** spec.md를 바탕으로 게임 개발 작업을 나눈 작업 목록 task.md 만들기
- **수정한 파일:** task.md
- **판단 근거:** spec.md에 [미정]이 많아 결정할 항목을 맨 앞에 두고, 그 결정에 기대는 작업에는 "결정 필요"를 표시했다.

## 2026-11-18 16:09
- **요청 요약:** 시점을 탑다운으로, MVP를 Stage 01·10으로 정하기 (화면 비율 PC 가로도 함께 반영)
- **수정한 파일:** spec.md, task.md
- **판단 근거:** 사용자가 정한 시점·화면 비율·MVP만 spec.md에 반영하고, task.md에는 Stage 01·10의 위협과 기믹에 필요한 작업만 [MVP]로 표시했다.

## 2026-11-18 16:10
- **요청 요약:** 작업 목록에서 체크되지 않은 첫 작업 하나 구현하기
- **수정한 파일:** js/main.js, task.md
- **판단 근거:** 앞선 미체크 항목(조작·수치·화면 구성·그래픽)은 사용자가 정할 결정 사항이라 건너뛰고, 구현할 수 있는 첫 작업인 PC 가로 화면 설정(1280×720 FIT)을 했다.

## 2026-11-18 16:11
- **요청 요약:** 작업 목록의 다음 작업(탑다운 스테이지 장면 구조) 진행
- **수정한 파일:** js/main.js, js/scenes/StageScene.js, js/scenes/Stage01Scene.js, js/scenes/Stage10Scene.js, task.md
- **판단 근거:** 시작 화면 구성이 [미정]이라 스테이지로 넘어가는 버튼 대신 개발 확인용 주소(?stage=1, ?stage=10)로 확인하게 했다.

## 2026-11-18 16:14
- **요청 요약:** 조작을 방향키/WASD 이동, 스페이스 비행으로 정하고 걷기 이동 구현
- **수정한 파일:** js/objects/Gugu.js, js/scenes/StageScene.js, spec.md, task.md
- **판단 근거:** 작업 하나만 하라는 흐름에 따라 걷기만 구현했고, 쪼기 키는 "다른 키"로만 말해 [미정]으로 두었다.

## 2026-11-18 16:18
- **요청 요약:** 시작 화면에서 아무 키나 클릭으로 Stage 01 시작하게 하기
- **수정한 파일:** js/scenes/TitleScene.js, spec.md, task.md
- **판단 근거:** 사용자가 제안한 시작 화면 구성을 그대로 spec.md에 적고, 시작 방법을 알 수 있도록 안내 문구 한 줄만 더했다.

## 2026-11-18 16:19
- **요청 요약:** 다음 작업 진행 — 비행(스페이스를 누르는 동안) 구현, 쪼기 키를 Enter로 정하기
- **수정한 파일:** js/objects/Gugu.js, spec.md, task.md
- **판단 근거:** 비행 방식과 쪼기 키는 사용자에게 물어 정했고, 아직 높은 곳(책장·조명)이 없어 비행 상태와 겉모습만 만들었다.

## 2026-11-18 16:21
- **요청 요약:** 다음 작업 진행 — 비행 스태미나 구현
- **수정한 파일:** js/objects/Gugu.js, js/scenes/StageScene.js, spec.md, task.md
- **판단 근거:** 스태미나 수치가 명세에 없어 임시 값(4초 비행, 5초 회복)을 상수로 두어 쉽게 바꿀 수 있게 했고, 화면 표시는 별도 UI 작업으로 남겼다.

## 2026-11-18 16:23
- **요청 요약:** 다음 작업 진행 — 부리로 쪼기(Enter) 구현
- **수정한 파일:** js/objects/Gugu.js, js/scenes/StageScene.js, task.md
- **판단 근거:** 아직 쪼을 물건이 없어, 쪼는 동작(색 깜빡임)과 가까운 물건을 찾아 알리는 구조만 만들고 실제 물건은 스테이지 작업에서 넣기로 했다.

## 2026-11-18 16:24
- **요청 요약:** 다음 작업 진행 — 단서 줍기와 발자국 수첩 자동 저장
- **수정한 파일:** js/systems/notebook.js, js/objects/Clue.js, js/scenes/StageScene.js, js/scenes/Stage01Scene.js, task.md
- **판단 근거:** 줍는 방법이 명세에 없어 가장 단순한 "닿으면 줍기"로 했고, 확인용으로 Stage 01에 명세의 학보 조각 하나만 놓았다.

## 2026-11-18 16:25
- **요청 요약:** 발자국 수첩 화면을 N 키로 열고 닫기 (게임은 멈추지 않음)
- **수정한 파일:** js/ui/NotebookPanel.js, js/scenes/StageScene.js, spec.md, task.md
- **판단 근거:** 디자인이 [미정]이라 화면 오른쪽 반투명 상자에 단서 이름만 보여 주고, 열린 상태에서 단서를 주우면 바로 갱신되게 했다.

## 2026-11-18 16:26
- **요청 요약:** 4자리 비밀번호 키패드 — Enter로 쪼면 열리고, 화면의 숫자를 쪼아서 누르기
- **수정한 파일:** js/ui/KeypadPanel.js, js/objects/Gugu.js, js/scenes/StageScene.js, js/scenes/Stage01Scene.js, spec.md, task.md
- **판단 근거:** "화면의 숫자를 쪼기"를 키보드로 하려고 방향키로 칸을 고르고 Enter로 누르게 했고, 키패드를 쓰는 동안은 방향키가 겹치지 않게 구구를 멈췄다.

## 2026-11-18 16:28
- **요청 요약:** 다음 작업 진행 — 아이템 · 출입 권한 획득
- **수정한 파일:** js/systems/inventory.js, js/scenes/StageScene.js, js/scenes/Stage01Scene.js, task.md
- **판단 근거:** 수첩과 같은 방식으로 아이템 목록을 만들고, 확인용으로 Stage 01 키패드를 풀면 명세의 Stage 01 보상을 얻게 했다(실제 효과는 Stage 01 작업으로 미룸).

## 2026-11-18 16:29
- **요청 요약:** NPC 순찰 — Stage 01 학생 5명이 정해진 길을 왔다 갔다 하기
- **수정한 파일:** js/objects/Npc.js, js/scenes/StageScene.js, js/scenes/Stage01Scene.js, spec.md, task.md
- **판단 근거:** 사용자가 정한 인원과 움직임만 구현했고, 발각(시야각)과 부딪힘은 다음 작업으로 남겼다.

## 2026-11-18 16:30
- **요청 요약:** NPC 시야각 — 부채꼴로 표시, 거리 150px · 각도 60도, 날고 있으면 들키지 않기
- **수정한 파일:** js/objects/Npc.js, js/scenes/StageScene.js, spec.md, task.md
- **판단 근거:** 제안한 세 가지에 모두 동의해 그대로 구현했고, 발각 처리는 다음 작업이라 시야가 빨갛게 바뀌는 것까지만 했다.

## 2026-11-18 16:31
- **요청 요약:** 시야에 1.5초 동안 계속 보이면 발각되게 하기
- **수정한 파일:** js/scenes/StageScene.js, spec.md, task.md
- **판단 근거:** 시야에서 벗어나면 시간을 0으로 되돌리는 가장 단순한 방식으로 했고, 발각 후 처리(방생·복귀)는 다음 작업이라 "발각!" 문구만 띄웠다.

## 2026-11-18 16:32
- **요청 요약:** 발각 시 방생 → 스테이지 시작 위치로 복귀, 단서 · 아이템은 유지
- **수정한 파일:** js/objects/Gugu.js, js/scenes/StageScene.js, spec.md, task.md
- **판단 근거:** 단서 · 아이템을 유지하려고 장면을 다시 시작하지 않고 구구만 시작 위치로 옮겼다.

## 2026-11-18 16:33
- **요청 요약:** 체크포인트 저장 항목 체크, 키패드를 풀면 출입문이 열리고 닿으면 다음 스테이지로 이동
- **수정한 파일:** js/objects/Door.js, js/scenes/StageScene.js, js/scenes/Stage01Scene.js, spec.md, task.md
- **판단 근거:** 체크포인트는 시작 위치로 이미 구현되어 체크만 했고, 출입문은 다른 스테이지에서도 쓰도록 공용으로 만들었다.

## 2026-11-18 16:35
- **요청 요약:** Stage 01 마무리 — 학보 조각 4개, 비밀번호 3829, 스태미나 강화 수치는 알아서
- **수정한 파일:** js/scenes/Stage01Scene.js, js/objects/Gugu.js, spec.md, task.md
- **판단 근거:** 조각 이름에 자리와 숫자를 적어 수첩만 보고 순서를 알 수 있게 했고, 강화 수치는 앞서 예로 든 4초 → 6초로 했다.

## 2026-11-18 16:37
- **요청 요약:** Stage 10 — 환풍구에서 날고 있는 상태로 시작해 스페이스를 떼면 내려앉기, 방 배치(창가 총장님 · 가운데 책상 · 오른쪽 발코니 창문)
- **수정한 파일:** js/scenes/Stage10Scene.js, js/scenes/StageScene.js, js/objects/Gugu.js, spec.md, task.md
- **판단 근거:** 제안한 방식대로 했고, 시작할 때 스페이스를 누르고 있지 않아도 떠 있도록 "눌렀다 떼면 내려앉기"로 하고 환풍구 안에서는 움직이지 않게 했다.

## 2026-11-18 16:39
- **요청 요약:** 총장님 고개 돌림 — 창밖 2~5초 / 방 안 1~3초 무작위 반복, 방 안을 볼 때 큰 부채꼴 시야
- **수정한 파일:** js/objects/President.js, js/objects/Npc.js, js/scenes/Stage10Scene.js, spec.md, task.md
- **판단 근거:** 제안한 값대로 했고, 학생 NPC의 시야 감지를 그대로 쓰려고 Npc를 상속하고 시야 크기만 바꿀 수 있게 했다.

## 2026-11-18 16:40
- **요청 요약:** 새우깡 봉지를 Enter로 쪼면 타이밍 미니게임 시작, 초록 칸에서 Enter면 1개 꺼내기, 빗나가면 바스락 → 실패
- **수정한 파일:** js/ui/TimingPanel.js, js/scenes/Stage10Scene.js, js/scenes/StageScene.js, spec.md, task.md
- **판단 근거:** 실패는 명세의 "즉시 발각"에 맞춰 방생(환풍구 복귀)으로 처리했고, 발각될 때 열린 창(키패드·미니게임)이 남지 않도록 함께 닫게 했다.

## 2026-11-18 16:43
- **요청 요약:** 봉지 넘어뜨리기 = 날고 있는 상태로 봉지에 부딪히기 → 즉시 실패, 새우깡 2개 이상 집기 실패
- **수정한 파일:** js/scenes/Stage10Scene.js, spec.md, task.md
- **판단 근거:** "2개째 집기"는 답이 없었지만 명세에 실패 조건으로 있고 집는 방법이 쪼기뿐이라, 1개를 꺼낸 뒤 다시 쪼는 것으로 처리했다.

## 2026-11-18 16:45
- **요청 요약:** 새우깡을 꺼낸 뒤 발코니 창문에 닿으면 탈출(최종 성공), 발각되면 총장님이 공격 시작
- **수정한 파일:** js/scenes/Stage10Scene.js, spec.md, task.md
- **판단 근거:** 탈출은 명확해 구현했고, "총장님 공격"은 명세에 없던 새 기능이며 방식이 정해지지 않아 spec.md · task.md에 [미정]으로 적고 먼저 묻기로 했다.

## 2026-11-18 16:49
- **요청 요약:** 총장님 공격 — 서류 뭉치 던지기, 발각된 자리에서 바로 공격 시작 · 창문까지 도망
- **수정한 파일:** js/scenes/Stage10Scene.js, spec.md, task.md
- **판단 근거:** "네"만으로는 어느 예를 고른 것인지 알 수 없어 다시 물었고, 고른 방식대로 새우깡을 꺼낸 뒤의 발각만 공격으로 바꾸고 맞으면 새우깡을 잃게 했다.

## 2026-11-18 16:50
- **요청 요약:** 화면 작업 전에 design.md 만들기
- **수정한 파일:** design.md, spec.md, task.md
- **판단 근거:** 수업 양식(색 5가지, 글자 3단계, 버튼, 배치, 그래픽 스타일, 하지 않을 것)에 맞춰 30줄 안팎으로 쓰고, 스타일은 기획의 코믹한 분위기에 맞춰 밝은 카툰으로 정했다.

## 2026-11-18 16:53
- **요청 요약:** 기존 그래픽을 design.md에 맞추기
- **수정한 파일:** index.html, css/style.css, js/main.js, js/ui/style.js(새 파일), js/objects/Gugu.js, Npc.js, President.js, Clue.js, Door.js, js/scenes/TitleScene.js, StageScene.js, Stage10Scene.js, js/ui/NotebookPanel.js, KeypadPanel.js, TimingPanel.js
- **판단 근거:** 색 · 글꼴 · 크기를 style.js 한 곳에 모아 모든 파일이 같은 값을 쓰게 했고, 동작은 바꾸지 않고 겉모습만 바꿨다(design.md의 "앞쪽 표시"에 따라 구구 부리 · NPC 눈 추가).

## 2026-11-18 16:55
- **요청 요약:** 화면 작업 시작 — 플레이 화면 UI (스태미나 막대, 수첩 버튼)
- **수정한 파일:** js/ui/button.js(새 파일), js/ui/Hud.js(새 파일), js/scenes/StageScene.js, js/ui/NotebookPanel.js, task.md
- **판단 근거:** design.md 배치대로 오른쪽 위에 두었고, 버튼은 실패 · 엔딩 화면에서도 쓰도록 공용 함수로 만들었다. 수첩 창은 UI와 겹치지 않게 조금 아래로 내렸다.

## 2026-11-18 16:56
- **요청 요약:** 실패 화면 — 발각되면 가운데 팝업(발각! · 이유 · 다시 하기)을 띄우고 버튼을 누르면 체크포인트로 복귀
- **수정한 파일:** js/ui/FailPopup.js(새 파일), js/scenes/StageScene.js, js/scenes/Stage10Scene.js, spec.md, task.md
- **판단 근거:** 팝업이 떠 있는 동안 다시 발각되지 않도록 게임 움직임을 멈췄고, 마우스가 없어도 되게 Enter로도 다시 하기를 누를 수 있게 했다.

## 2026-11-18 16:58
- **요청 요약:** 스테이지 클리어 화면 — 출입문에 닿으면 클리어 팝업(얻은 아이템, 다음 스테이지 버튼)
- **수정한 파일:** js/ui/Popup.js(새 파일), js/ui/FailPopup.js(삭제), js/scenes/StageScene.js, js/scenes/Stage10Scene.js, spec.md, task.md
- **판단 근거:** 실패 화면과 모양이 같아 FailPopup을 제목 · 설명 · 버튼만 바꿔 쓰는 공용 Popup으로 바꾸고 두 화면이 함께 쓰게 했다.

## 2026-11-18 17:02
- **요청 요약:** 엔딩 화면 — 탈출하면 엔딩 화면(탈출 성공!, 처음으로 버튼), 처음으로 누르면 수첩 · 아이템 비우고 시작 화면
- **수정한 파일:** js/scenes/EndingScene.js(새 파일), js/scenes/Stage10Scene.js, js/main.js, js/systems/notebook.js, js/systems/inventory.js, spec.md, task.md
- **판단 근거:** 제안한 구성대로 만들었고, 처음부터 다시 할 때 이전 판의 단서 · 아이템이 남지 않도록 비우는 기능을 더했다.

## 2026-11-18 17:03
- **요청 요약:** 첨부한 회색 비둘기 그림을 구구의 캐릭터 디자인으로 쓰기 (코드로 비슷하게 그리기 선택)
- **수정한 파일:** js/objects/Gugu.js, design.md
- **판단 근거:** 그림은 정면 모습이고 게임은 탑다운이라, 그림의 특징(회색 몸, 날개 줄, 꼬리 줄무늬, 작은 부리)을 위에서 본 모습으로 옮겨 그렸고 충돌 크기는 그대로 두었다.

## 2026-11-18 17:06
- **요청 요약:** 총장님 디자인을 더 사실적으로 바꾸기
- **수정한 파일:** js/objects/President.js, design.md
- **판단 근거:** design.md의 "실사 · 실제 인물을 닮게 그리지 않기"를 지키려고, 사진처럼이 아니라 위에서 본 정장 차림 어른을 도형으로 자세히 그리는 방향으로 했다.

## 2026-11-18 17:07
- **요청 요약:** Stage 01 난이도 올리기 — 학생들이 단서 근처에서 움직이게
- **수정한 파일:** js/scenes/Stage01Scene.js, spec.md
- **판단 근거:** 학생 수(5명)는 명세대로 두고, 4명은 학보 조각 하나씩 옆을, 1명은 키패드 둘레를 돌게 했다. 속도도 80에서 100으로 조금 올렸고, 시작 위치에서는 바로 들키지 않게 거리를 두었다.

## 2026-11-18 17:09
- **요청 요약:** 학생 디자인을 사실적으로, 5명 모두 다르게 바꾸기
- **수정한 파일:** js/objects/studentLooks.js(새 파일), js/objects/Npc.js, js/scenes/StageScene.js, js/scenes/Stage01Scene.js, design.md
- **판단 근거:** 총장님과 같은 방식(위에서 본 사람을 도형으로 자세히)으로 그리고, design.md의 5가지 색 안에서 머리 모양 · 색 조합으로 다섯 명을 구분했다. 시야 · 이동은 그대로다.

## 2026-11-18 17:13
- **요청 요약:** 학생 시야에 들어오면 학생이 구구 쪽으로 시야를 돌리게 하기
- **수정한 파일:** js/objects/Npc.js, spec.md
- **판단 근거:** 따라 보기만 하면 빠져나갈 수 없어 너무 어려워지므로, 따라 보는 동안 학생은 멈춰 서게 해서 구구가 거리로 벗어나거나 날아서 피할 수 있게 했다.

## 2026-11-18 17:17
- **요청 요약:** 학생 시야 안에서 학생이 쫓아내기 공격을 쓰고, 맞으면 구구가 튕겨 나가게 하기
- **수정한 파일:** js/objects/Npc.js, js/objects/Gugu.js, js/scenes/StageScene.js, spec.md
- **판단 근거:** 사용 조건 · 맞은 뒤 · 발각 규칙을 물어 정했고(시야 안 + 60px, 2초 대기, 밀려나기만, 발각 규칙 유지), 총장님에게는 넣지 않았다.

## 2026-11-18 17:25
- **요청 요약:** 다음 작업 — '구구' 울음소리로 학생 시선 끌기 (Q, 200px 안 학생이 2초 동안 소리 난 곳을 봄, 5초 대기, "구구!" 말풍선, 총장님 제외)
- **수정한 파일:** js/objects/Gugu.js, js/objects/Npc.js, js/scenes/StageScene.js, spec.md, task.md
- **판단 근거:** 제안한 값을 사용자가 고른 대로 spec.md에 먼저 적었고, 쫓아내기처럼 addNpc로 놓은 학생만 반응하게 했다. 학생이 구구를 직접 보고 있으면 울음소리보다 구구를 따라 보는 쪽을 먼저 한다.

## 2026-11-18 17:35
- **요청 요약:** 경계 게이지 — 스태미나 막대 아래에, 쓰는 스테이지 화면에서만 보이게 하고 나머지는 알아서
- **수정한 파일:** js/ui/Hud.js, js/scenes/StageScene.js, js/scenes/Stage10Scene.js, spec.md, design.md, task.md
- **판단 근거:** 지금 빗자루 · 서류 뭉치가 있는 곳은 Stage 10뿐이라 거기서만 켰고, spec.md 3장의 "게이지가 가득 찬 상태에서 서류 뭉치에 닿으면 발각"을 따라 Stage 10 세부를 그에 맞게 고쳤다. 수치는 앞서 제안한 값(최대 100, +25/초, −10/초)을 썼다.

## 2026-11-18 17:50
- **요청 요약:** Stage 02 학생회관 만들기 (제안한 세부안 그대로), 빗자루 · 서류 뭉치 "덜 찼으면 튕겨 나가고 +40" 규칙을 Stage 10에도 적용, 순서 01 → 02 → 10
- **수정한 파일:** js/scenes/Stage02Scene.js(새 파일), js/objects/Janitor.js(새 파일), js/scenes/StageScene.js, js/scenes/Stage10Scene.js, js/scenes/Stage01Scene.js, js/main.js, spec.md, design.md, task.md
- **판단 근거:** 빗자루와 서류 뭉치가 같은 규칙을 쓰도록 StageScene에 공용 hitByHazard를 두었고, 미화원은 design.md의 '그 밖의 NPC' 모습을 그대로 썼다. 칠판은 오른쪽 위 UI와 겹쳐서 게시판 오른쪽으로 옮겼다.

## 2026-11-18 18:00
- **요청 요약:** 시작 화면 꾸미기, 게임 제목을 "총장님의 새우깡을 훔쳐라!"로 변경, 게임 그래픽 꾸미기는 (가) design.md 규칙 안에서 — 시작 화면부터 진행
- **수정한 파일:** js/scenes/TitleScene.js, js/objects/Gugu.js, js/ui/style.js, index.html, spec.md, design.md
- **판단 근거:** 5가지 색 · 그라디언트 없음 규칙을 지키려고 화려함은 움직임(튀는 제목, 나는 구구, 떨어지는 새우깡, 깜빡이는 안내)으로 냈고, 구구 그림은 Gugu.drawLook으로 꺼내 시작 화면과 게임이 같은 모습을 쓰게 했다. 제목만 72px로 키우는 것은 design.md에 따로 적었다.

## 2026-11-18 18:08
- **요청 요약:** 시작 화면 부제 삭제, 글씨체를 아주 귀엽게 변경
- **수정한 파일:** js/scenes/TitleScene.js, js/ui/style.js, js/main.js, index.html, design.md
- **판단 근거:** 귀여운 한글 Google Fonts 중 굵게 쓸 수 있어 작은 글씨(16px)도 잘 읽히는 Gaegu 700을 골랐고, 모든 글씨가 style.js의 글꼴 하나를 쓰므로 게임 전체에 함께 적용했다.

## 2026-11-25 15:49
- **요청 요약:** 숨겨진 쪽지와 장소를 찾아가 쪼아 보는 장치(게시판 자세히 보기 등)로 단서를 다양하게 얻게 하고, 이야기(시작 · 스테이지 · 단서 · 엔딩 대사, 구구 가족사, 구구는 모르고 플레이어만 아는 총장님의 사연)를 넣기
- **수정한 파일:** js/data/story.js(새 파일), js/ui/DialogBox.js(새 파일), js/ui/InspectPanel.js(새 파일), js/scenes/StoryScene.js(새 파일), js/scenes/StageScene.js, js/scenes/Stage01Scene.js, js/scenes/Stage02Scene.js, js/scenes/Stage10Scene.js, js/scenes/TitleScene.js, js/scenes/EndingScene.js, js/main.js, spec.md, design.md, task.md
- **판단 근거:** "구구는 사람 글씨를 모르고 숫자 · 그림만 알아본다"는 장치로, 단서 창에는 사람이 쓴 글을 그대로 보여 주고 구구의 한마디는 빗나가게 했다. 비밀번호(3829, 1821)는 그대로 두고 얻는 방법만 바꿨으며, 긴 글을 읽는 동안 들키지 않도록 대사창 · 자세히 보기 창이 열려 있으면 게임을 멈추게 했다.

## 2026-11-25 16:03
- **요청 요약:** 단서에서 숫자를 바로 알려 주지 말고, 일기를 읽고 숫자를 추론하게 바꾸기 (방탈출 난이도 3 정도, 조금 생각하면 풀리게)
- **수정한 파일:** js/data/story.js, spec.md
- **판단 근거:** 찾는 장소와 비밀번호(3829, 1821)는 그대로 두고 글만 일기로 바꿨으며, 쪽마다 "잊지 말자"로 어떤 숫자를 볼지는 알려 주되 덧셈 · 곱셈 · 시각 계산을 한 번씩 거쳐야 답이 나오게 했다. 구구의 한마디와 수첩에서는 숫자 답을 뺐다.

## 2026-11-25 16:30
- **요청 요약:** 단서 종이를 종류별로 꾸미기 (신문은 비둘기 사진 + 속보, 일기는 일기장처럼), 계산 문제 대신 눈여겨보면 숫자가 보이는 방탈출식 문제와 따로 구하는 힌트로 바꾸기 (쓰레기통 힌트 · 일기 내용 · 소파 쪽지는 사용자가 준 문장 그대로)
- **수정한 파일:** js/ui/paperStyles.js(새 파일), js/ui/InspectPanel.js, js/data/story.js, js/scenes/Stage01Scene.js, spec.md, design.md
- **판단 근거:** Stage 01은 일기 첫 글자 세로 읽기(삼팔이구 → 3829)와 "머리를 위아래로" 힌트, Stage 02는 숫자 없는 시계 두 개와 "해가 진 뒤" 힌트(18 · 21 → 1821)로 문제와 힌트를 나눴다. 일기 한 줄이 줄바꿈되면 첫 글자가 흐트러지므로 창을 860px로 넓혀 한 줄에 한 문장이 들어가게 했다.

## 2026-11-25 16:56
- **요청 요약:** 벤치 · 쓰레기통을 비롯한 모든 물건을 단순 도형이 아닌 실제 모양으로 그리기, 뒤죽박죽인 글씨체를 모두 같게 하기
- **수정한 파일:** js/objects/props.js(새 파일), js/objects/Door.js, js/objects/Clue.js, js/scenes/StageScene.js, js/scenes/Stage01Scene.js, js/scenes/Stage02Scene.js, js/scenes/Stage10Scene.js, js/main.js, design.md
- **판단 근거:** 코드의 글꼴은 이미 Gaegu 하나였고 쓰는 기호도 모두 Gaegu에 있었다. 원인은 Google Fonts가 한글을 89조각으로 나눠 보내는데 첫 조각만 기다리고 시작해, 늦게 온 글자가 기본 글꼴로 굳어진 것이라 모든 조각을 받은 뒤 시작하게 했다. 물건은 충돌 판정은 그대로 두고 그림만 props.js로 모았다.

## 2026-11-25 17:05
- **요청 요약:** 글씨체를 더 읽기 쉬운 것으로 바꾸기, 바닥에 길을 만들고 실제 서울교대를 본뜬 디자인용 건물 세우기
- **수정한 파일:** index.html, js/ui/style.js, js/main.js, js/objects/campus.js(새 파일), js/scenes/Stage01Scene.js, spec.md, design.md
- **판단 근거:** 귀여운 느낌은 살리면서 손글씨보다 또렷한 Jua(주아체)를 골랐다. 건물은 서울교대 공식 캠퍼스맵 · 나무위키에서 확인한 정문(사향문) 주변 배치(왼쪽 미술2관 · 다솜채, 오른쪽 체육관)를 따랐다. 바깥 스테이지는 Stage 01뿐이라 Stage 01에만 넣었고, 학생 순찰 길 · 단서 · 키패드 자리는 피해서 놓았다.

## 2026-11-25 17:15
- **요청 요약:** 실내 스테이지(Stage 02 학생회관 동아리방, Stage 10 총장실)에도 바닥 만들기
- **수정한 파일:** js/objects/floors.js(새 파일), js/scenes/Stage02Scene.js, js/scenes/Stage10Scene.js, design.md
- **판단 근거:** 잔디색처럼 5가지 밖의 색을 쓰지 않으려고 마루는 크림 바탕에 회색 반투명 판자 줄로 그렸고, 러그 · 매트는 가구 아래와 출입문 · 창가에만 깔아 학생 시야와 빗자루 범위가 잘 보이게 했다.

## 2026-11-27 (Stage 03)
- **요청 요약:** Stage 03 인문관(강의실) 만들기 — 칠판 교육학 쪽지시험 빈칸 해독(5486), 학술정보관 열람실 패스, 쉬는 시간 복도 인파 (초안을 먼저 확인받고 진행)
- **수정한 파일:** js/scenes/Stage03Scene.js(새 파일), js/data/story.js, js/objects/props.js, js/ui/paperStyles.js, js/main.js, js/scenes/Stage02Scene.js, spec.md, task.md, design.md
- **판단 근거:** Stage 01 · 02와 같은 문제 → 답 정리 → 푸는 순서 힌트 구조로 난이도를 맞췄고, 칠판 · 일기장 종이 모양은 새로 만들지 않고 값 하나(arrowTo · heading)만 더해 다시 썼다. 복도 학생은 속도를 달리해 틈이 생겼다 사라지게 했다.

## 2026-11-27 (Stage 03 벽 · 키패드 중 학생 정지)
- **요청 요약:** Stage 03 강의실 · 복도 사이 벽을 앞문 · 뒷문 외에는 통과하지 못하게 하기, 키패드를 푸는 동안 학생들이 멈춰 있게 하기 (모든 스테이지)
- **수정한 파일:** js/scenes/Stage03Scene.js, js/objects/Npc.js, js/scenes/StageScene.js, spec.md
- **판단 근거:** 사용자 답에 따라 벽은 날아도 막히게(정적 충돌체), 키패드 중에는 학생 걸음만 멈추고 시야 감지 · 미화원은 그대로 두었다. 그림과 충돌이 같은 벽 조각 목록을 쓰게 해 어긋나지 않게 했다.

## 2026-11-27 (높이 있는 물건)
- **요청 요약:** 높이 있는 것(건물 · 책상 등)은 날기를 써야만 지나갈 수 있게 하기 (모든 스테이지)
- **수정한 파일:** js/scenes/StageScene.js, js/scenes/Stage01Scene.js, js/scenes/Stage02Scene.js, js/scenes/Stage03Scene.js, js/scenes/Stage10Scene.js, spec.md, design.md
- **판단 근거:** 사용자 답에 따라 건물 · 가구 전부를 막고, Stage 10 책상 착지가 되도록 물건 위에 내려앉으면 그 위를 걷다가 가장자리로 걸어 내려올 수 있게 했다. 충돌은 StageScene.addObstacle 하나로 모아 스테이지마다 물건 목록만 넘긴다.

## 2026-11-29 (Stage 04)
- **요청 요약:** 다음 스테이지(Stage 04 학술정보관) 만들기 — 청구기호 순서대로 책 밀어 넣기, 캠퍼스 환풍구 설계도, 사서 카트 · 정숙 게이지 (초안 확인 후, 책은 쪼아서 빈 칸에 밀어 넣기 · 정숙 게이지가 가득 차면 사서가 2초 동안 쳐다보기)
- **수정한 파일:** js/scenes/Stage04Scene.js(새 파일), js/objects/Librarian.js(새 파일), js/objects/props.js, js/data/story.js, js/scenes/StageScene.js, js/ui/Hud.js, js/main.js, js/scenes/Stage03Scene.js, spec.md, task.md, design.md
- **판단 근거:** 정숙 게이지와 카트는 새로 만들지 않고 경계 게이지 · 빗자루 규칙(hitByHazard)을 그대로 쓰고 이름표만 바꿨으며, 쪼면 왼쪽 빈 칸부터 차례로 꽂히게 해 칸을 고르는 조작 없이 순서만 고민하게 했다.

## 2026-11-29 (Stage 05)
- **요청 요약:** 다음 스테이지(Stage 05 자연과학관 실험실) 만들기 — UV 램프 스위치로 비커 속 형광 숫자 확인(2469), 마스터키 조각 A, 실험실 조교 시야각 (초안을 확인받고 그대로 진행)
- **수정한 파일:** js/scenes/Stage05Scene.js(새 파일), js/objects/staffLooks.js(새 파일), js/objects/props.js, js/ui/paperStyles.js, js/data/story.js, js/main.js, js/scenes/Stage04Scene.js, spec.md, task.md, design.md
- **판단 근거:** 조교는 새 클래스 없이 Npc의 시야 값(viewDistance · viewAngle)만 바꿔 썼고, UV 8초는 창이 열려 게임이 멈춘 동안 줄지 않도록 update에서 직접 세어 비커를 살펴보는 시간이 타이머를 깎지 않게 했다.

## 2026-11-29 (Stage 06)
- **요청 요약:** 다음 스테이지(Stage 06 음악관 & 미술관) 만들기 — 악보 계이름대로 바닥 건반 밟아 연주(솔 미 도 레 미), 마스터키 조각 B, 연습실 방음문 개폐 타이밍 (초안을 확인받고 그대로 진행)
- **수정한 파일:** js/scenes/Stage06Scene.js(새 파일), js/objects/SoundDoor.js(새 파일), js/objects/props.js, js/ui/paperStyles.js, js/data/story.js, js/main.js, js/scenes/Stage05Scene.js, spec.md, task.md, design.md
- **판단 근거:** 방음문은 출입문 그림과 Stage 03 칸막이 벽 방식을 그대로 쓰고 충돌체만 열고 닫았으며, 악보와 계이름 계단 힌트는 같은 'score' 종이 모양을 써서 두 그림을 맞대어 보면 계이름이 읽히게 했다.

## 2026-11-29 (Stage 07)
- **요청 요약:** 다음 스테이지(Stage 07 에듀웰센터 학생식당) 만들기 — 주방 접착제로 키 조각 결합, 배식대 은신, 대학본부 임시 출입증, 바닥 부스러기 포만감 함정 (초안을 확인받고 그대로 진행)
- **수정한 파일:** js/scenes/Stage07Scene.js(새 파일), js/objects/Gugu.js, js/scenes/StageScene.js, js/objects/props.js, js/objects/staffLooks.js, js/data/story.js, js/main.js, js/scenes/Stage06Scene.js, spec.md, task.md, design.md
- **판단 근거:** 숨기와 비행 불가는 구구에 플래그(hidden · cannotFly) 두 개만 더해 기존 시야 · 비행 처리에 끼워 넣었고, 체크포인트로 돌아갈 때 부스러기를 되살릴 수 있도록 StageScene에 onRespawn 자리를 하나 열었다.

## 2026-11-29 (Stage 08)
- **요청 요약:** 다음 스테이지(Stage 08 대학본부 1층 로비) 만들기 — 직원 가방에 올라타 스피드게이트 통과, 엘리베이터 / 비상계단 권한(3265), 로비 경비원 · 고정형 CCTV (초안을 확인받고 그대로 진행)
- **수정한 파일:** js/scenes/Stage08Scene.js(새 파일), js/objects/Cctv.js(새 파일), js/objects/staffLooks.js, js/objects/props.js, js/data/story.js, js/main.js, js/scenes/Stage07Scene.js, spec.md, task.md, design.md
- **판단 근거:** 가방에 올라탄 동안은 Stage 07의 숨기(hidden)를 그대로 써서 시야 처리를 새로 만들지 않았고, CCTV는 Npc를 상속해 따라 보기만 빼서 시야 표시 · 발각 규칙이 다른 NPC와 똑같이 동작하게 했다. 비밀번호는 Stage 01 안내판의 취임 연도와 이어 앞 스테이지 단서를 다시 떠올리게 했다.

## 2026-11-29 (Stage 09)
- **요청 요약:** 마지막으로 남은 스테이지(Stage 09 대학본부 3층 비서실) 만들기 — 파쇄기 메모 조각 + 탁상달력 대조로 총장실 전자도어락 비밀번호(0220), 회전형 CCTV · 비서 순찰 (초안을 확인받고 그대로 진행)
- **수정한 파일:** js/scenes/Stage09Scene.js(새 파일), js/objects/Cctv.js, js/objects/props.js, js/objects/staffLooks.js, js/ui/paperStyles.js, js/data/story.js, js/main.js, js/scenes/Stage08Scene.js, spec.md, task.md, design.md
- **판단 근거:** Stage 10은 이미 있어 '마지막 스테이지'를 아직 없던 Stage 09로 보았고, 회전형 CCTV는 Stage 08 CCTV에 sweep 값 하나만 더해 고정형과 같은 클래스를 쓰게 했다. 약속의 날(1999년 2월)은 Stage 04 대출 카드와 이어지게 정했다.

## 2026-11-30 (Stage 03 퍼즐 개편)
- **요청 요약:** Stage 03 문제를 숫자만 읽으면 풀리지 않게 바꾸기 — 장치를 숨기고 힌트는 "메모:" 형식의 수수께끼로, 문제 → 힌트 → 자물쇠 → 힌트 → 키패드 순서로 이어지게 하고 자물쇠를 모두 열어야 키패드 입력, 복도 학생 3명 줄이기 (초안 확인 후 메모 문구 · 노트 구성 · 발자국 경로 힌트 반영)
- **수정한 파일:** js/scenes/Stage03Scene.js, js/ui/DirectionLockPanel.js(새 파일), js/ui/KeypadPanel.js, js/scenes/StageScene.js, js/ui/paperStyles.js, js/objects/props.js, js/data/story.js, spec.md, task.md, design.md
- **판단 근거:** 서랍 숫자 자물쇠는 키패드 창을 자릿수만 정답 길이로 바꿔 다시 썼고, 배치도 발자국과 사물함 자물쇠 답은 같은 TRAIL 값에서 만들어 둘이 어긋나지 않게 했으며, 노트에서 뺀 콜버그 정보는 사물함 채점표로 옮겨 마지막 자물쇠를 열어야 키패드 답이 완성되게 했다.

## 2026-11-30 19:28 (Stage 03 방향 자물쇠 확인)
- **요청 요약:** Stage 03 사물함 방향 자물쇠가 방향키를 눌러도 안 열린다는 문의
- **수정한 파일:** 없음 (코드 확인만)
- **판단 근거:** 정답 계산(TRAIL → ↑←↓←)과 키 입력 처리가 숫자 키패드와 같은 방식으로 정상이라, 어떤 증상인지 확인한 뒤 고치기로 했다.

## 2026-11-30 19:35 (Stage 04 퍼즐 개편 초안)
- **요청 요약:** Stage 04도 Stage 03과 같은 원리(문제 → 힌트 → 자물쇠 → 힌트 → 최종 퍼즐, "메모:" 힌트, 답이 바로 보이지 않게)로 바꾸기
- **수정한 파일:** 없음 (초안 제안, 확인 대기)
- **판단 근거:** 명세(spec.md)를 바꾸는 큰 수정이라 AGENTS.md에 따라 초안을 먼저 보여 주고 허락을 받기로 했다.

## 2026-11-30 19:45 (Stage 04 퍼즐 개편)
- **요청 요약:** Stage 04를 Stage 03과 같은 단계형 퍼즐로 바꾸기 (초안 승인: 사서 메모 → 대출 카드 → PC 로그인 5991 → 청구기호 → 서랍 1348 → 표지 카드 → 책 정리, 자물쇠를 모두 열어야 책을 꽂을 수 있음)
- **수정한 파일:** js/scenes/Stage04Scene.js, js/data/story.js, spec.md, task.md
- **판단 근거:** 숫자 자물쇠 두 개는 Stage 03 교탁 서랍처럼 기존 키패드 창을 그대로 다시 썼고, 사서 데스크는 물건이 하나라 처음 쪼면 메모, 메모를 본 뒤로는 서랍 자물쇠가 열리게 했다.

## 2026-12-05 (플레이어 관점 피드백)
- **요청 요약:** 플레이어 입장에서 이해하기 힘든 부분 · 너무 쉬운 부분 · 너무 어려운 부분 · 조작을 알 수 없는 부분을 찾아 구체적으로 피드백하기
- **수정한 파일:** 없음 (코드를 따라가며 Stage 01~10 동선 점검, 피드백만 제시)
- **판단 근거:** 수정 요청이 아니라 피드백 요청이라 코드는 건드리지 않았고, 브라우저로 직접 플레이할 수 없어 장면 · 퍼즐 코드의 좌표와 규칙으로 실제 동선을 계산해 확인했다.

## 2026-12-05 (조작 안내 추가 · 울음소리 삭제)
- **요청 요약:** 피드백 1번(조작법 · 경계 게이지 안내)을 진행하고, '구구' 울음소리(Q) 기능은 삭제하기
- **수정한 파일:** js/data/story.js, js/objects/Gugu.js, js/scenes/StageScene.js, js/objects/Npc.js, js/scenes/Stage05Scene.js, js/scenes/Stage07Scene.js, js/scenes/Stage08Scene.js, js/scenes/Stage09Scene.js, spec.md, task.md
- **판단 근거:** 스테이지 시작 대사는 명세상 2~3마디라 조작법은 Stage 01 바로 앞 이야기 장면 끝에 두 마디로 넣었고, 경계 게이지는 Stage 02 기존 대사 한 줄에 덧붙여 대사 수를 지켰다. Npc.distract는 Stage 04 사서의 정숙 게이지 반응이 쓰므로 남기고 주석만 고쳤다.

## 2026-12-07 (화면 강조형 조작 안내 초안)
- **요청 요약:** 글로만 된 조작 안내 대신 Stage 01 화면의 물건을 하나씩 강조하며 설명, 새 기능은 그 기능이 처음 나오는 스테이지에서 설명, 키패드 사용법은 처음 쓸 때 한 번만, 특정 키로 조작법 다시 보기
- **수정한 파일:** 없음 (초안 제안, 확인 대기)
- **판단 근거:** 새 UI 모듈과 10개 스테이지 모두에 안내를 넣는 큰 수정이라 AGENTS.md에 따라 안내 순서 · 다시 보기 키 · 스테이지별 안내 항목을 먼저 보여 주고 허락을 받기로 했다.

## 2026-12-07 (화면 강조 조작 안내 — Stage 01)
- **요청 요약:** 초안 확인 — 다시 보기 키는 H, 한 번 본 안내는 처음부터 다시 해도 안 뜸, Stage 01 기본 안내 · 키패드 첫 사용 안내 · H 키를 먼저 만들기
- **수정한 파일:** js/ui/TutorialOverlay.js(새 파일), js/data/tutorial.js(새 파일), js/systems/tutorialSeen.js(새 파일), js/scenes/StageScene.js, js/scenes/Stage01Scene.js, js/ui/Hud.js, js/ui/KeypadPanel.js, js/data/story.js, spec.md, design.md, task.md
- **판단 근거:** 어두운 막에서 여러 물건 자리를 한꺼번에 뚫으려고 renderTexture의 erase를 썼고, 안내 대상은 이름으로 적고 StageScene이 화면 속 위치로 바꾸게 해 Stage 02~10 안내도 문구와 대상만 더하면 되게 했다. 헤드리스 Chrome으로 Stage 01을 돌려 안내 9칸 · H 다시 보기 · 키패드 안내(안내를 넘기는 Enter가 숫자를 누르지 않음)를 화면으로 확인했다.

## 2026-12-08 (화면 강조 조작 안내 — Stage 02~10, 키패드 안내 수정)
- **요청 요약:** 남은 스테이지의 새 기능 안내 만들기 / (작업 중 추가) 키패드 안내에 '이 스테이지의 마지막 문제'와 '맞힌 뒤 출입문까지 가야 다음 스테이지'를 넣고, '입력 중 학생 시야' 설명은 빼기
- **수정한 파일:** js/data/tutorial.js, js/scenes/StageScene.js, js/scenes/Stage02Scene.js ~ Stage10Scene.js, js/ui/Hud.js, js/ui/DirectionLockPanel.js, js/ui/TimingPanel.js, js/data/story.js, spec.md, task.md
- **판단 근거:** 창 첫 사용 안내는 watchFirstUse 하나로 키패드 · 방향 자물쇠 · 타이밍 창에 똑같이 붙여 안내를 넘기는 Enter가 창 입력이 되지 않게 했고, 움직이는 NPC는 안내를 열 때의 위치를 강조하도록 대상을 함수로 받게 했다. 시작 대사 속 괄호 조작 설명은 안내로 옮겨 겹치지 않게 했다. 헤드리스 Chrome으로 Stage 02~10 안내, 방향 자물쇠 · 새우깡 창 안내, Stage 02의 H 다시 보기를 화면으로 확인했다.

## 2026-12-08 — 글 줄이기 (1 · 2 · 3번)
- 요청 요약: 글이 많아 읽기 싫다는 피드백에 대해 제안한 1(시작 대사 한 줄 + Esc 건너뛰기) · 2(안내를 필요한 때 한 칸씩) · 3(안내 문장 한 줄) 진행
- 수정한 파일: js/data/story.js, js/data/tutorial.js, js/scenes/StageScene.js, js/scenes/Stage01Scene.js, js/scenes/Stage10Scene.js, js/ui/DialogBox.js, js/ui/TutorialOverlay.js, spec.md, design.md, task.md
- 판단 근거: 안내 문구에 조건(when)만 붙여 기존 화면 강조 장치를 그대로 쓰면, 수정 범위를 작게 유지하면서 한 번에 읽는 글을 1~2칸으로 줄일 수 있다.

## 2026-12-08 — 말풍선 · 그림 단서 · 키패드 대신 다른 문제 · 달리기 구간 (4 · 5 · 6 · 7번)
- 요청 요약: 반복되는 패턴을 깨기 위해 제안한 4(멈추지 않는 말풍선: 위험할 때 · 혼잣말) · 5(Stage 05 · 08 · 09 그림 단서) · 6(Stage 05 비커 순서 · Stage 08 엘리베이터 버튼) · 7(Stage 09 문 닫히기 전 돌진) 진행
- 수정한 파일: js/ui/SpeechBubble.js(새 파일), js/ui/paperStyles.js, js/data/story.js, js/data/tutorial.js, js/objects/Gugu.js, js/objects/Door.js, js/scenes/StageScene.js, js/scenes/Stage05Scene.js, js/scenes/Stage08Scene.js, js/scenes/Stage09Scene.js, spec.md, design.md, task.md
- 판단 근거: 기존 단서 내용과 정답(온도 순서 · 3265 · 0220)은 그대로 두고 보여 주는 방식과 입력 방식만 바꿔, 퍼즐 이야기의 흐름을 해치지 않으면서 읽을 글과 키패드 반복을 줄였다.

## 2026-12-08 — 시작 화면 부제 · 날기 게이지 · Stage 01 길과 이름표
- 요청 요약: 시작 화면 부제 "방탈출 게임", 스태미나 → '날기' (2초 비행, 다 쓰면 1초 동안 못 남, 강화 효과 없앰), Stage 01 이름표 정리 · 이름 '정문' · 아래 건물 '도서관' · 날지 않으면 길로만 걷기 (길 밖에는 못 내려앉음)
- 수정한 파일: js/scenes/TitleScene.js, js/objects/Gugu.js, js/ui/Hud.js, js/data/tutorial.js, js/objects/campus.js, js/scenes/Stage01Scene.js, js/scenes/StageScene.js, spec.md, design.md, task.md
- 판단 근거: 회복 방식 · 강화 보상 · 길 밖 착지는 해석이 갈려 먼저 물어보고, 길로만 걷기는 다른 스테이지에서도 쓸 수 있게 StageScene의 walkAreas 선택 기능으로 두되 지금은 Stage 01에서만 켰다.

## 2026-12-08 — Stage 01 건물 위 가장자리 막기
- 요청 요약: 날아서 건물 위에 내려앉은 뒤 걸으면 길로 옮겨지지 않고, 건물 테두리 바깥은 막히게
- 수정한 파일: js/scenes/StageScene.js, spec.md
- 판단 근거: 길로만 걷는 스테이지에서만, 가구 위에서 길이 아닌 곳으로 걸어 나가려 하면 가구 사각형 안으로 붙잡아 두어 가장자리를 따라 미끄러지게 했다 (길과 맞닿은 가장자리는 그대로 내려갈 수 있다).

## 2026-12-08 — Stage 03 칠판 포스트잇 · Stage 04 정숙 게이지 속도
- 요청 요약: Stage 03 칠판 메모를 포스트잇에 따로 쓴 것처럼, Stage 04 정숙 게이지가 날기(2초)보다 빨리 차게 (난이도 상승)
- 수정한 파일: js/data/story.js, js/ui/paperStyles.js, js/scenes/StageScene.js, js/scenes/Stage04Scene.js, spec.md, design.md, task.md
- 판단 근거: 날기가 2초로 줄어 1초에 25로는 게이지가 가득 찰 수 없어서, 스테이지마다 차는 속도(alertRise)를 정할 수 있게 하고 Stage 04만 1초에 70(약 1.4초)으로 올렸다.

## 2026-12-08 — 글꼴을 Do Hyeon으로
- 요청 요약: 게임 전체 글꼴을 Jua에서 Do Hyeon으로 바꾸기
- 수정한 파일: index.html, js/ui/style.js, design.md
- 판단 근거: 글꼴은 index.html의 Google Fonts 링크와 style.js의 FONT_FAMILY 두 곳에서만 정하므로 그 두 곳과 design.md만 바꿨다.

## 2026-12-08 — 칠판 글씨 Poor Story · 메모 Gaegu
- 요청 요약: 칠판 글씨는 Poor Story, 메모(칠판 포스트잇)는 Gaegu로
- 수정한 파일: index.html, js/main.js, js/ui/style.js, js/ui/paperStyles.js, design.md
- 판단 근거: 칠판 모양(chalk) 단서 창 전부(Stage 02 · 03 · 06 칠판)의 글씨와 Stage 03 포스트잇만 바꾸고, 캔버스 글씨가 기본 글꼴로 남지 않게 세 글꼴을 모두 미리 불러온 뒤 시작한다.

## 2026-12-08 — 시작 화면을 일러스트로
- 요청 요약: 보내 준 일러스트를 시작 화면으로 쓰고 구구는 앞뒤로, 제목은 위아래로 흔들고 시작 문구도 움직이게, 제미나이 워터마크는 지우기. 일러스트를 게임 어디에서나 쓸 수 있게 하기
- 수정한 파일: js/scenes/TitleScene.js, assets/title/title_bg.png · title_gugu.png · title_logo.png (새 파일), design.md, spec.md, task.md
- 판단 근거: 배경 · 구구 · 제목을 따로 떼어 내야 각각 움직일 수 있어 세 장으로 나눴고, 워터마크는 투명도를 되돌려 지웠으며, design.md에 '일러스트 그림' 규칙(어디서나 사용 가능, 코드로 그린 요소는 기존 규칙 유지)을 새로 넣었다.

## 2026-12-08 16:27 — 디자인 통일 1단계: 색 · 글꼴
- 요청 요약: 모든 디자인을 시작 화면 일러스트 느낌으로 통일, 제목 그림 같은 글꼴 적용, 그래픽도 제목 글씨에 어울리게 (단계별 진행 중 1단계: design.md · 색 · 글꼴)
- 수정한 파일: design.md, js/ui/style.js, index.html, css/style.css, js/main.js, js/objects/Gugu.js, js/scenes/StoryScene.js
- 판단 근거: 제목 그림의 11자만으로는 한글 글꼴을 만들 수 없어 사용자가 고른 A안(닮은 무료 도트 글꼴 DNF Bit Bit, 작은 글씨는 Galmuri11)으로 하고, 코드 235곳이 색 이름을 쓰므로 이름은 두고 style.js 값만 일러스트 팔레트로 바꿨다 (구구만 비둘기 회색을 따로 둠).

## 2026-12-08 16:45 — 디자인 통일 2단계: UI 틀
- 요청 요약: 창 · 버튼 · 대사창 · 수첩 같은 UI를 시작 화면 일러스트 · 제목 글씨 느낌(나무 테 · 도트)으로
- 수정한 파일: js/ui/frame.js (새 파일), js/ui/style.js, js/ui/button.js, js/ui/Popup.js, js/ui/DialogBox.js, js/ui/InspectPanel.js, js/ui/NotebookPanel.js, js/ui/KeypadPanel.js, js/ui/DirectionLockPanel.js, js/ui/TimingPanel.js, js/ui/Hud.js, js/ui/SpeechBubble.js, js/ui/TutorialOverlay.js, js/scenes/TitleScene.js, js/scenes/EndingScene.js, js/scenes/StageScene.js, design.md
- 판단 근거: 창마다 따로 그리던 둥근 사각형을 frame.js의 나무 창 · 도트 칸 · 도트 막대 세 가지로 모아 모든 UI가 같은 모양이 되게 했고, 나무색 칸 위 짙은 갈색 글씨는 잘 안 읽혀 키패드 · 자물쇠 칸은 크림으로 바꿨다.

## 2026-12-08 17:05 — 디자인 통일 3단계(앞부분): 캐릭터 도트 · 칠판 글꼴
- 요청 요약: 구구 · NPC를 제목 글씨에 어울리는 도트 느낌으로, 칠판 · 메모 글씨도 도트 글꼴로
- 수정한 파일: js/objects/pixelArt.js (새 파일), js/objects/Gugu.js, js/objects/studentLooks.js, js/objects/staffLooks.js, js/objects/President.js, js/objects/Npc.js, js/ui/style.js, js/main.js, index.html, design.md
- 판단 근거: 캐릭터마다 픽셀 지도를 새로 그리지 않고 기존 도형 좌표를 2px 칸에 맞춰 칠하는 도우미를 만들어 모양은 그대로 두고 도트로만 바꿨으며, 모든 NPC가 같은 겉모습 경로를 쓰게 해 쓰지 않게 된 눈(eye) 원을 없앴다. 칠판 · 메모는 Galmuri11로 바꾸고 Google Fonts 불러오기를 뺐다.

## 2026-12-08 17:30 — 디자인 통일 3단계(뒷부분): 가구 · 바닥 · 단서 종이 도트, 색 제한 규칙 삭제
- 요청 요약: 가구 · 바닥을 도트 느낌으로, 단서 종이는 테두리 · 모서리만 도트로, "5가지 색만 쓴다" 명세 삭제
- 수정한 파일: js/objects/pixelArt.js, js/objects/props.js, js/objects/floors.js, js/objects/campus.js, js/ui/paperStyles.js, design.md
- 판단 근거: 물건 그림 대부분이 box · dot 두 도우미를 거치므로 그 둘을 계단 모서리 · 도트 원으로 바꾸고 남은 곡선 몇 곳만 고쳐 40여 개 물건 함수를 다시 쓰지 않았다. 색 제한은 design.md의 '6가지' 표기와 '하지 않을 것'의 색 항목만 지우고 기본 색 표는 남겼다. 단서 종이의 비둘기 사진이 나무색으로 바뀌던 것도 비둘기 회색으로 고쳤다.

## 2026-12-08 18:10 — 다채로운 색 · Stage 01 잔디와 구불구불한 길 · 위쪽 배너
- 요청 요약: 따뜻한 느낌을 지키며 색을 다채롭게, 길 그림은 살짝 구불구불하게(걷는 경계는 그대로) · 길 밖에 잔디 · 고양이 꾸밈, 스테이지 이름을 네모 칸으로 뚜렷하게, 스테이지 이름 · 날기 · 버튼을 배너 하나로 모아 게임 화면 위에
- 수정한 파일: js/ui/style.js, js/ui/topBanner.js (새 파일), js/ui/Hud.js, js/ui/NotebookPanel.js, js/scenes/StageScene.js, js/scenes/Stage01Scene.js, js/objects/campus.js, js/objects/studentLooks.js, js/objects/floors.js, js/objects/props.js, design.md, spec.md
- 판단 근거: 길은 walkAreas 사각형을 건드리지 않고 그릴 때만 좌표를 사인파로 살짝 흔들어 판정과 그림을 분리했고, 꾸밈은 정해진 난수로 길 · 건물 · 물건을 피해 흩뿌렸다. 배너는 깊이 89로 게임 오브젝트(50 이하) 위 · 창들(100 이상) 아래에 두었다. 화면 줌인 요청은 카메라 구조 전체가 바뀌어 먼저 묻기로 했다.

## 2026-12-08 18:40 — 플레이 화면 줌인 · 구구 따라가기
- 요청 요약: 게임 중 화면을 조금 확대해 보여 주고, 구구가 움직이면 다음 화면이 보이게
- 수정한 파일: js/scenes/StageScene.js, js/ui/TutorialOverlay.js, js/ui/Hud.js, js/ui/KeypadPanel.js, js/ui/DirectionLockPanel.js, js/ui/TimingPanel.js, js/ui/SpeechBubble.js, design.md
- 판단 근거: 카메라를 게임용(배너 아래 칸, 1.5배, 구구 따라가기)과 UI용(확대 없음) 둘로 나누고 깊이 89를 기준으로 매 프레임 나눠 그려, 스테이지 파일을 고치지 않고 모든 스테이지에 적용했다. 게임 카메라 칸이 배너 아래에서 시작하므로 Stage 09 CCTV는 옮기지 않아도 가려지지 않는다. 조작 안내는 칸마다 대상을 화면 좌표로 바꾸고 화면 밖 물건이면 카메라를 옮긴다.

## 2026-12-08 18:55 — 키패드 숫자 바로 입력 · Esc 닫기, 소파 밑 쪽지 줄바꿈
- 요청 요약: 모든 키패드에서 숫자 키로 바로 입력하고 Esc로 닫기, 그에 맞게 안내 문구 바꾸기 / 소파 밑 쪽지를 "흠.."부터 줄바꿈
- 수정한 파일: js/ui/KeypadPanel.js, js/data/tutorial.js, js/data/story.js, spec.md
- 판단 근거: 숫자 자물쇠 · 로그인도 같은 KeypadPanel을 쓰므로 한 곳만 고쳐 모두 적용했고, 숫자 키를 누르면 커서도 그 칸으로 옮겨 방향키 방식과 섞어 써도 어색하지 않게 했다. 소파 밑 쪽지는 Stage 02 단서라 그것을 고쳤다.

## 2026-12-08 19:05 — 키패드 Backspace로 지우기
- 요청 요약: 키패드에서 Backspace를 누르면 입력한 숫자가 지워지게
- 수정한 파일: js/ui/KeypadPanel.js, spec.md
- 판단 근거: 숫자패드에는 Backspace 키가 없어 키보드의 Backspace로 마지막 숫자 하나씩 지우게 했고, 창 아래 안내 문구에도 넣었다.

## 2026-12-08 19:20 — 단서 창 구구 배너
- 요청 요약: 단서를 찾을 때 구구의 한마디를 화면 아래 배너에 따로, 왼쪽에 구구 일러스트, "Enter로 닫기"도 배너에
- 수정한 파일: js/ui/InspectPanel.js, js/scenes/StageScene.js, design.md, spec.md
- 판단 근거: 한마디가 빠진 만큼 종이 창 높이를 줄여 배너 위 남은 칸 가운데에 두었고, 일러스트는 시작 화면의 구구 그림을 그대로 쓰되 ?stage=로 바로 시작해도 보이게 스테이지에서도 불러오게 했다.

## 2026-12-08 19:30 — Stage 02 소파 쪽지는 칠판을 본 뒤에만
- 요청 요약: Stage 02에서 칠판을 확인하기 전에는 소파를 쪼아도 단서가 나오지 않게
- 수정한 파일: js/scenes/Stage02Scene.js, js/data/story.js, spec.md
- 판단 근거: '칠판을 봤다'는 수첩에 칠판 낙서가 저장됐는지로 판단해 따로 상태를 두지 않았고(체크포인트로 돌아가도 유지), 그 전에는 쪼았다는 반응이 있도록 구구 말풍선 한마디를 띄운다.

## 2026-12-08 19:40 — Stage 02 칠판 확인 뒤 소파 쪽지 그림
- 요청 요약: 칠판을 확인한 뒤 소파에 쪽지 같은 것이 보여 단서가 생겼음을 알 수 있게
- 수정한 파일: js/scenes/Stage02Scene.js, spec.md, design.md
- 판단 근거: 새 그림을 만들지 않고 바닥 단서용 노란 쪽지 그림(drawPaperScrap)을 소파 아래 가장자리에 두고 흔들어 눈에 띄게 했으며, 쪽지를 꺼내면 지운다.

## 2026-12-08 19:55 — 물건 · 공간 이름표 지우기
- 요청 요약: 건물 이름만 남기고 동아리 게시판 같은 이름표를 모두 지우기
- 수정한 파일: js/scenes/Stage01Scene.js ~ Stage10Scene.js, design.md
- 판단 근거: Stage 01 건물 이름판만 남기고 물건 · 공간 · 문 이름표를 모두 지웠다. 피아노 건반 계이름 · 엘리베이터 층 숫자 · 비커 온도 · 연주한 음 · '배불러!'는 퍼즐 · 상태 표시라 남겼다. 이름표만 쓰던 가구 목록의 이름 · 위치 값과 쓰지 않게 된 import도 지웠다.

## 2026-12-08 20:10 — 시작 대사 바꾸기 · 스테이지 넘어가기 안내 정리
- 요청 요약: 이야기 장면 대사를 새 문장으로 바꾸고 4 · 5번 삭제, "사람들 눈에 띄면"을 다른 색으로 강조, 마지막에 키패드 · 문 안내 대사를 넣고 기존 스테이지 넘어가기 안내 삭제
- 수정한 파일: js/data/story.js, js/ui/DialogBox.js, js/data/tutorial.js, js/scenes/StageScene.js, spec.md, design.md
- 판단 근거: 강조 색은 위험을 뜻하는 경고 빨강으로 하고, 대사 데이터에 [[ ]] 표시만 넣으면 대사창이 그 부분을 빨강으로 그리게 했다. 7번 대사가 키패드 · 문을 설명하므로 Stage 01 '출입문' 안내와 키패드 창의 '출입문' 안내를 지웠고, 그 안내만 쓰던 'exit' 대상과 keypads 목록도 지웠다.

## 2026-12-08 20:20 — 스테이지 넘어가기 안내를 Stage 01 키패드 · 문 강조로
- 요청 요약: "다음 스테이지로 넘어가려면…" 대사를 Stage 01에 들어간 뒤 키패드 · 문을 강조하며 알려 주고, 그 바로 다음 대사(Stage 01 시작 대사) 삭제
- 수정한 파일: js/data/story.js, js/data/tutorial.js, js/scenes/StageScene.js, spec.md
- 판단 근거: 이야기 장면에서 그 대사를 빼고 Stage 01 기본 안내 맨 앞 칸(시작 조건, 키패드 · 출입문 강조)으로 옮겼으며, 이야기 장면 바로 다음에 나오던 Stage 01 시작 대사("정문 키패드 숫자 4개가…")를 지웠다. 강조 대상 'exit'(키패드 + 출입문)를 다시 살렸다.

## 2026-12-08 20:35 — Stage 01 신문 조각 · 보상 문구
- 요청 요약: 신문 조각 제목 · 기사를 '수상한 비둘기 일기장 습격'으로(자연스럽게), 사진 아래 글을 '수상한 비둘기'로, 구구의 한마디 변경, 클리어 후 '획득: 날기 기초 강화' 삭제
- 수정한 파일: js/data/story.js, js/ui/paperStyles.js, js/scenes/Stage01Scene.js, js/scenes/StageScene.js, spec.md
- 판단 근거: 사진 아래 글은 Stage 08 학보도 같은 신문 그림을 쓰므로 단서마다 photoCaption으로 바꿀 수 있게 하고 기본값은 그대로 두었다. 보상 문구를 없애려고 Stage 01 보상 아이템 자체를 빼고, 아이템이 없는 클리어 화면은 설명 줄을 비우게 했다 (아이템이 없는 스테이지는 Stage 01뿐이다).

## 2026-12-08 20:40 — 설명 줄 없는 클리어 화면 제목 가운데로
- 요청 요약: Stage 01 클리어 화면의 제목을 가운데로 옮기기
- 수정한 파일: js/ui/Popup.js
- 판단 근거: Stage 01은 '획득' 줄이 비어 제목 아래가 휑하므로, 설명 줄이 없을 때만 제목을 창 위쪽 끝과 버튼 사이 가운데로 내렸다 (다른 스테이지 클리어 · 발각 화면은 그대로).

## 2026-12-08 21:00 — Stage 02 첫 대사 · Stage 03 포스트잇 · 구구 침묵
- 요청 요약: Stage 02 첫 대사 바꾸기, Stage 03 필기 노트 · 채점표 메모를 포스트잇으로 따로 붙이고 문구 바꾸기, '쉬는 시간에 정리' 날짜 줄 삭제, 칠판 · 배치도 · 채점표에서 구구 한마디 없애기, 사물함 자물쇠 '틀리면?' 안내 삭제
- 수정한 파일: js/data/story.js, js/data/tutorial.js, js/ui/paperStyles.js, js/ui/InspectPanel.js, spec.md, design.md
- 판단 근거: 일기장 종이가 노란색이라 포스트잇은 산호 분홍으로 구분했고, 한마디가 없을 때 구구 배너를 통째로 숨기면 "Enter로 닫기"까지 사라지므로 구구 그림 · 이름표 · 말만 숨겼다.

## 2026-12-08 21:15 — Stage 01 기본 안내 한 번에
- 요청 요약: Stage 01에서는 쓰는 기능 안내를 조건 없이 시작하자마자 한 번에 모두 보여 주기 (Stage 02부터는 지금처럼 처음 쓸 때)
- 수정한 파일: js/data/tutorial.js, spec.md
- 판단 근거: 기본 안내 8칸의 when을 모두 'start'로 바꾸면 기존 조건 처리 코드를 건드리지 않고 시작 직후 한 묶음으로 이어서 뜬다. 키패드 창 안내는 창이 열려 있어야 강조할 수 있어 첫 사용 때 그대로 둔다.

## 2026-12-08 21:30 — Stage 02 구구 말 삭제 · 자물쇠 안내 삭제 · 구구 배너 숨기기
- 요청 요약: Stage 02 게시판 · 칠판 · 소파 밑 쪽지에서 구구 말 삭제, Stage 03 "자물쇠 두 개를 열어야 키패드가 눌려" 안내 삭제, 구구 말이 없는 단서는 구구 배너까지 통째로 숨기기
- 수정한 파일: js/data/story.js, js/data/tutorial.js, js/ui/InspectPanel.js, js/scenes/Stage03Scene.js, spec.md, design.md
- 판단 근거: 한마디가 빈 단서는 구구 배너 전체를 띄우지 않게 바꿨고(Enter로 닫기는 그대로 동작), 안내 칸을 지우며 쓰이지 않게 된 Stage 03 'locks' 강조 대상도 함께 지웠다.

## 2026-12-08 21:40 — 구구 말 없는 단서 창 화면 가운데로
- 요청 요약: 구구 말이 없는 단서(Stage 02 게시판 등)는 자세히 보기 창을 화면 가운데로 옮기기
- 수정한 파일: js/ui/InspectPanel.js, design.md
- 판단 근거: 한마디 유무로 창의 세로 위치만 바꾸고, 뒤를 어둡게 하는 막은 위치에 맞춰 다시 맞춰 화면 전체를 덮게 했다.

## 2026-12-08 21:45 — 키패드 안내 '틀리면?' 칸 삭제
- 요청 요약: 숫자 입력 창(키패드) 안내의 두 번째 칸 "틀리면 처음부터 다시. 그만두려면 Esc." 삭제
- 수정한 파일: js/data/tutorial.js, spec.md
- 판단 근거: 앞서 '사물함 자물쇠 틀리면?'을 방향 자물쇠 안내로 읽었으나 키패드 안내를 뜻한 것이어서 키패드 칸을 지웠다.

## 2026-12-08 22:00 — Stage 04 도서관 단서 종이 손보기
- 요청 요약: 장소 이름을 '도서관'으로, 사서 메모 · 검색 결과 · 표지 카드의 메모를 포스트잇으로 (문구 '아 뭐야! 거꾸로 적었네?' · '번호순으로 정리 부탁해요~'), 대출 카드 · 표지 카드 구구 말 삭제, 대출 카드 '학술정보관' 글씨 삭제와 대출 카드 모양 종이, 검색 결과 '(꼭대기 칸)' 삭제와 컴퓨터 화면 모양, 표지는 도형 기호만
- 수정한 파일: js/data/story.js, js/ui/paperStyles.js, js/scenes/Stage04Scene.js, spec.md, design.md
- 판단 근거: 포스트잇 그리기를 postit() 하나로 묶어 일기장 · 쪽지 · 안내판 · 컴퓨터 화면이 함께 쓰게 했고, 대출 카드와 검색 화면은 새 종이 종류(loanCard · screen)로 만들었다. Stage 03 보상 '학술정보관 열람실 패스'는 장소 이름이 아니라서 그대로 두었다.

## 2026-12-08 22:10 — 열람실 패스 이름 · Stage 04 구구 말 모두 삭제
- 요청 요약: Stage 03 보상을 '도서관 열람실 패스'로 바꾸고, Stage 04 사서 메모 · 검색 결과에서도 구구 말 삭제
- 수정한 파일: js/data/story.js, js/scenes/Stage03Scene.js, spec.md
- 판단 근거: 앞 답변에서 물은 두 가지에 사용자가 모두 동의했다.

## 2026-12-08 22:40 — Stage 05~08 대사 · 안내 · 그림 정리
- 요청 요약: Stage 05 시작 대사 · 실험 노트 구구 말 · UV 램프 안내 삭제, 눈송이 파랑 / Stage 06 시작 대사 변경, 방음문 · 건반 안내를 "날기 버튼을 이용해보자!" 하나로, 건반 글씨 · 악보 구구 말 · 악보 아래 설명 삭제 / Stage 07 시작 대사 변경, 안내 모두 삭제, 조리대 위 깨진 열쇠(쪼면 붙고 한 번 더 쪼면 얻기), 게시판 구구 말 · 그릇 줄 삭제와 '— 조리실장' 줄바꿈 / Stage 08 시작 대사 변경, 안내는 가방 타기만, 날아서 게이트를 넘는 문제 수정, 엘리베이터 문 모양과 쪼면 나타나는 도트 버튼판, 내선 번호 하얀 메모지 손글씨 · 커피 얼룩 그림, 근무일지 전화기 아이콘 · ①②③④ 삭제, 학보 구구 말 · 사진 글 변경
- 수정한 파일: js/data/story.js, js/data/tutorial.js, js/ui/style.js, js/ui/paperStyles.js, js/objects/props.js, js/objects/Door.js, js/scenes/StageScene.js, js/scenes/Stage05Scene.js, js/scenes/Stage06Scene.js, js/scenes/Stage07Scene.js, js/scenes/Stage08Scene.js, spec.md, design.md
- 판단 근거: 게이트 충돌 코드만으로는 날아서 넘는 원인을 찾지 못해, 가방에 타지 않은 채 반대쪽으로 넘어가면 원래 쪽 게이트 앞으로 되돌리는 방어를 더했다. 문 모양은 Door에 그리기 함수를 넘기게 해 다른 스테이지 문은 그대로 두었다.

## 2026-12-08 23:00 — 날아서 벽 통과 버그 · Stage 05 보고서 · Stage 06 계이름
- 요청 요약: Stage 03 · 06에서 날면 벽이 통과되는 문제 수정, Stage 05 화이트보드를 실험 보고서 종이로, 비커 · 조교 안내 삭제, Stage 06 건반 계이름 다시 쓰기
- 수정한 파일: js/objects/Gugu.js, js/ui/paperStyles.js, js/data/story.js, js/data/tutorial.js, js/scenes/Stage05Scene.js, js/scenes/Stage06Scene.js, spec.md, design.md
- 판단 근거: 날 때 충돌 원까지 1.3배로 키워 벽에 붙은 채 날면 몸체가 벽 안으로 파고들어 물리 엔진이 밀어내지 못했다. 그림만 키우게 바꿔 Stage 03 · 06 벽과 Stage 08 게이트가 함께 고쳐진다.

## 2026-12-08 23:10 — 안내 메시지 겹침 방지
- 요청 요약: 왼쪽 위 획득 · 안내 글씨가 연속으로 뜰 때 겹치지 않게, 앞 글씨를 바로 지우고 새 글씨 띄우기
- 수정한 파일: js/scenes/StageScene.js, design.md
- 판단 근거: 모든 획득 · 안내 글씨가 showMessage 하나로 뜨므로, 거기서 떠 있는 글씨와 그 사라짐 타이머를 함께 지우고 새 글씨를 띄웠다.

## 2026-12-08 23:20 — 딸깍 효과음
- 요청 요약: 게임 시작, 조작법, 대사 · 설명 넘기기 · 닫기, 수첩 열기, 스테이지 넘어가기 등에 쓸 효과음 하나 만들기
- 수정한 파일: js/systems/sfx.js(새 파일), js/ui/DialogBox.js, js/ui/TutorialOverlay.js, js/ui/InspectPanel.js, js/ui/NotebookPanel.js, js/ui/Popup.js, js/scenes/TitleScene.js, js/scenes/EndingScene.js, js/scenes/StageScene.js, spec.md, design.md
- 판단 근거: npm · 소리 파일 없이 Web Audio로 짧은 네모파 소리를 만들고, 버튼과 키가 함께 부르는 동작 함수 안에서 울려 한 번 누를 때 두 번 나지 않게 했다.

## 2026-12-08 23:25 — 구구의 말 창 효과음 빼기
- 요청 요약: 단서와 함께 뜨는 구구의 말에서는 효과음 빼기
- 수정한 파일: js/ui/InspectPanel.js, spec.md
- 판단 근거: 구구 배너가 떠 있는 자세히 보기 창을 닫을 때만 소리를 내지 않고, 구구 말이 없는 단서 창은 그대로 딸깍 소리를 낸다.

## 2026-12-08 23:35 — CREDITS.md 만들기
- 요청 요약: assets 폴더의 이미지 · 소리를 파일 이름 · 쓰임 · 만든 방법 · 출처 · 라이선스 표로 정리하고, 모르는 칸은 [확인 필요]로
- 수정한 파일: CREDITS.md (새 파일)
- 판단 근거: assets에는 시작 화면 그림 3장뿐이라 그 셋을 표로 두고, 작업 기록에 남은 'Gemini 워터마크'만 만든 방법의 근거로 썼다. 세부 모델 · 라이선스는 기록이 없어 [확인 필요]로 남겼다. 게임에서 쓰는 효과음 · 글꼴은 assets 밖에 있어 따로 표를 두었다.

## 2026-12-08 23:50 — 배경음악 만들기
- 요청 요약: 장난스러운 코믹 방탈출용 배경음악 (보컬 없음, 120bpm)
- 수정한 파일: js/systems/bgm.js(새 파일), js/systems/audio.js(새 파일), js/systems/sfx.js, js/scenes/TitleScene.js, spec.md, CREDITS.md
- 판단 근거: 소리 파일 · 빌드 도구 없이 쓰려고 Web Audio로 다단조 8마디(짧게 끊는 멜로디 · 반음으로 미끄러지는 베이스 · 가벼운 북)를 예약 연주하게 했고, 브라우저가 입력 전 소리를 막으므로 시작 화면의 첫 입력에서 틀어 게임 끝까지 이어지게 했다. 효과음과 같은 오디오를 쓰도록 audio.js로 나눴다.

## 2026-12-09 00:05 — 배경음악 풍성하게 · 시작 화면부터 · 소리 버튼
- 요청 요약: 배경음악을 더 풍성하게, 시작 화면부터 틀기, 위 배너에 소리 끄기 · 켜기 버튼
- 수정한 파일: js/systems/bgm.js, js/systems/audio.js, js/systems/sfx.js, js/scenes/TitleScene.js, js/ui/Hud.js, spec.md, design.md
- 판단 근거: 멜로디 메아리 · 엇박 화음 · 후반 종소리 · 북 변화를 더해 겹을 늘렸고, 시작 화면이 열릴 때 틀되 브라우저가 막으면 첫 입력에 깨우게 했다. 모든 소리를 전체 음량 하나로 모아 소리 버튼이 배경음악과 효과음을 함께 끄고 켜며, 상태는 스테이지를 넘어가도 남는다.

## 2026-12-09 00:15 — 배경음악 돌림노래 느낌 없애기
- 요청 요약: 비슷한 소리가 여러 번 겹쳐 정신 사나우니, 같은 소리 되풀이 대신 어울리는 다른 느낌의 소리를 더하기
- 수정한 파일: js/systems/bgm.js, spec.md
- 판단 근거: 돌림노래처럼 들린 멜로디 메아리와 같은 화음을 다시 치던 엇박 화음 · 종소리를 빼고, 결이 다른 바탕 화음(둥근 톱니파 현악 느낌)과 우드블록, 원래 북만 남겼다.

## 2026-12-09 00:25 — 배경음악 베이스를 튜바 움-파로
- 요청 요약: 베이스가 안 어울려 옵션을 받고 '튜바 움-파'를 골랐다
- 수정한 파일: js/systems/bgm.js, spec.md
- 판단 근거: 박마다 옥타브를 오가던 바쁜 베이스를 1 · 3박의 밑음 · 5도 두 음으로 줄이고, 낮게 거른 세모파에 살짝 올라붙는 음높이와 부드러운 시작으로 튜바처럼 동글동글하게 만들었다. 움-파의 '파'는 이미 바탕 화음이 채우므로 더하지 않았다.

## 2026-12-09 00:30 — 배경음악 바탕 화음 빼기
- 요청 요약: 낮게 깔리는 소리가 화음도 안 맞고 어울리지 않는다
- 수정한 파일: js/systems/bgm.js, spec.md
- 판단 근거: 마디 내내 이어지는 바탕 화음(톱니파)이 멜로디의 반음 꾸밈음(예: 2마디 미, 4마디 도#)과 계속 부딪혀 어긋나게 들렸으므로 통째로 뺐다.

## 2026-12-09 00:40 — 배경음악 채우기 · 음 낮추기
- 요청 요약: 소리가 비어 들리니 어울리는 소리로 채우고, 음이 너무 높아 듣기 싫은 것 고치기
- 수정한 파일: js/systems/bgm.js, spec.md
- 판단 근거: 빈자리는 튜바 '움'에 짝이 되는 마림바 '파'(2 · 4박)로 채우되, 멜로디의 반음 꾸밈음과 부딪히지 않게 밑음 · 5도만 쳤다. 높은 소리는 멜로디를 한 옥타브 내리고 날카로운 배음을 깎았으며, 우드블록 · 칙 소리의 높이도 낮췄다.

## 2026-12-09 00:45 — 배경음악 먹히는 소리 고치기
- 요청 요약: 소리가 먹혀서 이상한 것만 고치기
- 수정한 파일: js/systems/bgm.js
- 판단 근거: 낮은 소리(튜바 · 쿵 · 마림바)가 같은 박에 몰려 서로 덮고, 멜로디는 높은 소리를 너무 깎아 그 아래에 묻혔다. 멜로디는 덜 깎고 조금 키웠고, 쿵은 작고 짧게, 튜바 · 마림바는 조금 줄였다. 음 높이 · 박자 · 악기 구성은 그대로 두었다.

## 2026-12-09 01:10 — Stage 06 · 09 · 10 대사 정리, 총장님 대화 · 회상 장면 · 엔딩
- 요청 요약: Stage 06 그림 코멘트 수정, Stage 09 시작 대사 · 단서 코멘트 · 안내 삭제, Stage 10 전체 화면 · 두 줄 시작 대사 · 안내 정리, 창문 탈출 뒤 배경음악 끄고 총장님과 말풍선 대화 → 회상 장면 4개 → "미션 성공!" 엔딩, 시작 화면에서 배경음악 다시 시작
- 수정한 파일: js/data/story.js, js/data/tutorial.js, js/scenes/StageScene.js, js/scenes/Stage09Scene.js, js/scenes/Stage10Scene.js, js/scenes/FlashbackScene.js(새 파일), js/scenes/EndingScene.js, js/main.js, js/systems/bgm.js, js/ui/SpeechBubble.js, spec.md, design.md
- 판단 근거: 사용자가 고른 B안(새우깡을 먹고 창문에 닿으면 성공)대로 탈출 순간을 대화의 시작점으로 삼고, 회상은 대사창 없이 말풍선만 쓰는 별도 장면으로 나눠 스테이지 코드와 섞이지 않게 했다.

## 2026-12-09 01:20 — Stage 01 조작법 · 수첩 안내 빼기
- 요청 요약: Stage 01 기본 안내에서 조작법(H) · 수첩(N) 설명 칸 삭제
- 수정한 파일: js/data/tutorial.js, js/scenes/StageScene.js, js/ui/Hud.js, spec.md
- 판단 근거: 두 칸만 지우고, 그 칸들만 쓰던 버튼 강조 코드(help · notebook 대상, Hud.buttonArea)도 함께 정리했다. H 키와 버튼 자체는 그대로 둔다.

## 2026-12-09 01:30 — 다음 스테이지로 넘어가면 수첩 비우기
- 요청 요약: 스테이지를 넘어가면 수첩 초기화
- 수정한 파일: js/scenes/StageScene.js, js/systems/notebook.js, spec.md
- 판단 근거: 모든 스테이지가 클리어 화면(clearStage)의 "다음 스테이지" 버튼을 거쳐 넘어가므로 그 한 곳에서 비웠다. 같은 스테이지 안의 발각 · 재시작 때는 그대로 남긴다.
