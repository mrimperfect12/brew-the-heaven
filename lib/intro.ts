export const INTRO_STORAGE_KEY = "cafe-intro-seen";
export const INTRO_EXIT_EVENT = "cafe:intro-exit";

/**
 * Small script that runs in <head> before the first paint.
 * It sets data-intro on <html> only on the first visit of a browsing session
 * on the homepage, so the intro never flashes on later navigations.
 * A failsafe removes the attribute after 8s if the app script fails to load,
 * so the page is never blocked without JavaScript.
 */
export const INTRO_BOOTSTRAP_SCRIPT =
  '(function(){try{var d=document.documentElement;var seen=false;try{seen=sessionStorage.getItem("' +
  INTRO_STORAGE_KEY +
  '")==="1"}catch(e){}if(!seen&&location.pathname==="/"){var reduce=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;d.setAttribute("data-intro",reduce?"reduced":"play");window.__cafeIntroFailsafe=window.setTimeout(function(){d.removeAttribute("data-intro")},8000)}}catch(e){}})();';
