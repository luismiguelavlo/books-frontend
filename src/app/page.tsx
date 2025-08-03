"use client";

import styles from "./page.module.css";
import { Header } from "./components/layout/Header";
import { Card } from "./components/ui/card/Card";
import { Button } from "./components/ui/button/Button";
import { BooksPreview } from "./components/BooksPreview";
import { InputExamples } from "./components/InputExamples";
import { ColorDemo } from "./components/ColorDemo";
import { useGSAPAnimations } from "./hooks/useGSAPAnimations";
import { AnimatedText } from "./components/AnimatedText";
import {
  ScrollEffects,
  ScrollText,
  ScrollCounter,
} from "./components/ScrollEffects";
import {
  ParticleBackground,
  ConnectionLines,
  ScrollWaves,
} from "./components/ParticleBackground";
import { Footer } from "./components/layout/Footer";

export default function Home() {
  const {
    heroRef,
    featuresRef,
    booksRef,
    howItWorksRef,
    testimonialsRef,
    statsRef,
    floatingShapesRef,
  } = useGSAPAnimations();

  return (
    <>
      <Header />
      <div className={styles.page}>
        {/* Efectos de fondo con scroll */}
        <ConnectionLines />

        <div ref={floatingShapesRef} className={styles.floatingShapes}>
          <div className={styles.shape}></div>
          <div className={styles.shape}></div>
          <div className={styles.shape}></div>
        </div>
        <main className={styles.main}>
          <section ref={heroRef} className={styles.hero}>
            <AnimatedText
              text="¡Bienvenido a BookVerse!"
              className={styles.title}
              delay={0.5}
              stagger={0.08}
            />
            <p className={styles.description}>
              ¿Triste? ¿Feliz? ¿Estresado? ¿Inspirado? Cada estado de ánimo
              merece su libro perfecto. Nuestra IA analiza cómo te sientes y te
              recomienda lecturas que se adaptan exactamente a tu momento
              emocional.
            </p>
            <div className={styles.cta}>
              <Button variant="primary" size="lg">
                Encontrar Libro
              </Button>
              <Button variant="outline" size="lg">
                Explorar Biblioteca
              </Button>
            </div>
          </section>

          <section ref={featuresRef} className={styles.features}>
            <ScrollText className={styles.sectionTitle} stagger={0.05}>
              ¿Por qué BookVerse?
            </ScrollText>
            <div className={styles.featuresGrid}>
              <Card className={styles.featureCard}>
                <h3>🎭 Recomendaciones por Estado de Ánimo</h3>
                <p>
                  Nuestra IA analiza tu estado emocional actual y te sugiere
                  libros que se adaptan perfectamente a cómo te sientes.
                </p>
              </Card>
              <Card className={styles.featureCard}>
                <h3>📊 Análisis Inteligente</h3>
                <p>
                  Utilizamos algoritmos avanzados para entender tus preferencias
                  y crear recomendaciones personalizadas únicas.
                </p>
              </Card>
              <Card className={styles.featureCard}>
                <h3>🌟 Descubre Nuevos Autores</h3>
                <p>
                  Explora géneros y autores que quizás no habrías considerado
                  pero que se adaptan perfectamente a tu momento.
                </p>
              </Card>
            </div>
          </section>

          <section ref={booksRef} className={styles.booksPreview}>
            <ScrollText className={styles.sectionTitle} stagger={0.05}>
              Libros Destacados
            </ScrollText>
            <BooksPreview />
          </section>

          <section ref={howItWorksRef} className={styles.howItWorks}>
            <ScrollText className={styles.sectionTitle} stagger={0.05}>
              ¿Cómo Funciona?
            </ScrollText>
            <div className={styles.stepsGrid}>
              <div className={styles.step}>
                <div className={styles.stepNumber}>1</div>
                <h3>Cuéntanos cómo te sientes</h3>
                <p>
                  Responde algunas preguntas simples sobre tu estado de ánimo
                  actual
                </p>
              </div>
              <div className={styles.step}>
                <div className={styles.stepNumber}>2</div>
                <h3>IA analiza tus preferencias</h3>
                <p>Nuestro algoritmo inteligente procesa tu perfil emocional</p>
              </div>
              <div className={styles.step}>
                <div className={styles.stepNumber}>3</div>
                <h3>Recibe recomendaciones únicas</h3>
                <p>Descubre libros perfectos para tu momento emocional</p>
              </div>
            </div>
          </section>

          <section ref={testimonialsRef} className={styles.testimonials}>
            <ScrollText className={styles.sectionTitle} stagger={0.05}>
              Lo que dicen nuestros usuarios
            </ScrollText>
            <div className={styles.testimonialsGrid}>
              <Card className={styles.testimonialCard}>
                <div className={styles.testimonialContent}>
                  <p>
                    "Encontré mi libro favorito cuando estaba triste. La
                    recomendación fue perfecta."
                  </p>
                  <div className={styles.testimonialAuthor}>
                    <strong>María G.</strong>
                    <span>Lectora frecuente</span>
                  </div>
                </div>
              </Card>
              <Card className={styles.testimonialCard}>
                <div className={styles.testimonialContent}>
                  <p>
                    "La IA realmente entiende mi estado de ánimo. Cada
                    recomendación es acertada."
                  </p>
                  <div className={styles.testimonialAuthor}>
                    <strong>Carlos R.</strong>
                    <span>Amante de la ficción</span>
                  </div>
                </div>
              </Card>
              <Card className={styles.testimonialCard}>
                <div className={styles.testimonialContent}>
                  <p>
                    "Descubrí autores increíbles que nunca habría encontrado por
                    mi cuenta."
                  </p>
                  <div className={styles.testimonialAuthor}>
                    <strong>Ana L.</strong>
                    <span>Exploradora literaria</span>
                  </div>
                </div>
              </Card>
            </div>
          </section>

          <section ref={statsRef} className={styles.stats}>
            <ScrollText className={styles.sectionTitle} stagger={0.05}>
              BookVerse en Números
            </ScrollText>
            <div className={styles.statsGrid}>
              <div className={styles.statCard}>
                <ScrollCounter
                  value={50}
                  suffix="K+"
                  className={styles.statNumber}
                />
                <div className={styles.statLabel}>Usuarios Activos</div>
              </div>
              <div className={styles.statCard}>
                <ScrollCounter
                  value={1}
                  suffix="M+"
                  className={styles.statNumber}
                />
                <div className={styles.statLabel}>Libros Recomendados</div>
              </div>
              <div className={styles.statCard}>
                <ScrollCounter
                  value={95}
                  suffix="%"
                  className={styles.statNumber}
                />
                <div className={styles.statLabel}>Satisfacción</div>
              </div>
              <div className={styles.statCard}>
                <div className={styles.statNumber}>24/7</div>
                <div className={styles.statLabel}>IA Disponible</div>
              </div>
            </div>
          </section>

          {/* <section className={styles.inputExamples}>
            <InputExamples />
          </section> */}

          {/* <section className={styles.colorDemo}>
            <ColorDemo />
          </section> */}
        </main>
        <Footer />
      </div>
    </>
  );
}
