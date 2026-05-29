export const revealTransition = {
  duration: 0.65,
  ease: [0.22, 1, 0.36, 1],
} as const;

export const fadeInUp = (delay = 0) => ({
  initial: { opacity: 1, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { ...revealTransition, delay },
});
