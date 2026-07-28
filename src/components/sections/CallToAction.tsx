import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import { Play } from 'lucide-react';
import { getDriveImageUrl } from '../../lib/utils';

export function CallToAction() {
  const { t } = useTranslation();
  const GAME_LOGO = getDriveImageUrl('1pgLYSIF1xbUsLwF2z9-ji4mOQ5Mn3fMM');
  const BG = getDriveImageUrl('1Md0SlPfGn1oJxKl6dh1Nh-qh_D37sy6S'); // Cinematic BG

  // Break the CTA text to highlight specific words
  const ctaText = t('cta.text').split(',');
  const part1 = ctaText[0] || t('cta.text');
  const part2 = ctaText.length > 1 ? ctaText.slice(1).join(',') : '';

  return (
    <section className="relative py-32 bg-noir-black border-t border-noir-brown border-ornament overflow-hidden flex flex-col items-center justify-center min-h-[80vh]">
      
      {/* Background */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-30 mix-blend-overlay filter sepia-[0.5]"
        style={{ backgroundImage: `url(${BG})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-noir-black via-transparent to-noir-black" />
      <div className="absolute inset-0 bg-noise opacity-30" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center flex flex-col items-center">
        
        <motion.img 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          src={GAME_LOGO} 
          alt="Detetive Boto Logo" 
          className="h-24 md:h-32 w-auto object-contain mb-12 drop-shadow-[0_0_20px_rgba(184,144,82,0.3)]"
        />

        <motion.h2 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2 }}
          className="text-4xl md:text-5xl lg:text-7xl font-cinzel-dec font-bold text-noir-ivory leading-tight mb-12 text-glow"
        >
          {part1}
          {part2 && (
            <>
              <br />
              <span className="text-noir-pink">{part2}</span>
            </>
          )}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="font-lora text-noir-paper/80 text-xl md:text-2xl mb-12"
        >
          {t('cta.subtext')}
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6"
        >
          <a 
            href="https://store.steampowered.com/app/4874530/Detective_Boto_Belle_Memoir/" 
            target="_blank" 
            rel="noreferrer"
            className="w-full sm:w-auto group relative px-12 py-5 border border-noir-pink/50 bg-noir-burgundy/80 text-white font-cinzel text-sm md:text-base tracking-[0.2em] overflow-hidden flex items-center justify-center shadow-[0_0_20px_rgba(107,46,42,0.6)]"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-noir-burgundy to-noir-pink opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <span className="relative z-10 flex items-center space-x-3">
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                <path d="M12 0C5.373 0 0 5.373 0 12c0 6.628 5.373 12 12 12 6.628 0 12-5.373 12-12C24 5.373 18.628 0 12 0zm7.42 8.784l-2.028.84a4.42 4.42 0 0 0-1.745-1.425 4.39 4.39 0 0 0-1.892-.416c-1.396 0-2.673.666-3.488 1.794L6.92 7.78c1.324-1.766 3.42-2.905 5.76-2.905 2.158 0 4.1.956 5.434 2.474l1.306-.54.343.856zm-1.815 1.706a4.346 4.346 0 0 0-.585 1.54l1.83.758a6.3 6.3 0 0 1 .84-2.22l-2.085-.863v.785zM6.666 9.878l2.25 1.73a4.423 4.423 0 0 0-.175 1.157c0 1.25.5 2.385 1.304 3.204l-2.25 1.73a7.354 7.354 0 0 1-2.185-5.343 7.323 7.323 0 0 1 1.056-2.478zM15.58 18.17l-1.83-.758a4.364 4.364 0 0 1-1.75.362 4.43 4.43 0 0 1-2.618-.865l-2.25 1.73a7.37 7.37 0 0 0 4.868 1.83 7.34 7.34 0 0 0 3.58-.925v-.774l.676-1.57h-.675z"/>
              </svg>
              <span>{t('hero.wishlist')}</span>
            </span>
          </a>

          <button className="w-full sm:w-auto group relative px-12 py-5 border border-noir-gold/50 bg-noir-black/50 text-noir-gold font-cinzel text-sm md:text-base tracking-[0.2em] overflow-hidden flex items-center justify-center backdrop-blur-sm">
            <div className="absolute inset-0 bg-noir-gold/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <span className="relative z-10 flex items-center space-x-3">
              <Play className="w-5 h-5" />
              <span>{t('hero.trailer')}</span>
            </span>
          </button>
        </motion.div>
        
        <div className="mt-16">
          <div className="text-noir-gold/40 text-2xl font-cinzel">¥</div>
        </div>
      </div>
    </section>
  );
}
