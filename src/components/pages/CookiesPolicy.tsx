import { ArrowLeft } from 'lucide-react';

interface LegalPageProps {
  onBack: () => void;
}

export function CookiesPolicy({ onBack }: LegalPageProps) {
  return (
    <div className="pt-32 pb-20 max-w-4xl mx-auto px-6 relative z-10 font-lora text-noir-paper/90 leading-relaxed">
      <button 
        onClick={onBack}
        className="group mb-12 flex items-center space-x-2 text-noir-gold hover:text-noir-pink transition-colors font-cinzel text-xs tracking-widest uppercase"
      >
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
        <span>Back to Main Page</span>
      </button>

      <div className="border border-noir-brown/40 bg-noir-black/80 backdrop-blur-md p-8 md:p-12 relative rounded">
        {/* Decorative corner borders */}
        <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-noir-gold/30" />
        <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-noir-gold/30" />
        <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-noir-gold/30" />
        <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-noir-gold/30" />

        <span className="font-cinzel text-xs tracking-[0.4em] text-noir-gold uppercase block mb-3 text-center">
          LEGAL DOSSIER
        </span>
        <h1 className="text-4xl md:text-5xl font-cinzel-dec font-bold text-noir-ivory text-center mb-12 text-glow">
          COOKIES POLICY
        </h1>

        <div className="space-y-8 font-lora text-sm md:text-base">
          <p className="text-lg italic text-noir-paper/70 border-l-2 border-noir-gold/40 pl-4 mb-8">
            This document outlines how we use cookies and similar tracking technologies to ensure your web browsing experience is optimized, preferences are remembered, and the overall narrative of Detetive Boto renders flawlessly.
          </p>

          <section className="space-y-3">
            <h2 className="text-lg md:text-xl font-cinzel text-noir-gold tracking-widest uppercase font-bold">
              1. WHAT ARE COOKIES?
            </h2>
            <p>
              Cookies are small data fragments saved as text files within your browser's local directories. They assist the website in recognizing your browser on subsequent visits, storing visual states, and ensuring local configurations (such as your chosen language or localized subtitles) persist across reload dispatches.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg md:text-xl font-cinzel text-noir-gold tracking-widest uppercase font-bold">
              2. ESSENTIAL & FUNCTIONAL COOKIES
            </h2>
            <p>
              These cookies are critical to maintain the website's core mechanisms. For example, they record:
            </p>
            <ul className="list-disc list-inside pl-4 space-y-2">
              <li>Your language preferences (English, Portuguese, Spanish) via our i18next local storage mechanism.</li>
              <li>Atmospheric preloader completion states.</li>
              <li>Essential browser capabilities to ensure smooth SVG filter rendering (such as our custom vintage wood-type effect).</li>
            </ul>
            <p>
              Disabling these cookies may result in the website losing its visual alignment or defaulting to a layout that compromises the intended design.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg md:text-xl font-cinzel text-noir-gold tracking-widest uppercase font-bold">
              3. NO TRACKING OR TARGETED COOKIES
            </h2>
            <p>
              At Ludus Studio, we respect your right to private investigation. This website does not utilize any intrusive tracking networks, profiling scripts, or behavioral advertising cookies. We do not exchange cookies with advertising hubs, social media networks, or sales registries.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg md:text-xl font-cinzel text-noir-gold tracking-widest uppercase font-bold">
              4. MANAGING YOUR PREFERENCES
            </h2>
            <p>
              Most modern web browsers allow you to inspect, manage, reject, or wipe cookies via their settings panels. If you prefer to disable cookies entirely, you can do so in your browser's security console, though some decorative features and translation configurations may require manual resetting on your next visit.
            </p>
          </section>
        </div>

        <div className="mt-16 pt-8 border-t border-noir-brown/40 text-center font-mono text-xs text-noir-paper/40">
          DOCUMENT REF: DB-CP-1943-V1.0
        </div>
      </div>

      <div className="mt-12 text-center">
        <button 
          onClick={onBack}
          className="px-8 py-4 border border-noir-gold/50 bg-noir-black text-noir-gold font-cinzel text-sm tracking-[0.2em] hover:bg-noir-gold/10 transition-colors uppercase rounded"
        >
          Return to Investigation
        </button>
      </div>
    </div>
  );
}
