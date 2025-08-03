/**
 * Constantes de la aplicación
 */

export const APP_CONFIG = {
  name: "Books App",
  description: "Una aplicación moderna para gestionar tu biblioteca personal",
  version: "1.0.0",
  author: "Tu Nombre",
} as const;

export const ROUTES = {
  home: "/",
  books: "/books",
  about: "/about",
  book: (id: string) => `/books/${id}`,
} as const;

export const API_ENDPOINTS = {
  books: "/api/books",
  book: (id: string) => `/api/books/${id}`,
} as const;

export const THEME_STORAGE_KEY = "theme";

export const BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
} as const;
