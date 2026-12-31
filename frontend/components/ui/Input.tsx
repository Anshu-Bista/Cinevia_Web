
import { ReactNode } from "react";
import type { UseFormRegisterReturn } from "react-hook-form";

interface InputProps {
  labelText: string;
  error?: string;
  isObscure?: boolean;
  suffixIcon?: ReactNode;
  onSuffixPressed?: () => void;
  keyboardType?: "text" | "email" | "number" | "tel";
  registration?: UseFormRegisterReturn;
}

export default function Input({
  labelText,
  error = "",
  isObscure = false,
  suffixIcon,
  onSuffixPressed,
  keyboardType = "text",
  registration,
}: InputProps) {
  return (
    <div className="w-full">
      <div className="relative">
        <input
          {...registration}
          type={isObscure ? "password" : keyboardType}
          placeholder=" "
          aria-label={labelText}
          aria-invalid={!!error}
          className={`peer h-[45px] w-full rounded-[15px]
            bg-white/70 focus:bg-white
            px-4 pr-12 text-black outline-none
            placeholder-transparent transition-colors duration-200 ${
              error ? "border border-error" : "border border-secondary"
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
          onSuffixPressed ? (
            <button
              type="button"
              onClick={onSuffixPressed}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-secondary"
            >
              {suffixIcon}
            </button>
          ) : (
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-secondary">
              {suffixIcon}
            </span>
          )
        )}
      </div>

      {error && <p className="mt-1 text-sm text-error">{error}</p>}
    </div>
  );
}
