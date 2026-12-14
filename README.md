# Jeu Shooter

Top-down 2D arcade shooter built as a reusable React component: drive, shoot and collect upgrades through 20 levels and two bosses.

**Play online:** https://jomeiyouma.github.io/Jeu-Shooter/

## Features

- One world of 20 levels (attack, bonus and boss levels), with enemy stats scaled up in the second half.
- 8 enemy types with their own movement patterns and weapons, animated GIF bullets and explosions.
- 35 items with rarity-weighted drops: healing, shield, speed, turbo, new weapons, weapon modifiers (fire rate, damage, bullet size, bounce, homing).
- Several weapons can be equipped at once, each with its own fire rate and salvos.
- Turbo with rechargeable bars, shield, health and acceleration gauges drawn on the canvas.
- Fullscreen on click, pause, controls popup before the first game.
- French and English UI (i18next). French is the default; the language is read from `localStorage.lang` (`fr` or `en`).

## Controls

Keyboard mode (default, `KEYBOARD_MOVEMENT = 1` in `src/config.js`):

- **Z / Q / S / D** or **arrow keys**: move
- **Space**: shoot
- **Shift**: turbo
- **P**: pause

Mouse mode (`KEYBOARD_MOVEMENT = 0`): move with the mouse, hold the left button to shoot.

## Customisation

Game data lives in plain JS files under `src/data/`: weapons, items, enemy types, obstacles, the player's starting stats and the levels of `world1.js`. Gameplay switches (weapon replacement, shared weapon modifiers, input mode) are in `src/config.js`. The component itself takes `width` and `height` props:

```jsx
import ShooterGame from './ShooterGame'

<ShooterGame width={900} height={540} />
```

## Stack

React 19, Canvas 2D, i18next / react-i18next, gifuct-js, Vite, ESLint.

## Run locally

```bash
npm install
npm run dev       # development server
npm run build     # production build in dist/
npm run preview   # serve the production build
npm run lint      # ESLint
```

Pushing to `dev` builds the game and deploys it to GitHub Pages (`.github/workflows/deploy.yml`).
