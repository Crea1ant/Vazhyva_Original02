"use client";

import { useState } from "react";
import { motion } from "motion/react";
import SplashScreen from "@/components/SplashScreen";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import Gallery from "@/components/Gallery";
import ImageModal from "@/components/ImageModal";

// Season data with images and player information
const seasons = [
  {
    id: 1,
    title: "Сезон 1: Початок",
    description: "Перший сезон нашого SMP серверу, де все почалося. Гравці створили свої перші бази, встановили торгові зв'язки та заклали основу для майбутніх пригод.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1706395538832-8a40b749524d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5lY3JhZnQlMjBsYW5kc2NhcGUlMjBidWlsZHxlbnwxfHx8fDE3NzI1NjEyNjd8MA&ixlib=rb-4.1.0&q=80&w=1080",
        creator: "Steve_Builder",
      },
      {
        url: "https://images.unsplash.com/photo-1769426702799-276c1986b5f3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5lY3JhZnQlMjB2aWxsYWdlJTIwY29uc3RydWN0aW9ufGVufDF8fHx8MTc3MjU2MTI2N3ww&ixlib=rb-4.1.0&q=80&w=1080",
        creator: "Alex_Master",
      },
    ],
  },
  {
    id: 2,
    title: "Сезон 2: Епоха Розквіту",
    description: "Другий сезон приніс нові виклики і можливості. Гравці побудували величні замки, автоматичні ферми та створили унікальні міні-ігри.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1606048683263-ce0673504920?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5lY3JhZnQlMjBjYXN0bGUlMjBhcmNoaXRlY3R1cmV8ZW58MXx8fHwxNzcyNTYxMjY3fDA&ixlib=rb-4.1.0&q=80&w=1080",
        creator: "Enderman_Pro",
      },
      {
        url: "https://images.unsplash.com/photo-1759663174469-f1e2a7a4bdcb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5lY3JhZnQlMjBjcmVhdGl2ZSUyMHdvcmxkfGVufDF8fHx8MTc3MjU2MTI2N3ww&ixlib=rb-4.1.0&q=80&w=1080",
        creator: "Creeper_Queen",
      },
    ],
  },
  {
    id: 3,
    title: "Сезон 3: Нові Горизонти",
    description: "Третій сезон запропонував нові можливості з модами та плагінами. Спільнота розрослася, а будівлі стали ще більш вражаючими.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1759663174515-9057d83c8b8f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5lY3JhZnQlMjBmYW50YXN5JTIwYnVpbGRpbmd8ZW58MXx8fHwxNzcyNTYxMjY4fDA&ixlib=rb-4.1.0&q=80&w=1080",
        creator: "Diamond_Digger",
      },
      {
        url: "https://images.unsplash.com/photo-1723612955177-96010a7a0cc0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5lY3JhZnQlMjBzZXJ2ZXIlMjBjb21tdW5pdHl8ZW58MXx8fHwxNzcyNTYxMjY4fDA&ixlib=rb-4.1.0&q=80&w=1080",
        creator: "Redstone_Wizard",
      },
    ],
  },
];

export default function Home() {
  const [selectedImage, setSelectedImage] = useState<{url: string; creator: string; title?: string} | null>(null);
  const [showSplash, setShowSplash] = useState(true);

  if (showSplash) {
    return <SplashScreen onComplete={() => setShowSplash(false)} />;
  }

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen"
    >
      <Header />
      <HeroSection />

      {/* Seasons Gallery Section */}
      <section className="py-16 px-4 relative">
        {/* Parallax background elements */}
        <motion.div 
          className="absolute inset-0 pointer-events-none overflow-hidden"
          style={{ opacity: 0.05 }}
        >
          {[...Array(10)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-32 h-32 border-4 border-yellow-400"
              style={{
                left: `${(i * 20) % 100}%`,
                top: `${(i * 30) % 100}%`,
              }}
              animate={{
                y: [0, -50, 0],
                rotate: [0, 180, 360],
              }}
              transition={{
                duration: 5 + i,
                repeat: Infinity,
                ease: "linear",
              }}
            />
          ))}
        </motion.div>

        <div className="max-w-6xl mx-auto relative z-10">
          <motion.h2 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl mb-12 text-center"
          >
            Наші Сезони
          </motion.h2>
          
          <Gallery seasons={seasons} onImageClick={setSelectedImage} />
        </div>
      </section>

      {/* Footer */}
      <motion.footer 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="py-8 px-4 text-center border-t-2 border-yellow-400/20 relative overflow-hidden"
      >
        {/* Animated footer decoration */}
        <div className="absolute inset-0 opacity-5">
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-16 h-16 border-2 border-yellow-400"
              style={{
                left: `${i * 25}%`,
                bottom: "-8px",
              }}
              animate={{
                y: [0, -20, 0],
              }}
              transition={{
                duration: 2 + i * 0.3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>
        <p className="text-yellow-400/60 relative z-10">© 2026 Важива SMP. Всі права захищені.</p>
      </motion.footer>

      {/* Image Modal */}
      <ImageModal
        image={selectedImage}
        onClose={() => setSelectedImage(null)}
      />
    </motion.div>
  );
}
