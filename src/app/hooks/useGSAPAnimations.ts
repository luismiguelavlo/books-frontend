"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Registrar el plugin ScrollTrigger
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export const useGSAPAnimations = () => {
  const heroRef = useRef<HTMLElement>(null);
  const featuresRef = useRef<HTMLElement>(null);
  const booksRef = useRef<HTMLElement>(null);
  const howItWorksRef = useRef<HTMLElement>(null);
  const testimonialsRef = useRef<HTMLElement>(null);
  const statsRef = useRef<HTMLElement>(null);

  const floatingShapesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Animación de entrada del hero
    const heroAnimation = () => {
      const tl = gsap.timeline();

      tl.fromTo(
        heroRef.current?.querySelector("h1"),
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: "power3.out" }
      )
        .fromTo(
          heroRef.current?.querySelector("p"),
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, ease: "power2.out" },
          "-=0.5"
        )
        .fromTo(
          heroRef.current?.querySelector(".cta"),
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, ease: "power2.out" },
          "-=0.3"
        );
    };

    // Animación de las formas flotantes
    const floatingShapesAnimation = () => {
      gsap.to(floatingShapesRef.current?.querySelectorAll(".shape"), {
        y: -20,
        rotation: 360,
        duration: 6,
        ease: "power1.inOut",
        stagger: 2,
        repeat: -1,
        yoyo: true,
      });
    };

    // Efecto Parallax para las formas flotantes
    const parallaxShapes = () => {
      gsap.to(floatingShapesRef.current?.querySelectorAll(".shape"), {
        yPercent: -50,
        ease: "none",
        scrollTrigger: {
          trigger: "body",
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });
    };

    // Animación de las features cards con scroll
    const featuresAnimation = () => {
      gsap.fromTo(
        featuresRef.current?.querySelectorAll(".featureCard"),
        {
          y: 60,
          opacity: 0,
          scale: 0.9,
        },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.8,
          ease: "back.out(1.7)",
          stagger: 0.2,
          scrollTrigger: {
            trigger: featuresRef.current,
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Efecto de rotación en scroll para las cards
      featuresRef.current
        ?.querySelectorAll(".featureCard")
        .forEach((card, index) => {
          gsap.to(card, {
            rotationY: 5,
            ease: "none",
            scrollTrigger: {
              trigger: card,
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
            },
          });
        });
    };

    // Animación de los libros con efecto 3D
    const booksAnimation = () => {
      gsap.fromTo(
        booksRef.current?.querySelectorAll(".bookCard"),
        {
          x: -50,
          opacity: 0,
          rotationY: -15,
        },
        {
          x: 0,
          opacity: 1,
          rotationY: 0,
          duration: 1,
          ease: "power2.out",
          stagger: 0.15,
          scrollTrigger: {
            trigger: booksRef.current,
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Efecto de profundidad en scroll
      booksRef.current?.querySelectorAll(".bookCard").forEach((book, index) => {
        gsap.to(book, {
          z: 50,
          scale: 1.05,
          ease: "none",
          scrollTrigger: {
            trigger: book,
            start: "top bottom",
            end: "center center",
            scrub: 1,
          },
        });
      });
    };

    // Animación de los pasos con scroll progresivo
    const howItWorksAnimation = () => {
      gsap.fromTo(
        howItWorksRef.current?.querySelectorAll(".step"),
        {
          y: 40,
          opacity: 0,
          scale: 0.8,
        },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.8,
          ease: "back.out(1.7)",
          stagger: 0.3,
          scrollTrigger: {
            trigger: howItWorksRef.current,
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Animación especial para los números
      gsap.fromTo(
        howItWorksRef.current?.querySelectorAll(".stepNumber"),
        {
          scale: 0,
          rotation: -180,
        },
        {
          scale: 1,
          rotation: 0,
          duration: 0.8,
          ease: "back.out(1.7)",
          stagger: 0.3,
          scrollTrigger: {
            trigger: howItWorksRef.current,
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Efecto de rotación continua en scroll
      howItWorksRef.current
        ?.querySelectorAll(".stepNumber")
        .forEach((number) => {
          gsap.to(number, {
            rotation: 360,
            ease: "none",
            scrollTrigger: {
              trigger: number,
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
            },
          });
        });
    };

    // Animación de testimonios con efecto de aparición
    const testimonialsAnimation = () => {
      gsap.fromTo(
        testimonialsRef.current?.querySelectorAll(".testimonialCard"),
        {
          y: 50,
          opacity: 0,
          scale: 0.95,
        },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.8,
          ease: "power2.out",
          stagger: 0.2,
          scrollTrigger: {
            trigger: testimonialsRef.current,
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Efecto de hover en scroll
      testimonialsRef.current
        ?.querySelectorAll(".testimonialCard")
        .forEach((card) => {
          gsap.to(card, {
            y: -10,
            scale: 1.02,
            ease: "none",
            scrollTrigger: {
              trigger: card,
              start: "top bottom",
              end: "center center",
              scrub: 1,
            },
          });
        });
    };

    // Animación de estadísticas con contador y scroll
    const statsAnimation = () => {
      const statNumbers = statsRef.current?.querySelectorAll(".statNumber");

      statNumbers?.forEach((number) => {
        const finalValue = number.textContent;
        const isPercentage = finalValue?.includes("%");
        const isTime = finalValue?.includes("/");

        gsap.fromTo(
          number,
          { textContent: "0" },
          {
            textContent: finalValue,
            duration: 2,
            ease: "power2.out",
            scrollTrigger: {
              trigger: statsRef.current,
              start: "top 80%",
              toggleActions: "play none none reverse",
            },
            onUpdate: function () {
              if (isPercentage) {
                number.textContent =
                  Math.round(Number(this.targets()[0].textContent)) + "%";
              } else if (isTime) {
                number.textContent = "24/7";
              } else if (finalValue?.includes("K+")) {
                number.textContent =
                  Math.round(Number(this.targets()[0].textContent)) + "K+";
              } else if (finalValue?.includes("M+")) {
                number.textContent =
                  Math.round(Number(this.targets()[0].textContent)) + "M+";
              }
            },
          }
        );
      });

      // Animación de entrada de las cards
      gsap.fromTo(
        statsRef.current?.querySelectorAll(".statCard"),
        {
          y: 30,
          opacity: 0,
          scale: 0.9,
        },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.8,
          ease: "back.out(1.7)",
          stagger: 0.15,
          scrollTrigger: {
            trigger: statsRef.current,
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Efecto de rebote en scroll
      statsRef.current?.querySelectorAll(".statCard").forEach((card) => {
        gsap.to(card, {
          y: -5,
          scale: 1.02,
          ease: "none",
          scrollTrigger: {
            trigger: card,
            start: "top bottom",
            end: "center center",
            scrub: 1,
          },
        });
      });
    };

    // Efecto de scroll suave para toda la página
    const smoothScrollEffect = () => {
      gsap.to("main", {
        yPercent: -10,
        ease: "none",
        scrollTrigger: {
          trigger: "main",
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });
    };

    // Efecto de rotación de secciones en scroll
    const sectionRotationEffect = () => {
      const sections = [
        featuresRef.current,
        booksRef.current,
        howItWorksRef.current,
        testimonialsRef.current,
        statsRef.current,
      ];

      sections.forEach((section, index) => {
        if (section) {
          gsap.to(section, {
            rotationY: index % 2 === 0 ? 2 : -2,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
            },
          });
        }
      });
    };

    // Ejecutar animaciones
    heroAnimation();
    floatingShapesAnimation();
    parallaxShapes();
    featuresAnimation();
    booksAnimation();
    howItWorksAnimation();
    testimonialsAnimation();
    statsAnimation();
    smoothScrollEffect();
    sectionRotationEffect();

    // Cleanup
    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return {
    heroRef,
    featuresRef,
    booksRef,
    howItWorksRef,
    testimonialsRef,
    statsRef,
    floatingShapesRef,
  };
};
