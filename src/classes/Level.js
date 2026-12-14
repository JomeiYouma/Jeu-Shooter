/**
 * Level: definition of a level.
 *
 * Properties:
 *  - levelNo         : Level number
 *  - type            : "bonus" | "attack" | "boss"
 *  - enemies         : Enemies of the level (Enemy objects or configs)
 *  - amountOfItems   : Number of items that will spawn
 *  - amountOfObstacles : Number of obstacles that will spawn
 *  - rarity          : Minimum rarity of drops / spawns ("common", "rare", "epic", "legendary")
 *  - enemyScale      : Multiplier applied to enemy HP, damage and speed
 */
export default class Level {
  /** @type {"bonus"|"attack"|"boss"} */
  static TYPES = ['bonus', 'attack', 'boss']

  constructor({
    levelNo = 1,
    type = 'attack',
    enemies = [],
    amountOfItems = 0,
    amountOfObstacles = 0,
    rarity = 'common',
    enemyScale = 1,
  } = {}) {
    this.levelNo = levelNo
    this.type = type
    this.enemies = [...enemies]
    this.amountOfItems = amountOfItems
    this.amountOfObstacles = amountOfObstacles
    this.rarity = rarity
    this.enemyScale = enemyScale
  }

  get isBonus() { return this.type === 'bonus' }
  get isAttack() { return this.type === 'attack' }
  get isBoss() { return this.type === 'boss' }
  get enemyCount() { return this.enemies.length }
}
