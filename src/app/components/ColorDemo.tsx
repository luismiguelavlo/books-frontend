"use client";

import { Card } from "./ui/card/Card";
import { Button } from "./ui/button/Button";
import { Input } from "./ui/input/Input";
import { SearchIcon, UserIcon, EmailIcon } from "./ui/IconSet";
import styles from "./ColorDemo.module.css";

export function ColorDemo() {
  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Nueva Paleta de Colores - Verde Turquesa</h2>

      <div className={styles.grid}>
        <Card className={styles.colorCard}>
          <h3>Nueva Paleta de Colores</h3>
          <div className={styles.colorSwatches}>
            <div className={styles.swatch}>
              <div
                className={styles.colorBox}
                style={{ backgroundColor: "#68f1db" }}
              ></div>
              <span>Color 1: #68f1db</span>
            </div>
            <div className={styles.swatch}>
              <div
                className={styles.colorBox}
                style={{ backgroundColor: "#4edec9" }}
              ></div>
              <span>Color 2: #4edec9</span>
            </div>
            <div className={styles.swatch}>
              <div
                className={styles.colorBox}
                style={{ backgroundColor: "#34cbb7" }}
              ></div>
              <span>Color 3: #34cbb7 (Principal)</span>
            </div>
            <div className={styles.swatch}>
              <div
                className={styles.colorBox}
                style={{ backgroundColor: "#1ab8a4" }}
              ></div>
              <span>Color 4: #1ab8a4</span>
            </div>
            <div className={styles.swatch}>
              <div
                className={styles.colorBox}
                style={{ backgroundColor: "#00a592" }}
              ></div>
              <span>Color 5: #00a592</span>
            </div>
          </div>
        </Card>

        <Card className={styles.colorCard}>
          <h3>Colores de Tema</h3>
          <div className={styles.colorSwatches}>
            <div className={styles.swatch}>
              <div
                className={styles.colorBox}
                style={{ backgroundColor: "#111418" }}
              ></div>
              <span>Background: #111418</span>
            </div>
            <div className={styles.swatch}>
              <div
                className={styles.colorBox}
                style={{ backgroundColor: "#283039" }}
              ></div>
              <span>Surface: #283039</span>
            </div>
            <div className={styles.swatch}>
              <div
                className={styles.colorBox}
                style={{ backgroundColor: "#1a1f2a" }}
              ></div>
              <span>Surface Secondary: #1a1f2a</span>
            </div>
          </div>
        </Card>

        <Card className={styles.colorCard}>
          <h3>Componentes</h3>
          <div className={styles.components}>
            <Input
              id="demo-input"
              placeholder="Input de ejemplo"
              icon={<SearchIcon />}
              label="Búsqueda"
            />
            <div className={styles.buttonGroup}>
              <Button variant="primary">Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline">Outline</Button>
            </div>
          </div>
        </Card>

        <Card className={styles.colorCard}>
          <h3>Texto y Contraste</h3>
          <div className={styles.textDemo}>
            <p className={styles.textPrimary}>Texto Primario - Blanco puro</p>
            <p className={styles.textSecondary}>
              Texto Secundario - Gris claro
            </p>
            <p className={styles.textMuted}>Texto Muted - Gris más oscuro</p>
          </div>
        </Card>

        <Card className={styles.colorCard}>
          <h3>Bordes y Sombras</h3>
          <div className={styles.borderDemo}>
            <div className={styles.borderBox}>Borde normal</div>
            <div className={styles.borderBoxHover}>Borde hover</div>
            <div className={styles.shadowBox}>Sombra suave</div>
          </div>
        </Card>
      </div>
    </div>
  );
}
