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

          <div className="flex items-center space-x-3">
            {/* Instagram */}
            <a 
              href="https://www.instagram.com/detective.boto/" 
              target="_blank" 
              rel="noreferrer" 
              title="Instagram"
              className="w-10 h-10 rounded border border-noir-brown/50 flex items-center justify-center text-noir-paper/50 hover:text-noir-gold hover:border-noir-gold transition-colors"
            >
              <Instagram size={18} />
            </a>

            {/* TikTok */}
            <a 
              href="https://steamcommunity.com/linkfilter/?u=https%3A%2F%2Fwww.tiktok.com%2F%40detective.boto" 
              target="_blank" 
              rel="noreferrer" 
              title="TikTok"
              className="w-10 h-10 rounded border border-noir-brown/50 flex items-center justify-center text-noir-paper/50 hover:text-noir-gold hover:border-noir-gold transition-colors"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-[18px] h-[18px]">
                <path d="M12.525 2.25a.75.75 0 0 0-.75.75v12.2a2.7 2.7 0 1 1-2.7-2.7c.306 0 .602.052.878.148a.75.75 0 1 0 .484-1.42A4.2 4.2 0 1 0 13.275 15.2V7.78a6.73 6.73 0 0 0 4.102 1.396a.75.75 0 0 0 .75-.75a.75.75 0 0 0-.75-.75a5.23 5.23 0 0 1-4.102-2.02v-2.7a.75.75 0 0 0-.75-.75z"/>
              </svg>
            </a>

            {/* X (Twitter) */}
            <a 
              href="https://steamcommunity.com/linkfilter/?u=https%3A%2F%2Fx.com%2Fdetectiveboto" 
              target="_blank" 
              rel="noreferrer" 
              title="X / Twitter"
              className="w-10 h-10 rounded border border-noir-brown/50 flex items-center justify-center text-noir-paper/50 hover:text-noir-gold hover:border-noir-gold transition-colors"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-[16px] h-[16px]">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
            </a>

            {/* Steam */}
            <a 
              href="https://store.steampowered.com/app/4874530/Detective_Boto_Belle_Memoir/" 
              target="_blank" 
              rel="noreferrer" 
              title="Steam"
              className="w-10 h-10 rounded border border-noir-brown/50 flex items-center justify-center text-noir-paper/50 hover:text-noir-gold hover:border-noir-gold transition-colors"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-[18px] h-[18px]">
                <path d="M12 0C5.373 0 0 5.373 0 12c0 6.628 5.373 12 12 12 6.628 0 12-5.373 12-12C24 5.373 18.628 0 12 0zm7.42 8.784l-2.028.84a4.42 4.42 0 0 0-1.745-1.425 4.39 4.39 0 0 0-1.892-.416c-1.396 0-2.673.666-3.488 1.794L6.92 7.78c1.324-1.766 3.42-2.905 5.76-2.905 2.158 0 4.1.956 5.434 2.474l1.306-.54.343.856zm-1.815 1.706a4.346 4.346 0 0 0-.585 1.54l1.83.758a6.3 6.3 0 0 1 .84-2.22l-2.085-.863v.785zM6.666 9.878l2.25 1.73a4.423 4.423 0 0 0-.175 1.157c0 1.25.5 2.385 1.304 3.204l-2.25 1.73a7.354 7.354 0 0 1-2.185-5.343 7.323 7.323 0 0 1 1.056-2.478zM15.58 18.17l-1.83-.758a4.364 4.364 0 0 1-1.75.362 4.43 4.43 0 0 1-2.618-.865l-2.25 1.73a7.37 7.37 0 0 0 4.868 1.83 7.34 7.34 0 0 0 3.58-.925v-.774l.676-1.57h-.675z"/>
              </svg>
            </a>

            {/* Facebook */}
            <a 
              href="https://www.facebook.com/Ludustudio" 
              target="_blank" 
              rel="noreferrer" 
              title="Facebook"
              className="w-10 h-10 rounded border border-noir-brown/50 flex items-center justify-center text-noir-paper/50 hover:text-noir-gold hover:border-noir-gold transition-colors"
            >
              <Facebook size={18} />
            </a>

            {/* LinkedIn */}
            <a 
              href="https://www.linkedin.com/company/ludustudio" 
              target="_blank" 
              rel="noreferrer" 
              title="LinkedIn"
              className="w-10 h-10 rounded border border-noir-brown/50 flex items-center justify-center text-noir-paper/50 hover:text-noir-gold hover:border-noir-gold transition-colors"
            >
              <Linkedin size={18} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
