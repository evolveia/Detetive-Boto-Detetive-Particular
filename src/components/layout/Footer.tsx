import { useTranslation } from 'react-i18next';
import { Instagram, Facebook, Linkedin, Phone, Mail, Globe } from 'lucide-react';
import { getDriveImageUrl } from '../../lib/utils';

export function Footer({ 
  onNavigate 
}: { 
  onNavigate?: (page: 'home' | 'terms' | 'privacy' | 'cookies', hash?: string) => void;
} = {}) {
  const { t } = useTranslation();
  const LUDUS_LOGO = getDriveImageUrl('1AHOjWQQJbdWDij4XrbWNGLfUoeegEGWA');

  return (
    <footer className="bg-[#050403] pt-20 pb-10 border-t border-noir-brown relative z-20">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
          
          {/* Logo & About */}
          <div className="md:col-span-5">
            <img src={LUDUS_LOGO} alt="Ludus Studio" className="h-12 w-auto mb-6 opacity-80 hover:opacity-100 transition-opacity" />
            <p className="font-lora text-noir-paper/60 text-sm leading-relaxed max-w-sm">
              Contamos com um time multidisciplinar de profissionais experientes nas áreas de desenvolvimento de games, design narrativo, história regional e arte digital.
            </p>
          </div>

          {/* Team */}
          <div className="md:col-span-4">
            <h4 className="font-cinzel text-noir-ivory text-sm tracking-widest font-bold mb-6">EQUIPE</h4>
            <ul className="space-y-6">
              <li>
                <div className="font-cormorant font-bold text-noir-paper text-lg">Italo Freitas</div>
                <div className="font-cinzel text-[10px] tracking-widest text-noir-gold/70">CEO</div>
              </li>
              <li>
                <div className="font-cormorant font-bold text-noir-paper text-lg">Khelson Farias</div>
                <div className="font-cinzel text-[10px] tracking-widest text-noir-gold/70">DEVELOPER</div>
              </li>
              <li>
                <div className="font-cormorant font-bold text-noir-paper text-lg">Mario Souza Jr</div>
                <div className="font-cinzel text-[10px] tracking-widest text-noir-gold/70">ARTIST</div>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-3">
            <h4 className="font-cinzel text-noir-ivory text-sm tracking-widest font-bold mb-6">CONTATO</h4>
            <ul className="space-y-4 font-lora text-noir-paper/70 text-sm">
              <li className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-noir-gold" />
                <span>+ 55 (91) 98242-3515</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-noir-gold" />
                <a href="mailto:italo.freitas@ludustudio.com" className="hover:text-noir-gold transition-colors">italo.freitas@ludustudio.com</a>
              </li>
              <li className="flex items-center space-x-3">
                <Globe className="w-4 h-4 text-noir-gold" />
                <a href="https://www.ludustudio.com" target="_blank" rel="noreferrer" className="hover:text-noir-gold transition-colors">www.ludustudio.com</a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-noir-brown/50 flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
          <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-6 text-xs font-lora text-noir-paper/50">
            <span>{t('footer.rights')}</span>
            <div className="hidden md:block w-1 h-1 rounded-full bg-noir-brown" />
            <div className="flex space-x-4">
              <button 
                onClick={() => onNavigate?.('terms')} 
                className="hover:text-noir-gold transition-colors cursor-pointer bg-transparent border-none text-noir-paper/50 font-lora text-xs"
              >
                {t('footer.terms')}
              </button>
              <button 
                onClick={() => onNavigate?.('privacy')} 
                className="hover:text-noir-gold transition-colors cursor-pointer bg-transparent border-none text-noir-paper/50 font-lora text-xs"
              >
                {t('footer.privacy')}
              </button>
              <button 
                onClick={() => onNavigate?.('cookies')} 
                className="hover:text-noir-gold transition-colors cursor-pointer bg-transparent border-none text-noir-paper/50 font-lora text-xs"
              >
                {t('footer.cookies')}
              </button>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <a href="https://www.facebook.com/Ludustudio" target="_blank" rel="noreferrer" className="w-10 h-10 rounded border border-noir-brown/50 flex items-center justify-center text-noir-paper/50 hover:text-noir-gold hover:border-noir-gold transition-colors">
              <Facebook size={18} />
            </a>
            <a href="https://www.instagram.com/ludustudio" target="_blank" rel="noreferrer" className="w-10 h-10 rounded border border-noir-brown/50 flex items-center justify-center text-noir-paper/50 hover:text-noir-gold hover:border-noir-gold transition-colors">
              <Instagram size={18} />
            </a>
            <a href="https://www.linkedin.com/company/ludustudio" target="_blank" rel="noreferrer" className="w-10 h-10 rounded border border-noir-brown/50 flex items-center justify-center text-noir-paper/50 hover:text-noir-gold hover:border-noir-gold transition-colors">
              <Linkedin size={18} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
