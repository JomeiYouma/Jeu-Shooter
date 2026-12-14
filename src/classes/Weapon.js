/**
 * Weapon: weapon of the player or of an enemy.
 *
 * Properties:
 *  - name             : Weapon name
 *  - description      : Weapon description
 *  - damage           : Damage per bullet
 *  - bulletShootRotation : Bullet rotations (e.g. [0] = 1 straight bullet,
 *                          [0, 0] = 2 straight bullets, [-30, 30] = 2 bullets in a cone)
 *  - bulletsSize      : Bullet size (radius in px)
 *  - bulletsPerSalve  : Bullets per salvo
 *  - salveDuration    : Duration of a salvo (ms)
 *  - cooldownTime     : Cooldown between two salvos (ms)
 *  - salveRotationStep: Extra rotation per shot within a salvo
 *                        (0 = always the same direction, 5 = +5° per shot)
 *  - rarity           : Rarity (e.g. "common", "rare", "epic", "legendary")
 *  - png              : Path to the weapon image
 *  - bulletGif        : Path to the animated bullet GIF
 *  - headed           : Homing bullets
 *  - bounce           : Number of times a bullet bounces to another enemy after a hit
 */
export default class Weapon {
  constructor({
    name = '',
    description = '',
    damage = 1,
    bulletShootRotation = [0],
    bulletsSize = 5,
    bulletsPerSalve = 1,
    salveDuration = 0,
    cooldownTime = 500,
    salveRotationStep = 0,
    rarity = 'common',
    png = null,
    bulletGif = null,
    headed = false,
    bounce = 0,
  } = {}) {
    this.name = name
    this.description = description
    this.damage = damage
    this.bulletShootRotation = bulletShootRotation
    this.bulletsSize = bulletsSize
    this.bulletsPerSalve = bulletsPerSalve
    this.salveDuration = salveDuration
    this.cooldownTime = cooldownTime
    this.salveRotationStep = salveRotationStep
    this.rarity = rarity
    this.png = png
    this.bulletGif = bulletGif
    this.headed = headed
    this.bounce = bounce
  }

  /** Bullets fired at once (length of the rotations array). */
  get bulletCount() {
    return this.bulletShootRotation.length
  }

  /** Theoretical DPS (ignores salvo rotation). */
  get dps() {
    const cycleTime = (this.salveDuration + this.cooldownTime) / 1000
    if (cycleTime <= 0) return 0
    return (this.damage * this.bulletsPerSalve * this.bulletCount) / cycleTime
  }
}
