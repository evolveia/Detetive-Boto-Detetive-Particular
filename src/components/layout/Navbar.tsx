import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Globe, MonitorPlay } from 'lucide-react';
import { cn, getDriveImageUrl, BOTO_SITE_LOGO, STEAM_LOGO_WHITE } from '../../lib/utils';

export function Navbar({ 
  currentPage = 'home', 
  onNavigate 
}: { 
  currentPage?: 'home' | 'terms' | 'privacy' | 'cookies'; 
  onNavigate?: (page: 'home' | 'terms' | 'privacy' | 'cookies', hash?: string) => void;
} = {}) {
  const { t, i18n } = useTranslation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  const LUDUS_LOGO = getDriveImageUrl('1AHOjWQQJbdWDij4XrbWNGLfUoeegEGWA');
  const GAME_LOGO = BOTO_SITE_LOGO;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
  };

  const navLinks = [
    { label: t('nav.home'), href: '#home' },
    { label: t('nav.story'), href: '#detective' },
    { label: t('nav.features'), href: '#case' },
    { label: t('nav.characters'), href: '#suspects' },
    { label: t('nav.media'), href: '#gallery' },
  ];

  return (
    <>
      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b",
          isScrolled 
            ? "bg-noir-black/80 backdrop-blur-md border-noir-gold/30 py-4 shadow-lg shadow-black/50" 
            : "bg-transparent border-transparent py-6"
        )}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          
          {/* Logo */}
          <a 
            href="#home" 
            onClick={(e) => {
              if (onNavigate) {
                e.preventDefault();
                onNavigate('home', 'home');
              }
            }}
            className="relative group"
          >
            <img 
              src={GAME_LOGO} 
              alt="Detetive Boto Logo" 
              className="h-12 md:h-16 w-auto object-contain transition-transform duration-500 group-hover:scale-105 group-hover:drop-shadow-[0_0_15px_rgba(184,144,82,0.5)]" 
            />
          </a>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center space-x-10">
            <ul className="flex items-center space-x-8">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a 
                    href={link.href}
                    onClick={(e) => {
                      if (onNavigate) {
                        e.preventDefault();
                        const hash = link.href.replace('#', '');
                        onNavigate('home', hash);
                      }
                    }}
                    className="font-cinzel text-sm tracking-[0.2em] text-noir-paper hover:text-noir-gold transition-colors duration-300 relative after:content-[''] after:absolute after:-bottom-2 after:left-1/2 after:-translate-x-1/2 after:w-0 after:h-[1px] after:bg-noir-gold hover:after:w-full after:transition-all after:duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            
            <div className="flex items-center space-x-6 border-l border-noir-brown pl-6">
              <div className="flex items-center space-x-3 text-noir-paper/60">
                <button onClick={() => changeLanguage('en')} className={cn("hover:text-noir-gold transition-colors text-xs font-cinzel tracking-widest", i18n.language === 'en' && "text-noir-gold")}>EN</button>
                <span>|</span>
                <button onClick={() => changeLanguage('pt')} className={cn("hover:text-noir-gold transition-colors text-xs font-cinzel tracking-widest", i18n.language === 'pt' && "text-noir-gold")}>PT</button>
                <span>|</span>
                <button onClick={() => changeLanguage('es')} className={cn("hover:text-noir-gold transition-colors text-xs font-cinzel tracking-widest", i18n.language === 'es' && "text-noir-gold")}>ES</button>
              </div>

              <a 
                href="https://store.steampowered.com/app/4874530/Detective_Boto_Belle_Memoir/" 
                target="_blank" 
                rel="noreferrer"
                className="group relative px-6 py-2 border border-noir-gold text-noir-gold font-cinzel text-xs tracking-[0.15em] overflow-hidden flex items-center space-x-2"
              >
                <div className="absolute inset-0 bg-noir-gold translate-y-[100%] group-hover:translate-y-0 transition-transform duration-300 ease-in-out" />
                <img src={STEAM_LOGO_WHITE} alt="Steam" className="w-4 h-4 object-contain relative z-10 group-hover:brightness-0 transition-all duration-300" />
                <span className="relative z-10 group-hover:text-noir-black transition-colors duration-300">
                  {t('nav.wishlist')}
                </span>
              </a>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden text-noir-gold hover:text-white transition-colors"
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Nav Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 20, stiffness: 100 }}
            className="fixed inset-0 z-40 bg-noir-black/95 backdrop-blur-xl flex flex-col items-center justify-center"
          >
            <ul className="flex flex-col items-center space-y-8 mb-12">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a 
                    href={link.href}
                    onClick={(e) => {
                      setIsMobileMenuOpen(false);
                      if (onNavigate) {
                        e.preventDefault();
                        const hash = link.href.replace('#', '');
                        onNavigate('home', hash);
                      }
                    }}
                    className="font-cinzel text-2xl tracking-[0.2em] text-noir-paper hover:text-noir-gold transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="flex items-center space-x-6 mb-12">
                <button onClick={() => changeLanguage('en')} className={cn("hover:text-noir-gold transition-colors text-lg font-cinzel tracking-widest", i18n.language === 'en' && "text-noir-gold")}>EN</button>
                <button onClick={() => changeLanguage('pt')} className={cn("hover:text-noir-gold transition-colors text-lg font-cinzel tracking-widest", i18n.language === 'pt' && "text-noir-gold")}>PT</button>
                <button onClick={() => changeLanguage('es')} className={cn("hover:text-noir-gold transition-colors text-lg font-cinzel tracking-widest", i18n.language === 'es' && "text-noir-gold")}>ES</button>
            </div>

            <a 
              href="https://store.steampowered.com/app/4874530/Detective_Boto_Belle_Memoir/" 
              target="_blank" 
              rel="noreferrer"
              className="px-8 py-4 bg-noir-burgundy/80 text-white font-cinzel tracking-[0.2em] text-sm border border-noir-pink/50 hover:bg-noir-burgundy transition-colors shadow-[0_0_20px_rgba(107,46,42,0.5)] flex items-center space-x-3"
            >
               <img src={STEAM_LOGO_WHITE} alt="Steam" className="w-5 h-5 object-contain" />
               <span>{t('nav.wishlist')}</span>
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
