import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import { getDriveImageUrl, BOTO_SITE_LOGO, STEAM_LOGO_WHITE } from '../../lib/utils';

export function CallToAction() {
  const { t } = useTranslation();
  const GAME_LOGO = BOTO_SITE_LOGO;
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
          className="flex justify-center"
        >
          <a 
            href="https://store.steampowered.com/app/4874530/Detective_Boto_Belle_Memoir/" 
            target="_blank" 
            rel="noreferrer"
            className="w-full sm:w-auto group relative px-12 py-5 border border-noir-pink/50 bg-noir-burgundy/80 text-white font-cinzel text-sm md:text-base tracking-[0.2em] overflow-hidden flex items-center justify-center shadow-[0_0_20px_rgba(107,46,42,0.6)]"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-noir-burgundy to-noir-pink opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <span className="relative z-10 flex items-center space-x-3">
              <img src={STEAM_LOGO_WHITE} alt="Steam" className="w-6 h-6 object-contain" />
              <span>{t('hero.wishlist')}</span>
            </span>
          </a>
        </motion.div>
        
        <div className="mt-16">
          <div className="text-noir-gold/40 text-2xl font-cinzel">¥</div>
        </div>
      </div>
    </section>
  );
}
