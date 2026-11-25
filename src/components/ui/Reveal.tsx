"use client";

import { motion, type HTMLMotionProps } from "framer-motion";

type RevealProps = HTMLMotionProps<"div"> & { delay?: number };

export function Reveal({ children, delay = 0, ...props }: RevealProps) {
  return <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.14 }} transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }} {...props}>{children}</motion.div>;
}

export function RevealItem({ children, delay = 0, ...props }: RevealProps) {
  return <Reveal delay={delay} {...props}>{children}</Reveal>;
}
