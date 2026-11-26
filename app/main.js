// main.js — the entry point. One job: start the router.
// It renders the view for the current hash and re-renders whenever the
// hash changes, so every nav link (top bar and bottom phone bar) works
// and the back button works too.

import { renderRoute } from './views.js';

window.addEventListener('hashchange', renderRoute);
renderRoute();
