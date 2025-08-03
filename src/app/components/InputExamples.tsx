"use client";

import React, { useState } from "react";
import { Input } from "./ui/input/Input";
import {
  SearchIcon,
  UserIcon,
  EmailIcon,
  LockIcon,
  EyeIcon,
  EyeOffIcon,
  PhoneIcon,
  BookIcon,
  CalendarIcon,
  LocationIcon,
  HeartIcon,
  StarIcon,
  TagIcon,
} from "./ui/IconSet";
import { Card } from "./ui/card/Card";
import styles from "./InputExamples.module.css";

export function InputExamples() {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    search: "",
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Ejemplos de Input</h2>

      <div className={styles.grid}>
        {/* Input básico */}
        <Card className={styles.example}>
          <h3>Input Básico</h3>
          <Input
            id="basic-input"
            placeholder="Escribe algo aquí..."
            label="Nombre"
            value={formData.name}
            onChange={(e) => handleInputChange("name", e.target.value)}
          />
        </Card>

        {/* Input con icono izquierdo */}
        <Card className={styles.example}>
          <h3>Con Icono Izquierdo</h3>
          <Input
            id="search-input"
            placeholder="Buscar libros..."
            label="Búsqueda"
            icon={<SearchIcon />}
            iconPosition="left"
            value={formData.search}
            onChange={(e) => handleInputChange("search", e.target.value)}
          />
        </Card>

        {/* Input con icono derecho */}
        <Card className={styles.example}>
          <h3>Con Icono Derecho</h3>
          <Input
            id="user-input"
            placeholder="Tu nombre"
            label="Usuario"
            icon={<UserIcon />}
            iconPosition="right"
            value={formData.name}
            onChange={(e) => handleInputChange("name", e.target.value)}
          />
        </Card>

        {/* Input con error */}
        <Card className={styles.example}>
          <h3>Con Error</h3>
          <Input
            id="email-input"
            placeholder="ejemplo@email.com"
            label="Email"
            icon={<EmailIcon />}
            error="Por favor ingresa un email válido"
            value={formData.email}
            onChange={(e) => handleInputChange("email", e.target.value)}
          />
        </Card>

        {/* Input de contraseña */}
        <Card className={styles.example}>
          <h3>Contraseña</h3>
          <div className={styles.passwordContainer}>
            <Input
              id="password-input"
              type={showPassword ? "text" : "password"}
              placeholder="Tu contraseña"
              label="Contraseña"
              icon={<LockIcon />}
              iconPosition="left"
              value={formData.password}
              onChange={(e) => handleInputChange("password", e.target.value)}
            />
            <button
              type="button"
              className={styles.togglePassword}
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <EyeOffIcon /> : <EyeIcon />}
            </button>
          </div>
        </Card>

        {/* Input con diferentes tamaños */}
        <Card className={styles.example}>
          <h3>Diferentes Tamaños</h3>
          <Input
            id="phone-small"
            placeholder="Tamaño pequeño"
            size="sm"
            icon={<PhoneIcon />}
            value={formData.phone}
            onChange={(e) => handleInputChange("phone", e.target.value)}
          />
          <Input
            id="phone-medium"
            placeholder="Tamaño mediano (default)"
            size="md"
            icon={<PhoneIcon />}
            value={formData.phone}
            onChange={(e) => handleInputChange("phone", e.target.value)}
          />
          <Input
            id="phone-large"
            placeholder="Tamaño grande"
            size="lg"
            icon={<PhoneIcon />}
            value={formData.phone}
            onChange={(e) => handleInputChange("phone", e.target.value)}
          />
        </Card>

        {/* Input con diferentes variantes */}
        <Card className={styles.example}>
          <h3>Diferentes Variantes</h3>
          <Input
            id="variant-default"
            placeholder="Variante default"
            variant="default"
            icon={<UserIcon />}
            value={formData.name}
            onChange={(e) => handleInputChange("name", e.target.value)}
          />
          <Input
            id="variant-filled"
            placeholder="Variante filled"
            variant="filled"
            icon={<EmailIcon />}
            value={formData.email}
            onChange={(e) => handleInputChange("email", e.target.value)}
          />
          <Input
            id="variant-outline"
            placeholder="Variante outline"
            variant="outline"
            icon={<PhoneIcon />}
            value={formData.phone}
            onChange={(e) => handleInputChange("phone", e.target.value)}
          />
        </Card>

        {/* Input deshabilitado */}
        <Card className={styles.example}>
          <h3>Input Deshabilitado</h3>
          <Input
            id="disabled-input"
            placeholder="No puedes escribir aquí"
            label="Campo Deshabilitado"
            disabled
            icon={<UserIcon />}
            value="Valor fijo"
          />
        </Card>

        {/* Más ejemplos con nuevos iconos */}
        <Card className={styles.example}>
          <h3>Libro</h3>
          <Input
            id="book-input"
            placeholder="Título del libro"
            label="Libro"
            icon={<BookIcon />}
            value={formData.name}
            onChange={(e) => handleInputChange("name", e.target.value)}
          />
        </Card>

        <Card className={styles.example}>
          <h3>Etiqueta</h3>
          <Input
            id="tag-input"
            placeholder="Agregar etiqueta"
            label="Etiqueta"
            icon={<TagIcon />}
            value={formData.name}
            onChange={(e) => handleInputChange("name", e.target.value)}
          />
        </Card>

        <Card className={styles.example}>
          <h3>Fecha</h3>
          <Input
            id="date-input"
            placeholder="Selecciona una fecha"
            label="Fecha"
            icon={<CalendarIcon />}
            type="date"
            value={formData.name}
            onChange={(e) => handleInputChange("name", e.target.value)}
          />
        </Card>

        <Card className={styles.example}>
          <h3>Ubicación</h3>
          <Input
            id="location-input"
            placeholder="Tu ubicación"
            label="Ubicación"
            icon={<LocationIcon />}
            value={formData.name}
            onChange={(e) => handleInputChange("name", e.target.value)}
          />
        </Card>

        <Card className={styles.example}>
          <h3>Favorito</h3>
          <Input
            id="favorite-input"
            placeholder="Tu libro favorito"
            label="Favorito"
            icon={<HeartIcon />}
            iconPosition="right"
            value={formData.name}
            onChange={(e) => handleInputChange("name", e.target.value)}
          />
        </Card>

        <Card className={styles.example}>
          <h3>Calificación</h3>
          <Input
            id="rating-input"
            placeholder="Califica de 1 a 5"
            label="Calificación"
            icon={<StarIcon />}
            type="number"
            min="1"
            max="5"
            value={formData.name}
            onChange={(e) => handleInputChange("name", e.target.value)}
          />
        </Card>
      </div>
    </div>
  );
}
