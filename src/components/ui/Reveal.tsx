import clsx from 'clsx';
import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import { fadeInUp } from '../../utils/animation';

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
};

export default function Reveal({
  children,
  className,
  delay = 0,
}: RevealProps) {
  return (
    <motion.div className={clsx(className)} {...fadeInUp(delay)}>
      {children}
    </motion.div>
  );
}
