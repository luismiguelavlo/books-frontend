import styles from "./page.module.css";

export default function HomePage() {
  return (
    <>
      <section className={styles.hero}>
        <div className={styles.heroImage}>
          <img src="/imgs/hero.jpg" alt="Hero" />
          <div className={styles.imageOverlay}></div>
        </div>
        <div className={styles.heroContent}>
          <div className={styles.heroText}>
            <h1>Encuentra tu libro</h1>
          </div>
        </div>
      </section>

      <section className={styles.recommended}>
        <h2>Recomendados para ti</h2>
      </section>
    </>
  );
}
