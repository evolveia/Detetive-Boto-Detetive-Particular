import { ArrowLeft } from 'lucide-react';

interface LegalPageProps {
  onBack: () => void;
}

export function TermsOfUse({ onBack }: LegalPageProps) {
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
          TERMS OF USE
        </h1>

        <div className="space-y-8 font-lora text-sm md:text-base">
          <p className="text-lg italic text-noir-paper/70 border-l-2 border-noir-gold/40 pl-4 mb-8">
            Welcome to the digital dossier of Detetive Boto. These Terms of Use govern your access to and use of this interactive case file, the official website, and related multimedia properties provided by Ludus Studio. By accessing this database, you agree to comply with these terms.
          </p>

          <section className="space-y-3">
            <h2 className="text-lg md:text-xl font-cinzel text-noir-gold tracking-widest uppercase font-bold">
              1. LICENSE & INTELLECTUAL PROPERTY
            </h2>
            <p>
              All materials within this dossier—including code, narrative elements, characters (including Detective Boto, Iara, and others), art assets, music, UI layouts, and historical/mythological representations of Belém in 1943—are the exclusive intellectual property of Ludus Studio. You are granted a limited, non-exclusive, non-transferable license to access and view these assets for personal, non-commercial entertainment.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg md:text-xl font-cinzel text-noir-gold tracking-widest uppercase font-bold">
              2. INVESTIGATION DECORUM & ACCEPTABLE USE
            </h2>
            <p>
              You are invited to examine clues, read dossiers, and explore our multimedia files. However, any attempt to reverse-engineer, decompile, scrape, or modify the code, or maliciously exploit the website interface is strictly forbidden. We expect all investigators to treat the folklore and historical context with respect.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg md:text-xl font-cinzel text-noir-gold tracking-widest uppercase font-bold">
              3. THIRD-PARTY PLATFORMS & WISHLISTS
            </h2>
            <p>
              Our website provides links to external storefronts, specifically Steam. Purchases, wishlist additions, and transactions are subject to the respective terms and privacy policies of those third-party platforms. Ludus Studio does not process payments or manage credentials from external storefronts on this site.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg md:text-xl font-cinzel text-noir-gold tracking-widest uppercase font-bold">
              4. LIMITATION OF LIABILITY
            </h2>
            <p>
              Ludus Studio offers this interactive portfolio "as is." We do not guarantee that the dossier will remain online indefinitely or be free of mystical interferences. Ludus Studio is not liable for any digital anomalies, memory lapses, or unexpected folklore encounters resulting from your investigation of our Belém of 1943.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg md:text-xl font-cinzel text-noir-gold tracking-widest uppercase font-bold">
              5. AMENDMENTS & CASE UPDATES
            </h2>
            <p>
              Just as the rivers of the Amazon shift, these terms may be updated to reflect changes in our project scope, law, or mystical regulations. Continued use of this file after changes are published constitutes your acceptance of the revised Terms of Use.
            </p>
          </section>
        </div>

        <div className="mt-16 pt-8 border-t border-noir-brown/40 text-center font-mono text-xs text-noir-paper/40">
          DOCUMENT REF: DB-TOU-1943-V1.0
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
