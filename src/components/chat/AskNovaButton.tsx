"use client";

import { Sparkles } from "lucide-react";
import { buttonClass } from "@/components/ui/Button";
import { openChat } from "./ChatWidget";

export function AskNovaButton({
  prompt,
  label = "Ask our AI assistant",
  variant = "ghost",
  size = "lg",
}: {
  prompt?: string;
  label?: string;
  variant?: "primary" | "secondary" | "gold" | "ghost";
  size?: "md" | "lg";
}) {
  return (
    <button type="button" onClick={() => openChat(prompt)} className={buttonClass(variant, size)}>
      <Sparkles className="h-4 w-4 text-gold-400" aria-hidden="true" />
      {label}
    </button>
  );
}
