"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Upload, X, Image as ImageIcon } from "lucide-react";
import { toast } from "sonner";
import { MAX_FILE_SIZE, ACCEPTED_IMAGE_TYPES } from "@/lib/constants";
import { isValidImageType } from "@/lib/utils";
import type { UploadFormData } from "@/types";

interface UploadFormProps {
  onClose?: () => void;
}

export default function UploadForm({ onClose }: UploadFormProps) {
  const [formData, setFormData] = useState<UploadFormData>({
    title: "",
    author: "",
    image: null as File | null,
  });
  const [preview, setPreview] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (!isValidImageType(file.type)) {
        toast.error("Непідтримуваний формат файлу!");
        return;
      }
      
      if (file.size > MAX_FILE_SIZE) {
        toast.error("Файл занадто великий! Максимум 5MB");
        return;
      }
      
      setFormData({ ...formData, image: file });
      
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.image || !formData.title || !formData.author) {
      toast.error("Будь ласка, заповніть всі поля!");
      return;
    }

    setIsSubmitting(true);

    // Simulate upload delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    // In production, you would upload to a backend/cloud storage here
    console.log("Uploading:", formData);
    
    toast.success("Скріншот успішно завантажено!");
    
    // Reset form
    setFormData({ title: "", author: "", image: null });
    setPreview(null);
    setIsSubmitting(false);
    
    if (onClose) onClose();
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="w-full max-w-2xl mx-auto bg-[#1a0f08] border-4 border-yellow-400 rounded-lg p-6 md:p-8"
    >
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl md:text-3xl font-bold text-yellow-400">
          Завантажити Скріншот
        </h2>
        {onClose && (
          <motion.button
            whileHover={{ scale: 1.1, rotate: 90 }}
            whileTap={{ scale: 0.9 }}
            onClick={onClose}
            className="text-yellow-400 hover:text-yellow-300"
          >
            <X className="w-6 h-6" />
          </motion.button>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Image Upload */}
        <div>
          <label className="block text-yellow-300 mb-2 text-sm">
            Зображення *
          </label>
          <div className="relative">
            {preview ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="relative w-full h-64 rounded-lg overflow-hidden border-2 border-yellow-400"
              >
                <img
                  src={preview}
                  alt="Preview"
                  className="w-full h-full object-cover"
                />
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  type="button"
                  onClick={() => {
                    setPreview(null);
                    setFormData({ ...formData, image: null });
                  }}
                  className="absolute top-2 right-2 bg-red-500 text-white p-2 rounded-lg"
                >
                  <X className="w-4 h-4" />
                </motion.button>
              </motion.div>
            ) : (
              <label
                htmlFor="image-upload"
                className="flex flex-col items-center justify-center w-full h-64 border-4 border-dashed border-yellow-400/50 rounded-lg cursor-pointer hover:border-yellow-400 transition-colors bg-yellow-400/5"
              >
                <ImageIcon className="w-16 h-16 text-yellow-400/50 mb-4" />
                <p className="text-yellow-300 text-center mb-2">
                  Натисніть для вибору зображення
                </p>
                <p className="text-yellow-400/60 text-sm">
                  PNG, JPG, WEBP (макс. 5MB)
                </p>
                <input
                  id="image-upload"
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={handleImageChange}
                  className="hidden"
                />
              </label>
            )}
          </div>
        </div>

        {/* Title Input */}
        <div>
          <label htmlFor="title" className="block text-yellow-300 mb-2 text-sm">
            Назва будівлі/локації *
          </label>
          <input
            id="title"
            type="text"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            placeholder="Наприклад: Мій замок"
            className="w-full px-4 py-3 bg-[#2a1810] border-2 border-yellow-400/50 rounded-lg text-yellow-300 placeholder-yellow-400/30 focus:border-yellow-400 focus:outline-none transition-colors"
            required
          />
        </div>

        {/* Author Input */}
        <div>
          <label htmlFor="author" className="block text-yellow-300 mb-2 text-sm">
            Ваш нікнейм *
          </label>
          <input
            id="author"
            type="text"
            value={formData.author}
            onChange={(e) => setFormData({ ...formData, author: e.target.value })}
            placeholder="Наприклад: Steve_Builder"
            className="w-full px-4 py-3 bg-[#2a1810] border-2 border-yellow-400/50 rounded-lg text-yellow-300 placeholder-yellow-400/30 focus:border-yellow-400 focus:outline-none transition-colors"
            required
          />
        </div>

        {/* Submit Button */}
        <motion.button
          type="submit"
          disabled={isSubmitting}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full bg-yellow-400 text-[#2a1810] py-4 rounded-lg font-bold text-lg hover:bg-yellow-300 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {isSubmitting ? (
            <>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              >
                <Upload className="w-5 h-5" />
              </motion.div>
              Завантаження...
            </>
          ) : (
            <>
              <Upload className="w-5 h-5" />
              Завантажити
            </>
          )}
        </motion.button>
      </form>
    </motion.div>
  );
}