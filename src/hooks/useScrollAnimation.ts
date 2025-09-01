
import { useScroll, useTransform, useSpring } from "framer-motion";

export const useScrollAnimation = () => {
    const { scrollY } = useScroll();

    // Hero fades/slides up during first ~400px scroll
    const rawY = useTransform(scrollY, [0, 400], [0, -120]);
    const rawOpacity = useTransform(scrollY, [0, 400], [1, 0]);

    const heroY = useSpring(rawY, { stiffness: 80, damping: 20 });
    const heroOpacity = useSpring(rawOpacity, { stiffness: 80, damping: 25 });

    return { heroY, heroOpacity };
};
