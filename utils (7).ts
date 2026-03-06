"use client";

import { useState } from "react";
import { motion } from "motion/react";
import SeasonSection from "./SeasonSection";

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

interface GalleryProps {
  seasons: Season[];
  onImageClick: (image: { url: string; creator: string; title?: string }) => void;
}

export default function Gallery({ seasons, onImageClick }: GalleryProps) {
  const [activeSection, setActiveSection] = useState<number | null>(null);

  return (
    <div className="space-y-16">
      {seasons.map((season, index) => (
        <SeasonSection
          key={season.id}
          season={season}
          index={index}
          isActive={activeSection === season.id}
          onToggle={() => setActiveSection(activeSection === season.id ? null : season.id)}
          onImageClick={(image) => onImageClick({ ...image, title: season.title })}
        />
      ))}
    </div>
  );
}
