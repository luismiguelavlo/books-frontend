import { Header } from "../components/layout/Header";
import { Footer } from "../components/layout/Footer";
import styles from "./layout.module.css";

export default function ApplicationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Header />
      <div className={styles.page}>
        <main className={styles.main}>{children}</main>
        <Footer />
      </div>
    </>
  );
}
