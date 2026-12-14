/**
 * World: a sequence of levels played in order.
 *
 * Properties:
 *  - name    : World name (fallback when nameKey has no translation)
 *  - nameKey : i18n key of the name
 *  - levels  : Level instances, in order
 */
export default class World {
  constructor({ name = 'Monde sans nom', nameKey, levels = [] } = {}) {
    this.name = name
    this.nameKey = nameKey
    this.levels = [...levels]
  }

  get levelCount() {
    return this.levels.length
  }

  getLevel(index) {
    return this.levels[index] ?? null
  }
}
