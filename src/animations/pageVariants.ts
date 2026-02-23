export const pageVariants = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -10 }
};

export const cardHover = {
  whileHover: { y: -4, scale: 1.01 },
  transition: { duration: 0.2, ease: 'easeOut' }
};
