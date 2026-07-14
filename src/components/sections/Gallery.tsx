import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'motion/react';
import { X, ZoomIn } from 'lucide-react';
import { getDriveImageUrl } from '../../lib/utils';

export function Gallery() {
  const { t } = useTranslation();
  const [selectedImg, setSelectedImg] = useState<string | null>(null);

  const images = [
    getDriveImageUrl('1tnjm3OUveN7EICTHkbSFxq_aA525241a'),
    getDriveImageUrl('1xSxJ_lK-GPoR8J7Yhg3J3D5otE-qInL0'),
    getDriveImageUrl('1Md0SlPfGn1oJxKl6dh1Nh-qh_D37sy6S'),
    getDriveImageUrl('1PrZF1qZZGcclDJRLirwOgCWt5vXWOglx'),
    getDriveImageUrl('1MFl7k-T5Gvh0gZ5H-YPlKoHVaEuFpEyX'),
    getDriveImageUrl('1biBGIJ79U2mLSwz_P9QnXYXuJb04WdT_')
  ];

  return (
    <section id="gallery" className="relative py-24 bg-noir-black border-t border-noir-brown border-ornament overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-cinzel-dec font-bold text-noir-gold mb-4 text-glow"
          >
            {t('gallery.title')}
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="font-lora text-noir-paper text-lg"
          >
            {t('gallery.subtitle')}
          </motion.p>
          <div className="flex justify-center mt-6">
             <img src={getDriveImageUrl('1pgLYSIF1xbUsLwF2z9-ji4mOQ5Mn3fMM')} alt="Icon" className="w-6 h-6 opacity-60 sepia" />
          </div>
        </div>

        {/* Masonry Grid (simulated with CSS columns) */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {images.map((src, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: (idx % 3) * 0.1 }}
              className="relative group overflow-hidden border border-noir-gold/20 cursor-pointer break-inside-avoid"
              onClick={() => setSelectedImg(src)}
            >
              <img 
                src={src} 
                alt={`Gallery ${idx}`} 
                className="w-full h-auto object-cover filter sepia-[0.3] group-hover:sepia-0 group-hover:scale-105 transition-all duration-700"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-noir-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-sm">
                <ZoomIn className="w-10 h-10 text-noir-gold" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-noir-black/95 backdrop-blur-xl flex items-center justify-center p-4 md:p-12"
            onClick={() => setSelectedImg(null)}
          >
            <button 
              className="absolute top-6 right-6 text-noir-gold hover:text-white transition-colors"
              onClick={() => setSelectedImg(null)}
            >
              <X size={32} />
            </button>
            <motion.img 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              src={selectedImg} 
              alt="Lightbox" 
              className="max-w-full max-h-full object-contain border border-noir-gold/30 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
      
    </section>
  );
}
