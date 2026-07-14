import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import { Compass, Search, MessageSquare, GitBranch } from 'lucide-react';
import { getDriveImageUrl } from '../../lib/utils';

export function HowToPlay() {
  const { t } = useTranslation();
  
  // High-fidelity background images for the gameplay cards
  const cards = [
    {
      id: 'explore',
      icon: <Compass className="w-6 h-6 text-noir-gold" />,
      title: t('gameplay.explore_title'),
      desc: t('gameplay.explore_desc'),
      bg: getDriveImageUrl('1tnjm3OUveN7EICTHkbSFxq_aA525241a')
    },
    {
      id: 'collect',
      icon: <Search className="w-6 h-6 text-noir-gold" />,
      title: t('gameplay.collect_title'),
      desc: t('gameplay.collect_desc'),
      bg: getDriveImageUrl('1biBGIJ79U2mLSwz_P9QnXYXuJb04WdT_')
    },
    {
      id: 'interrogate',
      icon: <MessageSquare className="w-6 h-6 text-noir-gold" />,
      title: t('gameplay.interrogate_title'),
      desc: t('gameplay.interrogate_desc'),
      bg: getDriveImageUrl('1PrZF1qZZGcclDJRLirwOgCWt5vXWOglx')
    },
    {
      id: 'choose',
      icon: <GitBranch className="w-6 h-6 text-noir-gold" />,
      title: t('gameplay.choose_title'),
      desc: t('gameplay.choose_desc'),
      bg: getDriveImageUrl('1xSxJ_lK-GPoR8J7Yhg3J3D5otE-qInL0')
    }
  ];

  const BOTO_LAMP_PORTRAIT = getDriveImageUrl('1Md0SlPfGn1oJxKl6dh1Nh-qh_D37sy6S');

  return (
    <section id="features" className="relative py-28 bg-noir-black border-t border-noir-brown border-ornament overflow-hidden">
      {/* Background noir details */}
      <div className="absolute inset-0 bg-noise opacity-20 pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(184,144,82,0.05)_0%,transparent_50%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          
          {/* Left Column: Big tall atmospheric portrait */}
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="lg:col-span-5 relative min-h-[450px] lg:min-h-full rounded-md overflow-hidden border border-noir-brown/40 shadow-2xl shadow-black group"
          >
            <img 
              src={BOTO_LAMP_PORTRAIT} 
              alt="Detective Boto investigating under streetlamp" 
              className="absolute inset-0 w-full h-full object-cover filter contrast-[1.1] brightness-75 group-hover:scale-105 group-hover:brightness-90 transition-all duration-1000 ease-out"
            />
            {/* Fog / light overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-noir-black via-transparent to-noir-black/40 pointer-events-none" />
            <div className="absolute bottom-6 inset-x-6 z-10">
              <span className="font-cinzel text-xs tracking-[0.3em] text-noir-gold/80 block mb-1">AMAZON NOIR</span>
              <p className="font-lora text-sm text-noir-paper/90 italic">"The rivers remember. But they only speak to those who listen."</p>
            </div>
            {/* Frame corners */}
            <div className="absolute top-4 left-4 w-6 h-6 border-t border-l border-noir-gold/40" />
            <div className="absolute top-4 right-4 w-6 h-6 border-t border-r border-noir-gold/40" />
            <div className="absolute bottom-4 left-4 w-6 h-6 border-b border-l border-noir-gold/40" />
            <div className="absolute bottom-4 right-4 w-6 h-6 border-b border-r border-noir-gold/40" />
          </motion.div>

          {/* Right Column: Title + 2x2 cards */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            
            <div className="mb-10 text-left">
              <motion.span 
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="font-cinzel text-xs tracking-[0.4em] text-noir-gold uppercase block mb-3"
              >
                {t('gameplay.title')}
              </motion.span>
              
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-4xl md:text-5xl font-cinzel-dec font-bold text-noir-ivory mb-4 text-glow leading-tight"
              >
                HOW YOU INVESTIGATE
              </motion.h2>
              
              <motion.p 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="font-lora text-noir-paper/70 text-lg md:text-xl max-w-2xl leading-relaxed"
              >
                {t('gameplay.subtitle')}
              </motion.p>
              
              <div className="h-px w-20 bg-noir-gold/50 mt-6" />
            </div>

            {/* Gameplay Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 md:gap-6">
              {cards.map((card, idx) => (
                <motion.div
                  key={card.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: idx * 0.1 }}
                  className="group relative overflow-hidden border border-noir-brown/40 bg-noir-black/90 p-6 md:p-8 flex flex-col justify-end aspect-[1.4] sm:aspect-[1.3] cursor-pointer shadow-lg shadow-black/40 hover:border-noir-gold/60 transition-all duration-500 rounded"
                >
                  {/* Subtle card background image revealed on hover */}
                  <div 
                    className="absolute inset-0 bg-cover bg-center opacity-[0.04] group-hover:opacity-20 group-hover:scale-105 transition-all duration-700 ease-out grayscale group-hover:grayscale-0 sepia-[0.3]"
                    style={{ backgroundImage: `url(${card.bg})` }}
                  />
                  
                  {/* Overlay vignette */}
                  <div className="absolute inset-0 bg-gradient-to-t from-noir-black via-noir-black/85 to-transparent pointer-events-none" />
                  
                  {/* Corner Ornaments */}
                  <div className="absolute top-2 left-2 w-3 h-3 border-t border-l border-noir-brown/30 group-hover:border-noir-gold/50 transition-colors" />
                  <div className="absolute top-2 right-2 w-3 h-3 border-t border-r border-noir-brown/30 group-hover:border-noir-gold/50 transition-colors" />
                  <div className="absolute bottom-2 left-2 w-3 h-3 border-b border-l border-noir-brown/30 group-hover:border-noir-gold/50 transition-colors" />
                  <div className="absolute bottom-2 right-2 w-3 h-3 border-b border-r border-noir-brown/30 group-hover:border-noir-gold/50 transition-colors" />

                  <div className="relative z-10 flex flex-col items-start h-full justify-between">
                    {/* Icon container */}
                    <div className="w-10 h-10 rounded-full border border-noir-gold/20 flex items-center justify-center bg-noir-black/80 shadow-md group-hover:border-noir-gold/60 group-hover:shadow-[0_0_12px_rgba(184,144,82,0.3)] transition-all duration-500">
                      {card.icon}
                    </div>
                    
                    {/* Content */}
                    <div className="mt-4">
                      <h3 className="text-lg md:text-xl font-cinzel font-bold text-noir-ivory mb-2 group-hover:text-noir-gold transition-colors duration-300">
                        {card.title}
                      </h3>
                      <p className="font-lora text-xs md:text-sm text-noir-paper/70 leading-relaxed group-hover:text-noir-paper transition-colors duration-300">
                        {card.desc}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
