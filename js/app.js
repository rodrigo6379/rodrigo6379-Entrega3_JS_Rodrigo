import { navigate } from './router.js';

window.addEventListener("hashchange", () => navigate(location.hash));
window.addEventListener("load", () => navigate(location.hash));