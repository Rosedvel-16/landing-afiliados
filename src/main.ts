import './style.css';
import { renderLanding } from './landing';

const app = document.querySelector<HTMLDivElement>('#app');

if (!app) {
  throw new Error('No se encontró el elemento #app');
}

renderLanding(app);
