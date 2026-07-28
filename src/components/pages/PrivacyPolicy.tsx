import { useTranslation } from 'react-i18next';
import { ArrowLeft } from 'lucide-react';

interface LegalPageProps {
  onBack: () => void;
}

export function PrivacyPolicy({ onBack }: LegalPageProps) {
  const { t } = useTranslation();

  return (
    <div className="pt-32 pb-20 max-w-4xl mx-auto px-6 relative z-10 font-lora text-noir-paper/90 leading-relaxed">
      <button 
        onClick={onBack}
        className="group mb-12 flex items-center space-x-2 text-noir-gold hover:text-noir-pink transition-colors font-cinzel text-xs tracking-widest uppercase"
      >
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
        <span>{t('legal.back')}</span>
      </button>

      <div className="border border-noir-brown/40 bg-noir-black/80 backdrop-blur-md p-8 md:p-12 relative rounded">
        {/* Decorative corner borders */}
        <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-noir-gold/30" />
        <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-noir-gold/30" />
        <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-noir-gold/30" />
        <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-noir-gold/30" />

        <span className="font-cinzel text-xs tracking-[0.4em] text-noir-gold uppercase block mb-3 text-center">
          {t('legal.dossier')}
        </span>
        <h1 className="text-4xl md:text-5xl font-cinzel-dec font-bold text-noir-ivory text-center mb-12 text-glow">
          {t('privacy_page.title')}
        </h1>

        <div className="space-y-8 font-lora text-sm md:text-base">
          <p className="text-lg italic text-noir-paper/70 border-l-2 border-noir-gold/40 pl-4 mb-8">
            {t('privacy_page.welcome')}
          </p>

          <section className="space-y-3">
            <h2 className="text-lg md:text-xl font-cinzel text-noir-gold tracking-widest uppercase font-bold">
              {t('privacy_page.s1_title')}
            </h2>
            <p>{t('privacy_page.s1_desc')}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg md:text-xl font-cinzel text-noir-gold tracking-widest uppercase font-bold">
              {t('privacy_page.s2_title')}
            </h2>
            <p>{t('privacy_page.s2_desc')}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg md:text-xl font-cinzel text-noir-gold tracking-widest uppercase font-bold">
              {t('privacy_page.s3_title')}
            </h2>
            <p>{t('privacy_page.s3_desc')}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg md:text-xl font-cinzel text-noir-gold tracking-widest uppercase font-bold">
              {t('privacy_page.s4_title')}
            </h2>
            <p>{t('privacy_page.s4_desc')}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg md:text-xl font-cinzel text-noir-gold tracking-widest uppercase font-bold">
              {t('privacy_page.s5_title')}
            </h2>
            <p>{t('privacy_page.s5_desc')}</p>
          </section>
        </div>

        <div className="mt-16 pt-8 border-t border-noir-brown/40 text-center font-mono text-xs text-noir-paper/40">
          {t('privacy_page.ref')}
        </div>
      </div>

      <div className="mt-12 text-center">
        <button 
          onClick={onBack}
          className="px-8 py-4 border border-noir-gold/50 bg-noir-black text-noir-gold font-cinzel text-sm tracking-[0.2em] hover:bg-noir-gold/10 transition-colors uppercase rounded"
        >
          {t('legal.return')}
        </button>
      </div>
    </div>
  );
}
