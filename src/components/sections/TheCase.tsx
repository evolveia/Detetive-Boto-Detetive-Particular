import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import { Search } from 'lucide-react';
import { getDriveImageUrl } from '../../lib/utils';

export function TheCase() {
  const { t } = useTranslation();
  
  // Using the case image for the evidence board
  const BOARD_BG = getDriveImageUrl('13WhZeX7PceCFnbZ0R2-UbXG55wJn1lyy');
  const IARA_IMG = getDriveImageUrl('1c3jpcHOfcx4Yw6teZHepNxRqoIszLX5O');

  return (
    <section id="case" className="relative py-24 bg-noir-brown border-t border-noir-bronze border-ornament overflow-hidden">
      
      {/* Texture Background */}
      <div 
        className="absolute inset-0 opacity-20 bg-cover bg-center mix-blend-overlay"
        style={{ backgroundImage: `url(${BOARD_BG})` }}
      />
      <div className="absolute inset-0 bg-noise opacity-50 mix-blend-overlay" />
      <div className="absolute inset-0 bg-gradient-to-r from-noir-black via-transparent to-noir-black/50" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Left Text */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="flex flex-col justify-center"
          >
            <div className="flex items-center space-x-3 mb-4">
              <img src={getDriveImageUrl('1pgLYSIF1xbUsLwF2z9-ji4mOQ5Mn3fMM')} alt="Icon" className="w-6 h-6 opacity-60 sepia" />
              <span className="font-cinzel text-sm tracking-[0.3em] text-noir-gold uppercase">
                {t('case.title')}
              </span>
            </div>
            
            <h2 className="text-4xl md:text-6xl font-cormorant font-bold text-noir-pink mb-8 leading-none">
              {t('case.headline')}
            </h2>
            
            <p className="text-xl text-noir-paper/90 mb-10 font-lora max-w-md">
              {t('case.description')}
            </p>

            <div>
              <button className="group relative px-8 py-4 border border-noir-burgundy/50 bg-noir-burgundy/20 text-noir-pink font-cinzel text-sm tracking-[0.2em] overflow-hidden flex items-center transition-all hover:bg-noir-burgundy/40">
                <Search className="w-4 h-4 mr-3" />
                <span>{t('case.button')}</span>
              </button>
            </div>
          </motion.div>

          {/* Right Investigative Board */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2 }}
            className="relative h-[500px] md:h-[600px] w-full flex items-center justify-center"
          >
            {/* Elegant outer wooden/metallic frame */}
            <div className="relative w-full h-full border-4 border-noir-bronze/50 rounded-md overflow-hidden shadow-2xl shadow-black/90 group bg-noir-black">
              {/* Evidence board image */}
              <img 
                src={BOARD_BG} 
                alt="Evidence Case Board" 
                className="w-full h-full object-cover filter contrast-[1.05] brightness-90 group-hover:scale-105 group-hover:brightness-100 transition-all duration-700 ease-out"
              />
              {/* Vignette overlays and ambient glow */}
              <div className="absolute inset-0 bg-gradient-to-t from-noir-black/50 via-transparent to-noir-black/20 pointer-events-none" />
              <div className="absolute inset-0 bg-noise opacity-15 pointer-events-none" />
              
              {/* Overlay Badge */}
              <div className="absolute bottom-4 left-4 bg-noir-black/85 backdrop-blur-md px-4 py-2 border border-noir-gold/30 text-[10px] font-cinzel text-noir-gold tracking-[0.25em] uppercase shadow-md">
                {t('case.board_label', 'EVIDENCE BOARD — VER-O-PESO DISTRICT')}
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
