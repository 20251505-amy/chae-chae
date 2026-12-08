// '비둘기 발자국 수첩': 주운 단서가 자동으로 모인다.
// 같은 스테이지를 다시 시작해도(발각 · 체크포인트) 내용이 유지되도록 모듈 하나로 둔다. 다음 스테이지로 넘어가면 비운다.
export const notebook = {
  clues: [], // { id, name }

  add(clue) {
    if (this.has(clue.id)) return;
    this.clues.push(clue);
  },

  has(id) {
    return this.clues.some((c) => c.id === id);
  },

  // 다음 스테이지로 넘어갈 때와 처음부터 다시 할 때 비운다.
  reset() {
    this.clues = [];
  },
};
