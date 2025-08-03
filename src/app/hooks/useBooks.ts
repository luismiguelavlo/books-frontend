"use client";

import { useState, useEffect } from "react";

interface Book {
  id: string;
  title: string;
  author: string;
  description: string;
  cover: string;
  rating: number;
}

export function useBooks() {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Simulación de datos de libros
  const mockBooks: Book[] = [
    {
      id: "1",
      title: "El Señor de los Anillos",
      author: "J.R.R. Tolkien",
      description: "Una épica aventura en la Tierra Media",
      cover: "https://via.placeholder.com/150x200",
      rating: 4.8,
    },
    {
      id: "2",
      title: "1984",
      author: "George Orwell",
      description: "Una distopía sobre el control totalitario",
      cover: "https://via.placeholder.com/150x200",
      rating: 4.5,
    },
    {
      id: "3",
      title: "Cien años de soledad",
      author: "Gabriel García Márquez",
      description: "Realismo mágico en Macondo",
      cover: "https://via.placeholder.com/150x200",
      rating: 4.7,
    },
  ];

  useEffect(() => {
    // Simular carga de datos
    const loadBooks = async () => {
      try {
        setLoading(true);
        // Simular delay de red
        await new Promise((resolve) => setTimeout(resolve, 1000));
        setBooks(mockBooks);
        setError(null);
      } catch (err) {
        setError("Error al cargar los libros");
      } finally {
        setLoading(false);
      }
    };

    loadBooks();
  }, []);

  const getBookById = (id: string) => {
    return books.find((book) => book.id === id);
  };

  const searchBooks = (query: string) => {
    if (!query.trim()) return books;

    return books.filter(
      (book) =>
        book.title.toLowerCase().includes(query.toLowerCase()) ||
        book.author.toLowerCase().includes(query.toLowerCase())
    );
  };

  return {
    books,
    loading,
    error,
    getBookById,
    searchBooks,
  };
}
