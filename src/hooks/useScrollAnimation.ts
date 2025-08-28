import { useInView } from "framer-motion";
import { useRef } from "react";

export function useScrollAnimation(options?: {
  once?: boolean;
  amount?: number | "some" | "all";
  margin?: string;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, {
    once: options?.once ?? true,
    amount: options?.amount ?? 0.3,
    // @ts-expect-error - Framer Motion types issue with margin
    margin: options?.margin ?? "0px 0px -100px 0px",
  });

  return { ref, isInView };
}

export function useStaggeredAnimation(itemCount: number, delay: number = 0.1) {
  const variants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * delay,
        duration: 0.5,
        ease: "easeOut" as const,
      },
    }),
  };

  return variants;
}
