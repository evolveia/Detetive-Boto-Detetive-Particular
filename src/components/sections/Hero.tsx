import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'motion/react';
import { MousePointer2 } from 'lucide-react';
import { getDriveImageUrl, cn, STEAM_LOGO_WHITE } from '../../lib/utils';

const BACKGROUNDS = [
  getDriveImageUrl('1xSxJ_lK-GPoR8J7Yhg3J3D5otE-qInL0'),
  getDriveImageUrl('1tnjm3OUveN7EICTHkbSFxq_aA525241a'),
  getDriveImageUrl('1Md0SlPfGn1oJxKl6dh1Nh-qh_D37sy6S'),
  getDriveImageUrl('1PrZF1qZZGcclDJRLirwOgCWt5vXWOglx')
];

export function Hero() {
  const { t } = useTranslation();
  const [currentBgIndex, setCurrentBgIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentBgIndex((prev) => (prev + 1) % BACKGROUNDS.length);
    }, 6000); // Crossfade every 6 seconds
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="home" className="relative min-h-screen w-full flex flex-col justify-center overflow-hidden">
      {/* Background Slideshow */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="popLayout">
          <motion.div
            key={currentBgIndex}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 2.5, ease: "easeInOut" }}
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${BACKGROUNDS[currentBgIndex]})` }}
          />
        </AnimatePresence>
        
        {/* Cinematic Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-noir-black via-noir-black/40 to-noir-black/10 z-0 mix-blend-multiply" />
        <div className="absolute inset-0 bg-noise z-0" />
        <div className="absolute inset-0 bg-gradient-to-r from-noir-black/80 via-transparent to-transparent z-0" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full pt-32 pb-24">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-cinzel-dec font-bold text-transparent bg-clip-text bg-gradient-to-b from-noir-ivory via-noir-paper to-noir-gold mb-4 text-glow leading-[0.9]">
              {t('hero.title')}
            </h1>
            <h2 className="text-xl md:text-3xl font-cinzel-dec text-noir-pink tracking-wide mb-8">
              {t('hero.subtitle')}
            </h2>
            <p className="text-lg md:text-xl text-noir-paper/90 mb-12 max-w-lg leading-relaxed font-lora">
              {t('hero.description')}
            </p>

            <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-6">
              <a 
                href="https://store.steampowered.com/app/4874530/Detective_Boto_Belle_Memoir/" 
                target="_blank" 
                rel="noreferrer"
                className="group relative px-8 py-4 border border-noir-pink/50 bg-noir-burgundy/80 text-white font-cinzel text-sm tracking-[0.2em] overflow-hidden flex items-center shadow-[0_0_15px_rgba(107,46,42,0.6)]"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-noir-burgundy to-noir-pink opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <span className="relative z-10 flex items-center space-x-3">
                  <img src={STEAM_LOGO_WHITE} alt="Steam" className="w-5 h-5 object-contain" />
                  <span>{t('hero.wishlist')}</span>
                </span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        onClick={() => {
          const nextSection = document.getElementById('detective');
          if (nextSection) {
            nextSection.scrollIntoView({ behavior: 'smooth' });
          }
        }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center justify-center space-y-2 z-20 cursor-pointer group/scroll"
      >
        {/* Mouse icon */}
        <div className="w-5 h-8 border-2 border-noir-gold/70 rounded-full flex justify-center p-1 group-hover/scroll:border-noir-pink transition-colors">
          <motion.div 
            animate={{ y: [0, 4, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
            className="w-1 h-2 bg-noir-gold/70 group-hover/scroll:bg-noir-pink rounded-full transition-colors" 
          />
        </div>
        
        <span className="font-cinzel text-xs tracking-[0.3em] text-noir-gold/80 group-hover/scroll:text-noir-pink transition-colors uppercase text-center whitespace-nowrap">
          {t('hero.scroll')}
        </span>
        
        <div className="text-noir-gold/40 text-sm group-hover/scroll:text-noir-pink/60 transition-colors">¥</div>
      </motion.div>
    </section>
  );
}
