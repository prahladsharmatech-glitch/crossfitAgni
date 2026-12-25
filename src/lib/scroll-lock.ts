import type Lenis from "lenis";

/**
 * Ref-counted page scroll lock that cooperates with Lenis smooth scrolling.
 *
 * - Pins <body> with `position: fixed` at the current offset so iOS Safari
 *   cannot rubber-band or touch-scroll the page behind an overlay.
 * - Stops Lenis so wheel / touch gestures outside `[data-lenis-prevent]`
 *   containers are swallowed instead of animating a hidden scroll target.
 * - Reserves the scrollbar gutter so the page and fixed headers do not shift.
 * - Restores every inline style, the exact scroll offset, and Lenis on unlock.
 */

let lenisInstance: Lenis | null = null;

export function registerLenis(instance: Lenis | null) {
  lenisInstance = instance;
}

type SavedStyles = {
  scrollY: number;
  html: { overflow: string; scrollBehavior: string; scrollbarGutter: string };
  body: {
    position: string;
    top: string;
    left: string;
    right: string;
    width: string;
    overflow: string;
    paddingRight: string;
  };
};

let lockCount = 0;
let saved: SavedStyles | null = null;

function supportsScrollbarGutter() {
  return typeof CSS !== "undefined" && CSS.supports("scrollbar-gutter", "stable");
}

export function lockScroll(): () => void {
  if (typeof window === "undefined") return () => {};

  lockCount += 1;
  if (lockCount === 1) applyLock();

  let released = false;
  return () => {
    if (released) return;
    released = true;
    lockCount = Math.max(0, lockCount - 1);
    if (lockCount === 0) releaseLock();
  };
}

function applyLock() {
  const html = document.documentElement;
  const body = document.body;
  const scrollY = window.scrollY;
  const scrollbarWidth = window.innerWidth - html.clientWidth;

  saved = {
    scrollY,
    html: {
      overflow: html.style.overflow,
      scrollBehavior: html.style.scrollBehavior,
      scrollbarGutter: html.style.scrollbarGutter,
    },
    body: {
      position: body.style.position,
      top: body.style.top,
      left: body.style.left,
      right: body.style.right,
      width: body.style.width,
      overflow: body.style.overflow,
      paddingRight: body.style.paddingRight,
    },
  };

  lenisInstance?.stop();

  if (scrollbarWidth > 0) {
    if (supportsScrollbarGutter()) {
      html.style.scrollbarGutter = "stable";
    } else {
      body.style.paddingRight = `${scrollbarWidth}px`;
    }
  }

  html.style.overflow = "hidden";
  body.style.overflow = "hidden";
  body.style.position = "fixed";
  body.style.top = `-${scrollY}px`;
  body.style.left = "0";
  body.style.right = "0";
  body.style.width = "100%";
}

function releaseLock() {
  if (!saved) return;
  const html = document.documentElement;
  const body = document.body;
  const { scrollY } = saved;

  Object.assign(body.style, saved.body);
  html.style.overflow = saved.html.overflow;
  html.style.scrollbarGutter = saved.html.scrollbarGutter;

  // Global CSS sets `scroll-behavior: smooth`; restore the offset instantly.
  html.style.scrollBehavior = "auto";
  window.scrollTo(0, scrollY);
  html.style.scrollBehavior = saved.html.scrollBehavior;

  if (lenisInstance) {
    lenisInstance.start();
    lenisInstance.resize();
    lenisInstance.scrollTo(scrollY, { immediate: true, force: true });
  }

  saved = null;
}
