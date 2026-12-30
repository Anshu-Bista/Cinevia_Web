"use client";

import { useState } from "react";

interface ButtonProps {
  text: string;
  onClick?: () => void;

  fontSize?: number;
  width?: number | string;
  height?: number | string;

  backgroundColor?: string;
  foregroundColor?: string;
  borderColor?: string;

  disabled?: boolean;
}

export default function Button({
  text,
  onClick,
  fontSize = 16,
  width,
  height,
  backgroundColor = "var(--primary)",
  foregroundColor = "var(--text-primary)",
  borderColor,
  disabled = false,
}: ButtonProps) {
  const [isPressed, setIsPressed] = useState(false);
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled || !onClick}
      onPointerDown={() => setIsPressed(true)}
      onPointerUp={() => setIsPressed(false)}
      onPointerLeave={() => setIsPressed(false)}
      onPointerCancel={() => setIsPressed(false)}

      style={{
        width,
        height,
        fontSize,
        backgroundColor: isPressed ? foregroundColor : backgroundColor,
        color: isPressed ? backgroundColor : foregroundColor,
        border: borderColor ? `1px solid ${borderColor}` : "none",
      }}
      className="
        rounded-[15px]
        font-bold
        shadow-sm
        transition-colors duration-150
        active:bg-[var(--text-primary)]
        active:text-[var(--primary)]
        disabled:cursor-not-allowed
        disabled:opacity-50
        "
    >
      {text}
    </button>
  );
}
