"use client";

import { Card } from "./ui/card/Card";
import { useBooks } from "../hooks/useBooks";
import { formatRating, truncateText } from "../lib/utils";
import styles from "./BooksPreview.module.css";

export function BooksPreview() {
  const { books, loading, error } = useBooks();

  if (loading) {
    return <div className={styles.loading}>Cargando libros...</div>;
  }

  if (error) {
    return <div className={styles.error}>{error}</div>;
  }

  return (
    <div className={styles.booksGrid}>
      {books.slice(0, 3).map((book) => (
        <Card key={book.id} className={styles.bookCard}>
          <img
            src="https://picsum.photos/300/200"
            alt={book.title}
            className={styles.bookCover}
          />
          <div className={styles.bookInfo}>
            <h3>{truncateText(book.title, 30)}</h3>
            <p className={styles.bookAuthor}>{book.author}</p>
            <p className={styles.bookDescription}>
              {truncateText(book.description, 80)}
            </p>
            <div className={styles.bookRating}>
              ⭐ {formatRating(book.rating)}
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}
