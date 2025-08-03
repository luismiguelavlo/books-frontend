"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface ParticleBackgroundProps {
  className?: string;
  particleCount?: number;
  colors?: string[];
}

export const ParticleBackground = ({
  className,
  particleCount = 50,
  colors = ["#68f1db", "#4edec9", "#34cbb7", "#1ab8a4", "#00a592"],
}: ParticleBackgroundProps) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    const particles: HTMLDivElement[] = [];

    // Crear partículas
    for (let i = 0; i < particleCount; i++) {
      const particle = document.createElement("div");
      particle.className = "particle";

      // Estilos de la partícula
      Object.assign(particle.style, {
        position: "absolute",
        width: `${Math.random() * 6 + 2}px`,
        height: `${Math.random() * 6 + 2}px`,
        background: colors[Math.floor(Math.random() * colors.length)],
        borderRadius: "50%",
        opacity: Math.random() * 0.5 + 0.2,
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        pointerEvents: "none",
        zIndex: "1",
      });

      container.appendChild(particle);
      particles.push(particle);
    }

    // Animación de flotación
    particles.forEach((particle, index) => {
      gsap.to(particle, {
        y: -20,
        x: Math.random() * 40 - 20,
        duration: Math.random() * 3 + 2,
        ease: "power1.inOut",
        repeat: -1,
        yoyo: true,
        delay: index * 0.1,
      });

      // Efecto de scroll
      gsap.to(particle, {
        y: -100,
        x: Math.random() * 200 - 100,
        ease: "none",
        scrollTrigger: {
          trigger: "body",
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });
    });

    // Efecto de rotación del contenedor
    gsap.to(container, {
      rotation: 5,
      ease: "none",
      scrollTrigger: {
        trigger: "body",
        start: "top top",
        end: "bottom top",
        scrub: 1,
      },
    });

    return () => {
      particles.forEach((particle) => {
        if (particle.parentNode) {
          particle.parentNode.removeChild(particle);
        }
      });
    };
  }, [particleCount, colors]);

  return (
    <div
      ref={containerRef}
      className={className}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        overflow: "hidden",
        pointerEvents: "none",
        zIndex: 0,
      }}
    />
  );
};

// Componente para líneas de conexión
export const ConnectionLines = ({ className }: { className?: string }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    const lines: HTMLDivElement[] = [];

    // Crear líneas de conexión
    for (let i = 0; i < 20; i++) {
      const line = document.createElement("div");
      line.className = "connection-line";

      Object.assign(line.style, {
        position: "absolute",
        width: "1px",
        height: `${Math.random() * 100 + 50}px`,
        background:
          "linear-gradient(to bottom, transparent, #34cbb7, transparent)",
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        opacity: Math.random() * 0.3 + 0.1,
        pointerEvents: "none",
        zIndex: "1",
      });

      container.appendChild(line);
      lines.push(line);
    }

    // Animación de las líneas
    lines.forEach((line, index) => {
      gsap.to(line, {
        y: -50,
        opacity: 0.5,
        duration: Math.random() * 4 + 3,
        ease: "power1.inOut",
        repeat: -1,
        yoyo: true,
        delay: index * 0.2,
      });

      // Efecto de scroll
      gsap.to(line, {
        y: -200,
        scaleY: 2,
        ease: "none",
        scrollTrigger: {
          trigger: "body",
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });
    });

    return () => {
      lines.forEach((line) => {
        if (line.parentNode) {
          line.parentNode.removeChild(line);
        }
      });
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={className}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        overflow: "hidden",
        pointerEvents: "none",
        zIndex: 0,
      }}
    />
  );
};

// Componente para ondas de scroll
export const ScrollWaves = ({ className }: { className?: string }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    const waves: HTMLDivElement[] = [];

    // Crear ondas
    for (let i = 0; i < 3; i++) {
      const wave = document.createElement("div");
      wave.className = "scroll-wave";

      Object.assign(wave.style, {
        position: "absolute",
        width: "200%",
        height: "100px",
        background: `linear-gradient(90deg, transparent, rgba(52, 203, 183, ${
          0.1 - i * 0.02
        }), transparent)`,
        bottom: `${i * 50}px`,
        left: "-50%",
        pointerEvents: "none",
        zIndex: "1",
        borderRadius: "50%",
      });

      container.appendChild(wave);
      waves.push(wave);
    }

    // Animación de las ondas
    waves.forEach((wave, index) => {
      gsap.to(wave, {
        x: "100%",
        duration: 8 + index * 2,
        ease: "none",
        repeat: -1,
        delay: index * 2,
      });

      // Efecto de scroll
      gsap.to(wave, {
        scaleY: 2,
        opacity: 0.3,
        ease: "none",
        scrollTrigger: {
          trigger: "body",
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });
    });

    return () => {
      waves.forEach((wave) => {
        if (wave.parentNode) {
          wave.parentNode.removeChild(wave);
        }
      });
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={className}
      style={{
        position: "fixed",
        bottom: 0,
        left: 0,
        width: "100%",
        height: "200px",
        overflow: "hidden",
        pointerEvents: "none",
        zIndex: 0,
      }}
    />
  );
};
