import React, { useState } from "react";
import "./Inputfield.css";

export interface InputFieldProps {
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  label?: string;
  placeholder?: string;
  helperText?: string;
  errorMessage?: string;
  disabled?: boolean;
  invalid?: boolean;
  variant?: "filled" | "outlined" | "ghost";
  size?: "sm" | "md" | "lg";
  type?: "text" | "password";
}

export const InputField: React.FC<InputFieldProps> = ({
  value,
  onChange,
  label,
  placeholder,
  helperText,
  errorMessage,
  disabled,
  invalid,
  variant = "outlined",
  size = "md",
  type = "text",
}) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="inputfield-container">
      {label && <label className="inputfield-label">{label}</label>}

      <div className="inputfield-wrapper">
        <input
          type={type === "password" && showPassword ? "text" : type}
          value={value}
          onChange={onChange}
          disabled={disabled}
          placeholder={placeholder}
          aria-invalid={invalid}
          className={`inputfield-input ${size} ${variant} ${
            disabled ? "disabled" : ""
          } ${invalid ? "invalid" : ""}`}
        />

        {type === "password" && (
          <button
            type="button"
            className="inputfield-toggle"
            onClick={() => setShowPassword((prev) => !prev)}
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        )}
      </div>

      {!invalid && helperText && (
        <span className="inputfield-helper">{helperText}</span>
      )}
      {invalid && errorMessage && (
        <span className="inputfield-error">{errorMessage}</span>
      )}
    </div>
  );
};
