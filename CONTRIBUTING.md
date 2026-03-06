"use client";

import { motion } from "motion/react";
import { Send } from "lucide-react";

interface ApplicationButtonProps {
  telegramUrl: string;
  className?: string;
  children?: React.ReactNode;
}

export default function ApplicationButton({ 
  telegramUrl, 
  className = "",
  children 
}: ApplicationButtonProps) {
  const handleClick = () => {
    window.open(telegramUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <motion.button
      onClick={handleClick}
      whileHover={{ scale: 1.1, y: -5 }}
      whileTap={{ scale: 0.95 }}
      className={`bg-yellow-400 text-[#2a1810] px-8 py-3 rounded-lg font-bold hover:bg-yellow-300 transition-colors shadow-lg shadow-yellow-400/50 flex items-center gap-2 ${className}`}
    >
      <Send className="w-5 h-5" />
      {children || "Подати заявку в Telegram"}
    </motion.button>
  );
}
