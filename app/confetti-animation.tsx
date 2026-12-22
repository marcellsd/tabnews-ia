"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const Confetti = dynamic(() => import("react-confetti"), {
  ssr: false,
});

export default function ConfettiAnimation() {
  const [windowSize, setWindowSize] = useState({ width: 0, height: 0 });
  const [shouldRender, setShouldRender] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const updateWindowSize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    updateWindowSize();
    setShouldRender(true);
    window.addEventListener("resize", updateWindowSize);

    return () => window.removeEventListener("resize", updateWindowSize);
  }, []);

  if (!shouldRender) {
    return null;
  }

  return (
    <Confetti
      width={windowSize.width}
      height={windowSize.height}
      numberOfPieces={120}
      recycle={false}
      gravity={0.25}
    />
  );
}
