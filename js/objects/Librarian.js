import Npc from './Npc.js';
import { drawCart } from './props.js';

// 사서. 학생처럼 정해진 길을 돌고 같은 시야로 감지하며, 구구를 보면 멈춰서 따라 본다.
// 겉모습은 design.md의 '그 밖의 NPC'(진남색 원 + 크림색 눈)이고, 바라보는 쪽 앞에 책 카트를 밀고 다닌다.
// 카트에 구구가 닿으면 onCartHit을 부른다 (날고 있어도 맞는다, 빗자루와 같은 규칙).
const CART_OFFSET = 34; // 사서 가운데에서 카트 가운데까지 (픽셀)
const CART_HIT_RANGE = 26; // 카트 가운데에서 이만큼 가까우면 부딪힌 것으로 본다
const HIT_COOLDOWN = 1000; // 한 번 부딪히면 이 시간(ms) 동안 다시 맞지 않는다

export default class Librarian extends Npc {
  // gugu: 카트에 부딪혔는지 볼 구구의 충돌 원
  constructor(scene, path, speed, gugu) {
    super(scene, path, speed);
    this.gugu = gugu;
    this.onCartHit = null; // 장면이 넣는다
    this.hitCooldown = 0;
    this.cart = scene.add.container(path[0].x, path[0].y, [drawCart(scene, CART_OFFSET, 0)]);
  }

  update(delta, target) {
    super.update(delta, target);
    this.hitCooldown = Math.max(0, this.hitCooldown - delta);
    this.cart.setPosition(this.sprite.x, this.sprite.y).setRotation(this.facing);

    const cx = this.sprite.x + Math.cos(this.facing) * CART_OFFSET;
    const cy = this.sprite.y + Math.sin(this.facing) * CART_OFFSET;
    if (this.hitCooldown === 0 && Phaser.Math.Distance.Between(cx, cy, this.gugu.x, this.gugu.y) <= CART_HIT_RANGE) {
      this.hitCooldown = HIT_COOLDOWN;
      this.onCartHit?.(cx, cy);
    }
  }
}
