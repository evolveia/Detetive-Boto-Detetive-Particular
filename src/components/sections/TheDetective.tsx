import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import { getDriveImageUrl } from '../../lib/utils';

export function TheDetective() {
  const { t } = useTranslation();
  const BOTO_IMG = getDriveImageUrl('1x436rV2LgpiEv_mOmnTjjXuRmOKB5QyJ');

  return (
    <section id="detective" className="relative py-16 md:py-20 lg:py-24 bg-noir-black border-t border-noir-brown border-ornament overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(35,24,21,0.5)_0%,rgba(9,7,5,1)_100%)] pointer-events-none" />
      <div className="absolute inset-0 bg-noise opacity-30" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1 }}
            className="order-2 lg:order-1 lg:col-span-5 flex flex-col justify-center"
          >
            <div className="flex items-center space-x-4 mb-6">
              <div className="h-px w-12 bg-noir-gold" />
              <img src={getDriveImageUrl('1pgLYSIF1xbUsLwF2z9-ji4mOQ5Mn3fMM')} alt="Hat icon" className="w-8 h-8 opacity-50 filter grayscale contrast-200 sepia" />
              <div className="h-px w-12 bg-noir-gold" />
            </div>
            
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-cinzel-dec font-bold text-noir-ivory mb-4 text-glow">
              {t('detective.title')}
            </h2>
            
            <h3 className="text-xl md:text-2xl font-cinzel text-noir-gold mb-8 tracking-widest uppercase">
              {t('detective.subtitle')}
            </h3>
            
            <p className="text-lg md:text-xl text-noir-paper/80 leading-relaxed font-lora max-w-lg">
              {t('detective.description')}
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2 }}
            className="order-1 lg:order-2 lg:col-span-7 relative h-[450px] md:h-[600px] w-full flex justify-end"
          >
            {/* Ambient light behind character */}
            <div className="absolute inset-0 bg-noir-gold/20 blur-[100px] rounded-full top-1/4 scale-75" />
            
            <img 
              src={BOTO_IMG} 
              alt="Detetive Boto" 
              className="w-full h-full object-contain object-right-bottom drop-shadow-[0_0_30px_rgba(0,0,0,0.8)]"
            />
            
            {/* Foreground fog */}
            <div className="absolute bottom-0 inset-x-0 h-1/3 bg-gradient-to-t from-noir-black to-transparent" />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
