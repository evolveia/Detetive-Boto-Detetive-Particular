import { ArrowLeft } from 'lucide-react';

interface LegalPageProps {
  onBack: () => void;
}

export function PrivacyPolicy({ onBack }: LegalPageProps) {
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
          PRIVACY POLICY
        </h1>

        <div className="space-y-8 font-lora text-sm md:text-base">
          <p className="text-lg italic text-noir-paper/70 border-l-2 border-noir-gold/40 pl-4 mb-8">
            Your privacy is of the utmost importance to us. This Privacy Policy documents how Ludus Studio collects, uses, and protects your information when you engage with this website and the digital dossier for Detetive Boto.
          </p>

          <section className="space-y-3">
            <h2 className="text-lg md:text-xl font-cinzel text-noir-gold tracking-widest uppercase font-bold">
              1. NO PERSONAL DATA COLLECTION
            </h2>
            <p>
              This website is designed purely as an atmospheric presentation and portfolio of the game Detetive Boto. We do not require account registration, and we do not collect personal identifying information (such as your name, address, or financial records) unless you explicitly send us an email query or submit a contact request.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg md:text-xl font-cinzel text-noir-gold tracking-widest uppercase font-bold">
              2. IN-GAME SAVE DATA & STEAM
            </h2>
            <p>
              When playing the full game (e.g. through Steam), save files, achievements, and configuration files are processed directly on your computer or via Steam's standard cloud services. Ludus Studio does not transmit or store your in-game choices, investigation notes, or progress on third-party servers outside of Steam's secure ecosystem.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg md:text-xl font-cinzel text-noir-gold tracking-widest uppercase font-bold">
              3. TECHNICAL ACCESS LOGS & WEB ANALYTICS
            </h2>
            <p>
              To ensure compatibility and smooth rendering of our immersive audio-visual features, our server may collect basic technical metrics (such as your browser type, device type, language preference, and the timestamp of access). This metadata is purely used to optimize performance and prevent server strain.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg md:text-xl font-cinzel text-noir-gold tracking-widest uppercase font-bold">
              4. CORRESPONDENCE PROTECTION
            </h2>
            <p>
              If you contact us via our official email (italo.freitas@ludustudio.com), your email address and any shared message details will be used solely to respond to your inquiry (such as game feedback or press kits). We will never share or sell your contact information to external advertisers or marketers.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg md:text-xl font-cinzel text-noir-gold tracking-widest uppercase font-bold">
              5. CONTACT & RECTIFICATION
            </h2>
            <p>
              If you have any questions about our privacy methods, or if you wish to confirm that any correspondence with our studio has been safely expunged, please send an official dispatch to: <strong>italo.freitas@ludustudio.com</strong>.
            </p>
          </section>
        </div>

        <div className="mt-16 pt-8 border-t border-noir-brown/40 text-center font-mono text-xs text-noir-paper/40">
          DOCUMENT REF: DB-PP-1943-V1.0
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
