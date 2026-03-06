import { motion, AnimatePresence } from "motion/react";
import { X } from "lucide-react";
import { useEffect } from "react";

interface ImageModalProps {
  image: { url: string; creator: string } | null;
  onClose: () => void;
}

export default function ImageModal({ image, onClose }: ImageModalProps) {
  // Close on escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [onClose]);

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (image) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [image]);

  return (
    <AnimatePresence>
      {image && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm"
          onClick={onClose}
        >
          {/* Close button */}
          <motion.button
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            exit={{ scale: 0, rotate: 180 }}
            transition={{ duration: 0.3 }}
            className="absolute top-4 right-4 z-50 bg-yellow-400 text-[#2a1810] p-3 rounded-full hover:bg-yellow-300 transition-colors"
            onClick={onClose}
          >
            <X className="w-8 h-8" />
          </motion.button>

          {/* Image container */}
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.5, opacity: 0 }}
            transition={{ duration: 0.4, type: "spring" }}
            className="relative max-w-7xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={image.url}
              alt={`Screenshot by ${image.creator}`}
              className="w-full h-auto max-h-[85vh] object-contain rounded-lg border-4 border-yellow-400"
            />
            
            {/* Creator info at bottom */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.3, delay: 0.2 }}
              className="absolute bottom-4 left-4 bg-[#1a0f08]/90 backdrop-blur-sm px-6 py-3 rounded-lg border-2 border-yellow-400"
              style={{ fontFamily: 'Minecraft, MinecraftRegular, monospace' }}
            >
              <p className="text-yellow-300 text-sm">Створив(ла):</p>
              <p className="text-yellow-400 font-bold text-xl">{image.creator}</p>
            </motion.div>

            {/* Click anywhere hint */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3, delay: 0.4 }}
              className="absolute top-4 left-1/2 transform -translate-x-1/2 text-yellow-300/60 text-sm"
              style={{ fontFamily: 'Minecraft, MinecraftRegular, monospace' }}
            >
              Натисніть будь-де для закриття
            </motion.p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}