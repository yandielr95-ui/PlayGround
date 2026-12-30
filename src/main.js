import '@fontsource/bebas-neue/400.css';
import '@fontsource/rajdhani/500.css';
import '@fontsource/rajdhani/600.css';
import '@fontsource/rajdhani/700.css';
import './style.css';
import { Game } from './game.js';
import { installHero } from './hero.js';
import { installSystems } from './systems.js';

installSystems(Game);
installHero(Game);

function boot() {
  const canvas = document.getElementById('scene');
  const loader = document.getElementById('loader');
  try {
    const game = new Game(canvas);
    window.__VICE_GAME__ = game;
    // Hide the loader once the first frames are on screen.
    requestAnimationFrame(() => requestAnimationFrame(() => {
      loader?.classList.add('gone');
      setTimeout(() => loader?.remove(), 700);
    }));
  } catch (err) {
    console.error('Failed to start VICE//WEB', err);
    const sub = loader?.querySelector('.loader-sub');
    if (sub) sub.textContent = 'FAILED TO START — CHECK CONSOLE';
    throw err;
  }
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
else boot();
