// Shared entrance animation for page content.
// `delay` values in the pages (0.2–0.6) are compressed so a page is fully
// visible in well under a second. Exit has no delay and is very short, because
// the next page can't appear until every exiting element has finished.
const EASE_OUT = [0.22, 1, 0.36, 1];

export const fadeIn = (direction, delay = 0) => {
  const distance = 32;
  return {
    hidden: {
      y: direction === "up" ? distance : direction === "down" ? -distance : 0,
      x: direction === "left" ? distance : direction === "right" ? -distance : 0,
      opacity: 0,
      transition: { type: "tween", duration: 0.15, ease: "easeIn" },
    },
    show: {
      y: 0,
      x: 0,
      opacity: 1,
      transition: {
        type: "tween",
        duration: 0.55,
        delay: Math.max(0, delay - 0.15) * 0.5,
        ease: EASE_OUT,
      },
    },
  };
};

// Whole-page transition used in _app.js
export const pageVariants = {
  initial: { opacity: 0, y: 14 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, ease: EASE_OUT },
  },
  exit: {
    opacity: 0,
    y: -10,
    transition: { duration: 0.18, ease: "easeIn" },
  },
};
