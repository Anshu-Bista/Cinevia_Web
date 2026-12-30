
"use client";

import { ReactNode, useState } from "react";

interface InputProps {
  value: string;
  onChange: (value: string) => void;
  labelText: string;
  errorText: string;
  isObscure?: boolean;
  suffixIcon?: ReactNode;
  onSuffixPressed?: () => void;
  validator?: (value: string) => string | null;
  keyboardType?: "text" | "email" | "number" | "tel";
}

export default function Input({
  value,
  onChange,
  labelText,
  errorText,
  isObscure = false,
  suffixIcon,
  onSuffixPressed,
  validator,
  keyboardType = "text",
}: InputProps) {
  const [error, setError] = useState("");

  const validateInput = () => {
    if (validator) {
      setError(validator(value) ?? "");
    } else {
      setError(value.trim() === "" ? errorText : "");
    }
  };

  return (
    <div className="w-full">
      <div className="relative">
        <input
          type={isObscure ? "password" : keyboardType}
          value={value}
          onChange={(e) => {
            onChange(e.target.value);
            if (error) setError("");
          }}
          onBlur={validateInput}
          placeholder=" "
          aria-label={labelText}
          aria-invalid={!!error}
          className={`peer h-[45px] w-full rounded-[15px] bg-white
            px-4 pr-12 text-black outline-none
            placeholder-transparent transition-colors duration-200 ${
              error ? "border border-black" : "border border-secondary"
            } focus:border-primary focus:ring-1 focus:ring-primary`}
        />

        <label
          className="
            pointer-events-none absolute left-4 top-1/2
            -translate-y-1/2 text-secondary
            transition-all duration-200
            peer-focus:top-0
            peer-focus:text-sm
            peer-focus:font-bold
            peer-[:not(:placeholder-shown)]:top-0
            peer-[:not(:placeholder-shown)]:text-sm
            peer-[:not(:placeholder-shown)]:font-bold
          "
        >
          {labelText}
        </label>

        {suffixIcon && (
          <button
            type="button"
            onClick={onSuffixPressed}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-secondary"
          >
            {suffixIcon}
          </button>
        )}
      </div>

      {error && <p className="mt-1 text-sm text-error">{error}</p>}
    </div>
  );
}
