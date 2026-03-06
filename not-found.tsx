import { motion } from "motion/react";
import { ChevronDown } from "lucide-react";

interface Image {
  url: string;
  creator: string;
}

interface Season {
  id: number;
  title: string;
  description: string;
  images: Image[];
}

interface SeasonSectionProps {
  season: Season;
  index: number;
  isActive: boolean;
  onToggle: () => void;
  onImageClick: (image: Image) => void;
}

export default function SeasonSection({ 
  season, 
  index, 
  isActive, 
  onToggle, 
  onImageClick 
}: SeasonSectionProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      className="bg-[#1a0f08] rounded-lg border-4 border-yellow-400 overflow-hidden"
    >
      {/* Season Header - Clickable */}
      <motion.button
        onClick={onToggle}
        className="w-full px-6 py-6 flex items-center justify-between transition-colors hover:bg-yellow-400/10"
      >
        <h3 className="text-3xl text-yellow-300 text-left">{season.title}</h3>
        <motion.div
          animate={{ rotate: isActive ? 180 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <ChevronDown className="w-8 h-8 text-yellow-400" />
        </motion.div>
      </motion.button>

      {/* Season Content */}
      <motion.div
        initial={false}
        animate={{
          height: isActive ? "auto" : 0,
          opacity: isActive ? 1 : 0,
        }}
        transition={{ duration: 0.4 }}
        className="overflow-hidden"
      >
        <div className="px-6 pb-6">
          {/* Description */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: isActive ? 1 : 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
            className="text-yellow-400/80 text-lg mb-8"
          >
            {season.description}
          </motion.p>

          {/* Images Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {season.images.map((image, imgIndex) => (
              <motion.div
                key={imgIndex}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: isActive ? 1 : 0, scale: isActive ? 1 : 0.9 }}
                transition={{ duration: 0.4, delay: 0.2 + imgIndex * 0.1 }}
                whileHover={{ scale: 1.05, y: -5, rotateZ: 2 }}
                className="group cursor-pointer"
                onClick={() => onImageClick(image)}
              >
                <div className="relative rounded-lg overflow-hidden border-2 border-yellow-400 bg-yellow-400/10">
                  <motion.img
                    src={image.url}
                    alt={`Screenshot by ${image.creator}`}
                    className="w-full h-64 object-cover"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.5 }}
                  />
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    className="absolute inset-0 bg-black/60 flex items-center justify-center transition-opacity"
                  >
                    <motion.span 
                      initial={{ scale: 0.8 }}
                      whileHover={{ scale: 1 }}
                      className="text-white text-xl font-bold"
                    >
                      Натисніть для перегляду
                    </motion.span>
                  </motion.div>
                </div>
                
                {/* Creator Info */}
                <motion.div 
                  className="mt-3 px-4 py-2 bg-yellow-400/10 rounded-lg border border-yellow-400/30"
                  whileHover={{ borderColor: "rgb(251, 191, 36)" }}
                >
                  <p className="text-yellow-300 text-sm">Створив(ла):</p>
                  <p className="text-yellow-400 font-bold">{image.creator}</p>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}