/**
 * GAME OPTIONS: set these values (0 or 1) to change the behaviour.
 */

/**
 * REPLACE_ALL_WEAPONS
 *  1 = picking up a replacement weapon replaces ALL equipped weapons.
 *  0 = it only replaces the first weapon (the others stay).
 */
export const REPLACE_ALL_WEAPONS = 0

/**
 * WEAPON_MODIFIERS_SHARED
 *  1 = weapon modifiers (damage, fire rate, size…) are shared:
 *      when the weapon changes, the modifiers stay on the global table (they carry over from one weapon to the next).
 *  0 = modifiers are per weapon:
 *      when the weapon changes, the old modifiers are lost (the weapon gets its default stats back).
 */
export const WEAPON_MODIFIERS_SHARED = 1

/**
 * KEYBOARD_MOVEMENT
 *  1 = keyboard movement (Z/Q/S/D or arrow keys) + Space to shoot.
 *  0 = mouse movement (cursor) + click to shoot.
 */
export const KEYBOARD_MOVEMENT = 1
if (typeof window !== 'undefined') {
	window.KEYBOARD_MOVEMENT = KEYBOARD_MOVEMENT;
}

/**
 * BOUNCE_HEADED_APPLY_ALL_WEAPONS
 *  1 = the "bounce" and "homing" modules apply to ALL equipped weapons at once.
 *  0 = they apply to one random weapon (original behaviour).
 */
export const BOUNCE_HEADED_APPLY_ALL_WEAPONS = 0
