"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

interface AnimatedTextProps {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
}

export const AnimatedText = ({
  text,
  className,
  delay = 0,
  stagger = 0.05,
}: AnimatedTextProps) => {
  const textRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (!textRef.current) return;

    const chars = textRef.current.querySelectorAll(".char");

    gsap.fromTo(
      chars,
      {
        y: 50,
        opacity: 0,
        rotationX: -90,
      },
      {
        y: 0,
        opacity: 1,
        rotationX: 0,
        duration: 0.8,
        ease: "back.out(1.7)",
        stagger,
        delay,
      }
    );
  }, [text, delay, stagger]);

  return (
    <h1 ref={textRef} className={className}>
      {text.split("").map((char, index) => (
        <span key={index} className="char" style={{ display: "inline-block" }}>
          {char === " " ? "\u00A0" : char}
        </span>
      ))}
    </h1>
  );
};
