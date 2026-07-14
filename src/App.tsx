import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/sections/Hero';
import { TheDetective } from './components/sections/TheDetective';
import { TheCase } from './components/sections/TheCase';
import { HowToPlay } from './components/sections/HowToPlay';
import { FormsOfBoto } from './components/sections/FormsOfBoto';
import { Suspects } from './components/sections/Suspects';
import { Gallery } from './components/sections/Gallery';
import { CallToAction } from './components/sections/CallToAction';
import { TermsOfUse } from './components/pages/TermsOfUse';
import { PrivacyPolicy } from './components/pages/PrivacyPolicy';
import { CookiesPolicy } from './components/pages/CookiesPolicy';
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { getDriveImageUrl } from './lib/utils';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const [loadingText, setLoadingText] = useState("ABRINDO ARQUIVO DE CASO...");
  const [currentPage, setCurrentPage] = useState<'home' | 'terms' | 'privacy' | 'cookies'>('home');

  const GAME_LOGO = getDriveImageUrl('1pgLYSIF1xbUsLwF2z9-ji4mOQ5Mn3fMM');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [currentPage]);

  const handleNavigate = (page: 'home' | 'terms' | 'privacy' | 'cookies', hash?: string) => {
    setCurrentPage(page);
    if (hash) {
      setTimeout(() => {
        const element = document.getElementById(hash);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  };

  useEffect(() => {
    let currentProgress = 0;
    const interval = setInterval(() => {
      // Non-linear progress increment
      const increment = Math.floor(Math.random() * 12) + 4;
      currentProgress = Math.min(currentProgress + increment, 100);
      setProgress(currentProgress);

      if (currentProgress < 20) {
        setLoadingText("ABRINDO ARQUIVO DE CASO / OPENING CASE FILE...");
      } else if (currentProgress < 40) {
        setLoadingText("COLETANDO INDÍCIOS NO VER-O-PESO / GATHERING CLUES...");
      } else if (currentProgress < 65) {
        setLoadingText("INTERROGANDO AS SOMBRAS / QUESTIONING THE SHADOWS...");
      } else if (currentProgress < 85) {
        setLoadingText("REUNINDO CASO DE OUTRO MUNDO / BLENDING MYTH AND REALITY...");
      } else if (currentProgress < 100) {
        setLoadingText("CRUZANDO CONEXÕES DE MEMÓRIA / PARSING MEMORIES...");
      } else {
        setLoadingText("INVESTIGAÇÃO PRONTA / CASE UNLOCKED.");
      }

      if (currentProgress >= 100) {
        clearInterval(interval);
        const fadeTimer = setTimeout(() => {
          setLoading(false);
        }, 800);
        return () => clearTimeout(fadeTimer);
      }
    }, 120 + Math.random() * 120);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-noir-black min-h-screen text-noir-paper font-cormorant selection:bg-noir-gold selection:text-noir-black">
      <AnimatePresence>
        {loading && (
          <motion.div 
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: [0.77, 0, 0.175, 1] }}
            className="fixed inset-0 z-[100] bg-noir-black flex flex-col items-center justify-center overflow-hidden"
          >
            {/* Background cinematic atmosphere */}
            <div className="absolute inset-0 bg-noise opacity-30 z-0 pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-t from-noir-black via-transparent to-noir-black z-0 pointer-events-none" />
            
            <div className="relative z-10 flex flex-col items-center max-w-lg w-full px-8 text-center">
              {/* Spinning / pulsing seal background */}
              <div className="absolute -top-16 opacity-10">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 40, ease: "linear" }}
                  className="w-64 h-64 border border-noir-gold rounded-full flex items-center justify-center border-dashed"
                >
                  <div className="w-56 h-56 border border-noir-gold rounded-full border-dashed" />
                </motion.div>
              </div>

              {/* Game Logo in Preloader */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: [0.4, 1, 0.4], scale: 1 }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                className="mb-8"
              >
                <img 
                  src={GAME_LOGO} 
                  alt="Detetive Boto Logo" 
                  className="h-20 md:h-28 w-auto object-contain drop-shadow-[0_0_25px_rgba(184,144,82,0.4)]" 
                />
              </motion.div>

              {/* Monospace percentage counter */}
              <div className="font-mono text-2xl tracking-[0.2em] text-noir-gold/90 mb-4 h-8">
                [ {progress.toString().padStart(3, '0')}% ]
              </div>

              {/* Progressive loading bar */}
              <div className="w-full h-1 border border-noir-brown/30 bg-noir-black/50 overflow-hidden relative mb-6">
                <motion.div 
                  className="h-full bg-gradient-to-r from-noir-burgundy via-noir-gold to-noir-pink"
                  style={{ width: `${progress}%` }}
                  layoutId="preloader-bar"
                  transition={{ ease: "easeOut" }}
                />
              </div>

              {/* Moving clues log text */}
              <div className="h-6 overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.p 
                    key={loadingText}
                    initial={{ y: 15, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -15, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="font-cinzel text-xs tracking-[0.25em] text-noir-paper/70 font-medium uppercase"
                  >
                    {loadingText}
                  </motion.p>
                </AnimatePresence>
              </div>

              {/* Corner decorative borders for a detective folder feel */}
              <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-noir-gold/30" />
              <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-noir-gold/30" />
              <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-noir-gold/30" />
              <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-noir-gold/30" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <Navbar currentPage={currentPage} onNavigate={handleNavigate} />
      
      <main className="relative z-10 min-h-[60vh]">
        {currentPage === 'home' && (
          <>
            <Hero />
            <TheDetective />
            <TheCase />
            <HowToPlay />
            <FormsOfBoto />
            <Suspects />
            <Gallery />
            <CallToAction />
          </>
        )}
        {currentPage === 'terms' && <TermsOfUse onBack={() => handleNavigate('home')} />}
        {currentPage === 'privacy' && <PrivacyPolicy onBack={() => handleNavigate('home')} />}
        {currentPage === 'cookies' && <CookiesPolicy onBack={() => handleNavigate('home')} />}
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
