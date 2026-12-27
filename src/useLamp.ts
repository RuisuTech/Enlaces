import { useEffect } from "react";

export function useLamp() {
  useEffect(() => {
    const root = document.documentElement;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (!finePointer.matches || calm.matches) return;

    document.body.classList.add("lamp-on");

    let targetX = 50;
    let targetY = 32;
    let x = targetX;
    let y = targetY;
    let frame = 0;

    const paint = () => {
      x += (targetX - x) * 0.055;
      y += (targetY - y) * 0.055;
      root.style.setProperty("--mx", `${x.toFixed(2)}%`);
      root.style.setProperty("--my", `${y.toFixed(2)}%`);

      if (Math.abs(targetX - x) > 0.05 || Math.abs(targetY - y) > 0.05) {
        frame = requestAnimationFrame(paint);
      } else {
        frame = 0;
      }
    };

    const onPointerMove = (event: PointerEvent) => {
      targetX = (event.clientX / window.innerWidth) * 100;
      targetY = (event.clientY / window.innerHeight) * 100;
      if (!frame) frame = requestAnimationFrame(paint);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      cancelAnimationFrame(frame);
      document.body.classList.remove("lamp-on");
      root.style.removeProperty("--mx");
      root.style.removeProperty("--my");
    };
  }, []);
}
