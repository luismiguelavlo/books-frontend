"use client";
import { ThemeToggle } from "../../../presentation/components/ThemeToggle";
import { Button } from "../ui/button/Button";
import { BellIcon, SearchIcon, UserIcon } from "../ui/IconSet";
import { Input } from "../ui/input/Input";
import styles from "./Header.module.css";

export function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.left}>
          <div className={styles.logo}>
            <h1>📚 BookVerse</h1>
          </div>
          <nav className={styles.nav}>
            <a href="/" className={styles.navLink}>
              Inicio
            </a>
            <a href="/books" className={styles.navLink}>
              Explorar
            </a>
            <a href="/about" className={styles.navLink}>
              Mi Biblioteca
            </a>
            <a href="/about" className={styles.navLink}>
              Recomendaciones
            </a>
          </nav>
        </div>
        <div className={styles.right}>
          <Input
            className={styles.searchInput}
            id="search-input"
            placeholder="Buscar libros..."
            icon={<SearchIcon />}
            iconPosition="left"
            value={""}
            onChange={() => {}}
          />
          <ThemeToggle />
          <Button
            variant="outline"
            size="md"
            className={styles.notificationButton}
          >
            <BellIcon size={20} />
            <span className={styles.notificationBadge}>3</span>
          </Button>

          <Button variant="outline" size="md" className={styles.loginButton}>
            <UserIcon size={20} />
            <span>Iniciar sesión</span>
          </Button>
        </div>
      </div>
    </header>
  );
}
