"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface ScrollEffectsProps {
  children: React.ReactNode;
  className?: string;
  effect?: "parallax" | "fade" | "slide" | "scale" | "rotate";
  speed?: number;
  direction?: "up" | "down" | "left" | "right";
  trigger?: string;
}

export const ScrollEffects = ({
  children,
  className,
  effect = "fade",
  speed = 1,
  direction = "up",
  trigger = "top bottom",
}: ScrollEffectsProps) => {
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!elementRef.current) return;

    const element = elementRef.current;

    switch (effect) {
      case "parallax":
        gsap.to(element, {
          yPercent: -50 * speed,
          ease: "none",
          scrollTrigger: {
            trigger: element,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        });
        break;

      case "fade":
        gsap.fromTo(
          element,
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: element,
              start: trigger,
              toggleActions: "play none none reverse",
            },
          }
        );
        break;

      case "slide":
        const slideProps = {
          x: direction === "left" ? -100 : direction === "right" ? 100 : 0,
          y: direction === "up" ? -100 : direction === "down" ? 100 : 0,
        };

        gsap.fromTo(
          element,
          { ...slideProps, opacity: 0 },
          {
            x: 0,
            y: 0,
            opacity: 1,
            duration: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: element,
              start: trigger,
              toggleActions: "play none none reverse",
            },
          }
        );
        break;

      case "scale":
        gsap.fromTo(
          element,
          { scale: 0.8, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 1,
            ease: "back.out(1.7)",
            scrollTrigger: {
              trigger: element,
              start: trigger,
              toggleActions: "play none none reverse",
            },
          }
        );
        break;

      case "rotate":
        gsap.fromTo(
          element,
          { rotation: 180, opacity: 0, scale: 0.8 },
          {
            rotation: 0,
            opacity: 1,
            scale: 1,
            duration: 1,
            ease: "back.out(1.7)",
            scrollTrigger: {
              trigger: element,
              start: trigger,
              toggleActions: "play none none reverse",
            },
          }
        );
        break;
    }

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, [effect, speed, direction, trigger]);

  return (
    <div ref={elementRef} className={className}>
      {children}
    </div>
  );
};

// Componente específico para efectos de texto
export const ScrollText = ({
  children,
  className,
  stagger = 0.1,
}: {
  children: string;
  className?: string;
  stagger?: number;
}) => {
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!textRef.current) return;

    const chars = textRef.current.querySelectorAll(".scroll-char");

    gsap.fromTo(
      chars,
      { y: 100, opacity: 0, rotationX: -90 },
      {
        y: 0,
        opacity: 1,
        rotationX: 0,
        duration: 0.8,
        ease: "back.out(1.7)",
        stagger,
        scrollTrigger: {
          trigger: textRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      }
    );
  }, [children, stagger]);

  return (
    <div ref={textRef} className={className}>
      {children.split("").map((char, index) => (
        <span
          key={index}
          className="scroll-char"
          style={{ display: "inline-block" }}
        >
          {char === " " ? "\u00A0" : char}
        </span>
      ))}
    </div>
  );
};

// Componente para efectos de números con scroll
export const ScrollCounter = ({
  value,
  suffix = "",
  className,
  duration = 2,
}: {
  value: number;
  suffix?: string;
  className?: string;
  duration?: number;
}) => {
  const counterRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!counterRef.current) return;

    gsap.fromTo(
      counterRef.current,
      { textContent: "0" },
      {
        textContent: value,
        duration,
        ease: "power2.out",
        scrollTrigger: {
          trigger: counterRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
        onUpdate: function () {
          if (counterRef.current) {
            counterRef.current.textContent =
              Math.round(Number(this.targets()[0].textContent)) + suffix;
          }
        },
      }
    );
  }, [value, suffix, duration]);

  return (
    <span ref={counterRef} className={className}>
      0{suffix}
    </span>
  );
};
