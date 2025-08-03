"use client";
import { Button } from "../../components/ui/button/Button";
import { Card } from "../../components/ui/card/Card";
import { ShareIcon, EmailIcon, HeartIcon } from "../../components/ui/IconSet";
import styles from "./Footer.module.css";

export const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerContent}>
        {/* Sección principal del footer */}
        <div className={styles.footerMain}>
          <div className={styles.footerBrand}>
            <h3 className={styles.footerLogo}>BookVerse</h3>
            <p className={styles.footerDescription}>
              Descubre tu próxima lectura perfecta basada en tu estado de ánimo.
              La IA que entiende cómo te sientes.
            </p>
            <Button variant="primary" size="lg" className={styles.ctaButton}>
              🚀 Comenzar Ahora
            </Button>
            <div className={styles.socialLinks}>
              <a href="#" className={styles.socialLink} aria-label="Twitter">
                <ShareIcon />
              </a>
              <a href="#" className={styles.socialLink} aria-label="Instagram">
                <HeartIcon />
              </a>
              <a href="#" className={styles.socialLink} aria-label="Facebook">
                <EmailIcon />
              </a>
            </div>
          </div>

          <div className={styles.footerLinks}>
            <div className={styles.linkGroup}>
              <h4>Producto</h4>
              <ul>
                <li>
                  <a href="#features">Características</a>
                </li>
                <li>
                  <a href="#how-it-works">Cómo funciona</a>
                </li>
                <li>
                  <a href="#testimonials">Testimonios</a>
                </li>
                <li>
                  <a href="#pricing">Precios</a>
                </li>
              </ul>
            </div>
            <div className={styles.linkGroup}>
              <h4>Soporte</h4>
              <ul>
                <li>
                  <a href="#help">Centro de ayuda</a>
                </li>
                <li>
                  <a href="#contact">Contacto</a>
                </li>
                <li>
                  <a href="#faq">Preguntas frecuentes</a>
                </li>
                <li>
                  <a href="#community">Comunidad</a>
                </li>
              </ul>
            </div>
            <div className={styles.linkGroup}>
              <h4>Empresa</h4>
              <ul>
                <li>
                  <a href="#about">Acerca de</a>
                </li>
                <li>
                  <a href="#blog">Blog</a>
                </li>
                <li>
                  <a href="#careers">Carreras</a>
                </li>
                <li>
                  <a href="#press">Prensa</a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom section */}
        <div className={styles.footerBottom}>
          <div className={styles.footerBottomContent}>
            <p>&copy; 2024 BookVerse. Todos los derechos reservados.</p>
            <div className={styles.legalLinks}>
              <a href="#privacy">Privacidad</a>
              <a href="#terms">Términos</a>
              <a href="#cookies">Cookies</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
