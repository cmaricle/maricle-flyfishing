"use client";

import { useEffect, useState, ReactNode } from "react";

interface ParallaxHeroProps {
  backgroundImage: string;
  children: ReactNode;
  className?: string;
  overlayOpacity?: number;
  minHeight?: string;
}

export default function ParallaxHero({
  backgroundImage,
  children,
  className = "",
  overlayOpacity = 0.4,
  minHeight = "70vh",
}: ParallaxHeroProps) {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      className={`relative overflow-hidden flex items-center ${className}`}
      style={{ minHeight }}
    >
      {/* Parallax Background */}
      <div
        className="absolute inset-0 bg-cover bg-center transition-transform duration-100"
        style={{
          backgroundImage: `url('${backgroundImage}')`,
          transform: `translateY(${scrollY * 0.3}px) scale(1.1)`,
        }}
      />

      {/* Gradient Overlay */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-[var(--primary-dark)] via-[var(--primary-dark)] to-transparent"
        style={{ opacity: overlayOpacity }}
      />

      {/* Content */}
      <div className="relative z-10 w-full">{children}</div>
    </section>
  );
}
