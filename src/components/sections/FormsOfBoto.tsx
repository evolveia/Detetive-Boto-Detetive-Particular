import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import { Waves, Eye, UserCircle2 } from 'lucide-react';
import { getDriveImageUrl } from '../../lib/utils';

export function FormsOfBoto() {
  const { t } = useTranslation();
  
  const forms = [
    {
      id: 'boto',
      title: t('forms.boto_title'),
      icon: <Waves className="w-6 h-6 text-noir-gold" />,
      bullets: [t('forms.boto_1'), t('forms.boto_2'), t('forms.boto_3')],
      img: getDriveImageUrl('1vkCUHrjaYbTsFdisbdoYctmbufK_ZqsW')
    },
    {
      id: 'hybrid',
      title: t('forms.hybrid_title'),
      icon: <Eye className="w-6 h-6 text-noir-gold" />,
      bullets: [t('forms.hybrid_1'), t('forms.hybrid_2'), t('forms.hybrid_3')],
      img: getDriveImageUrl('1Ge7GpttT9X_M8rZHOkIAbnwuCNwfzItd')
    },
    {
      id: 'human',
      title: t('forms.human_title'),
      icon: <UserCircle2 className="w-6 h-6 text-noir-gold" />,
      bullets: [t('forms.human_1'), t('forms.human_2'), t('forms.human_3')],
      img: getDriveImageUrl('1Ulr9tw-XgAMYK1RgTXcv51gctvxoIwqA')
    }
  ];

  return (
    <section className="relative py-24 bg-noir-brown border-t border-noir-black overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-cinzel-dec font-bold text-noir-gold mb-4 text-glow"
          >
            {t('forms.title')}
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="font-lora text-noir-paper text-lg"
          >
            {t('forms.subtitle')}
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {forms.map((form, idx) => (
            <motion.div
              key={form.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.2 }}
              className="group flex flex-col border border-noir-bronze/40 bg-noir-black p-6 border-ornament hover:border-noir-gold/60 transition-colors duration-500"
            >
              {/* Image Circle */}
              <div className="w-full aspect-square rounded-full border-2 border-noir-brown/80 overflow-hidden mb-8 relative group-hover:border-noir-gold/50 transition-colors duration-500">
                 <div className="absolute inset-0 bg-noir-gold/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 mix-blend-overlay z-10" />
                 <img src={form.img} alt={form.title} className="w-full h-full object-cover object-top filter sepia-[0.4] group-hover:sepia-0 group-hover:scale-110 transition-all duration-700" />
              </div>
              
              <div className="text-center mb-6">
                <h3 className="text-2xl font-cinzel font-bold text-noir-pink mb-4 uppercase tracking-widest group-hover:text-noir-gold transition-colors duration-300">
                  {form.title}
                </h3>
                <div className="flex justify-center mb-6">
                  <div className="w-12 h-12 rounded-full border border-noir-gold/30 flex items-center justify-center">
                    {form.icon}
                  </div>
                </div>
              </div>

              <ul className="space-y-4 flex-grow">
                {form.bullets.map((bullet, i) => (
                  <li key={i} className="flex items-start font-lora text-sm text-noir-paper/80">
                    <span className="text-noir-gold mr-3 mt-1 text-xs">◆</span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
