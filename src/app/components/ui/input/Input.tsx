"use client";

import React, { forwardRef, useId } from "react";
import styles from "./Input.module.css";

interface InputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
  label?: string;
  error?: string;
  icon?: React.ReactNode;
  iconPosition?: "left" | "right";
  size?: "sm" | "md" | "lg";
  variant?: "default" | "filled" | "outline";
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      error,
      icon,
      iconPosition = "left",
      size = "md",
      variant = "default",
      className,
      id,
      ...props
    },
    ref
  ) => {
    const generatedId = useId();
    const inputId = id || generatedId;

    return (
      <div className={styles.inputWrapper}>
        {label && (
          <label htmlFor={inputId} className={styles.label}>
            {label}
          </label>
        )}

        <div
          className={`${styles.inputContainer} ${styles[size]} ${
            styles[variant]
          } ${error ? styles.error : ""} ${className || ""}`}
        >
          {icon && iconPosition === "left" && (
            <span className={`${styles.icon} ${styles.iconLeft}`}>{icon}</span>
          )}

          <input
            ref={ref}
            id={inputId}
            className={`${styles.input} ${
              icon
                ? styles[
                    `withIcon${
                      iconPosition.charAt(0).toUpperCase() +
                      iconPosition.slice(1)
                    }`
                  ]
                : ""
            }`}
            {...props}
          />

          {icon && iconPosition === "right" && (
            <span className={`${styles.icon} ${styles.iconRight}`}>{icon}</span>
          )}
        </div>

        {error && <span className={styles.errorMessage}>{error}</span>}
      </div>
    );
  }
);

Input.displayName = "Input";
