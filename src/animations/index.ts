// Framer Motion and Anime.js utilities will be exported from here
// Phase 0: Animation Architecture setup

export const baseTransition = {
  type: "spring",
  stiffness: 300,
  damping: 30,
};

export const staggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};
