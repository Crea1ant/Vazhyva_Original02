"use client";

import { motion } from "motion/react";
import { Youtube, Upload } from "lucide-react";
import Link from "next/link";
import ApplicationButton from "./ApplicationButton";
import { TELEGRAM_URL, YOUTUBE_URL } from "@/lib/constants";

export default function HeroSection() {
  return (
    <motion.section 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="relative py-20 px-4 text-center overflow-hidden"
    >
      {/* Animated background pattern */}
      <div className="absolute inset-0 opacity-10">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-24 h-24 border-4 border-yellow-400"
            style={{
              left: `${(i * 15) + 10}%`,
              top: `${(i % 2) * 50}%`,
            }}
            animate={{
              y: [0, -20, 0],
              rotate: [0, 5, 0],
            }}
            transition={{
              duration: 3 + i * 0.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-4xl mx-auto">
        <motion.h1 
          className="text-5xl md:text-7xl mb-6"
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          whileHover={{ scale: 1.05 }}
        >
          Ласкаво просимо на Важива SMP
        </motion.h1>
        <motion.p 
          className="text-xl md:text-2xl text-yellow-400/80 mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          Приєднуйтесь до нашої спільноти та створюйте незабутні пригоди разом!
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex gap-4 justify-center items-center flex-wrap"
        >
          <ApplicationButton telegramUrl={TELEGRAM_URL}>
            Приєднатися до сервера
          </ApplicationButton>
          
          <div className="flex gap-3">
            <motion.a
              href={YOUTUBE_URL}
              whileHover={{ scale: 1.2, rotate: 5 }}
              whileTap={{ scale: 0.9 }}
              className="bg-[#1a0f08] p-3 rounded-lg hover:bg-yellow-400/20 transition-colors border-2 border-yellow-400"
              aria-label="YouTube Channel"
            >
              <Youtube className="w-6 h-6" />
            </motion.a>
            <Link href="/upload">
              <motion.div
                whileHover={{ scale: 1.2, rotate: -5 }}
                whileTap={{ scale: 0.9 }}
                className="bg-[#1a0f08] p-3 rounded-lg hover:bg-yellow-400/20 transition-colors border-2 border-yellow-400 cursor-pointer"
                aria-label="Upload Screenshot"
              >
                <Upload className="w-6 h-6" />
              </motion.div>
            </Link>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}