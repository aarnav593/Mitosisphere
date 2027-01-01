"use client";

import { useEffect, useRef } from "react";

/** 404 page: a logo bounces around and divides every couple of seconds. */
export default function BouncingLogo() {
  const ref = useRef(null);

  useEffect(() => {
    const container = ref.current;
    if (!container || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const logos = [];
    const spawn = (x, y) => {
      const el = new Image();
      el.src = "/logo.png";
      el.alt = "";
      container.appendChild(el);
      logos.push({ el, x, y, vx: (Math.random() - 0.5) * 4, vy: (Math.random() - 0.5) * 4 });
    };
    spawn(container.clientWidth / 2, container.clientHeight / 2);

    let frame;
    const animate = () => {
      for (const logo of logos) {
        logo.x += logo.vx;
        logo.y += logo.vy;
        if (logo.x < 0 || logo.x + logo.el.clientWidth > container.clientWidth) logo.vx *= -1;
        if (logo.y < 0 || logo.y + logo.el.clientHeight > container.clientHeight) logo.vy *= -1;
        logo.el.style.transform = `translate3d(${logo.x}px, ${logo.y}px, 0)`;
      }
      frame = requestAnimationFrame(animate);
    };
    animate();

    let divisions = 0;
    const timer = setInterval(() => {
      for (const { x, y } of [...logos]) spawn(x, y);
      if (++divisions === 7) clearInterval(timer);
    }, 2000);

    return () => {
      cancelAnimationFrame(frame);
      clearInterval(timer);
      container.replaceChildren();
    };
  }, []);

  return <div ref={ref} id="bounce-container" aria-hidden="true" />;
}
