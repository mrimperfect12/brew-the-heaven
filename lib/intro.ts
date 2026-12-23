export const INTRO_EXIT_EVENT = "cafe:intro-exit";

/**
 * Small script that runs in <head> before the first paint.
 * It sets data-intro on <html> on every full load (and refresh) of the
 * homepage. Later in-app navigations do not replay it, because the overlay
 * only mounts on a full page load.
 * A failsafe removes the attribute after 8s if the app script fails to load,
 * so the page is never blocked without JavaScript.
 */
export const INTRO_BOOTSTRAP_SCRIPT =
  '(function(){try{var d=document.documentElement;if(location.pathname==="/"){var reduce=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;d.setAttribute("data-intro",reduce?"reduced":"play");window.__cafeIntroFailsafe=window.setTimeout(function(){d.removeAttribute("data-intro")},8000)}}catch(e){}})();';
