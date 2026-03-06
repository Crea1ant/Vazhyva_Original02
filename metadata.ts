import { motion } from "motion/react";
import logo from "figma:asset/89de749ee58dfc545447f4bf4a993e0b7a69446a.png";

export default function Header() {
  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className="bg-[#1a0f08] border-b-4 border-yellow-400 sticky top-0 z-50"
      style={{ fontFamily: 'Minecraft, MinecraftRegular, monospace' }}
    >
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <motion.div
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.2 }}
          className="flex items-center gap-4"
        >
          <img src={logo} alt="Важива Logo" className="h-12 md:h-16 object-contain" />
          <span className="text-3xl md:text-4xl text-yellow-400 font-bold">ⲃⲁⲿυⲃⲁ</span>
        </motion.div>

        <nav className="hidden md:flex gap-6">
          {["Головна", "Сезони", "Спільнота", "Правила"].map((item, index) => (
            <motion.a
              key={item}
              href="#"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              whileHover={{ scale: 1.1 }}
              className="text-yellow-300 hover:text-yellow-400 transition-colors px-4 py-2 rounded-lg hover:bg-yellow-400/10"
            >
              {item}
            </motion.a>
          ))}
        </nav>

        <motion.button
          whileTap={{ scale: 0.95 }}
          className="md:hidden text-yellow-300 p-2"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </motion.button>
      </div>
    </motion.header>
  );
}