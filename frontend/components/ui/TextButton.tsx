"use client";

import { useState } from "react";

interface TextButtonProps {
  text: string;
  onClick: () => void;

  textColor?: string;
  pressedBorderColor?: string;
  fontSize?: number;
}

export default function TextButton({
  text,
  onClick,

  textColor = "var(--secondary)",
  pressedBorderColor = "var(--primary-light)",
  fontSize = 16,
}: TextButtonProps) {
  const [isPressed, setIsPressed] = useState(false);

  return (
    <button
      type="button"
      onClick={onClick}
      onPointerDown={() => setIsPressed(true)}
      onPointerUp={() => setIsPressed(false)}
      onPointerLeave={() => setIsPressed(false)}
      onPointerCancel={() => setIsPressed(false)}
      style={{
        color: textColor,
        fontSize,
        border: isPressed
          ? `2px solid ${pressedBorderColor}`
          : "2px solid transparent",
      }}
      className="
        rounded-md px-3 py-2
        transition-colors duration-150
      "
    >
      {text}
    </button>
  );
}
