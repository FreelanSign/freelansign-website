'use client';
import { useEffect, useRef, useState } from "react";

export function useScrollReveal() {
    const ref = useRef<HTMLDivElement | null>(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const el = ref.current; if (!el) return;
        const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) setIsVisible(true); });
        io.observe(el);
        return () => io.disconnect();
    }, []);
    return { ref, isVisible }
}
