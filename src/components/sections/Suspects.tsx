import React, { useCallback, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import useEmblaCarousel from 'embla-carousel-react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { getDriveImageUrl, cn } from '../../lib/utils';

export function Suspects() {
  const { t } = useTranslation();
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: 'center' });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on('select', onSelect);
    emblaApi.on('reInit', onSelect);
  }, [emblaApi, onSelect]);

  const IARA_IMG = getDriveImageUrl('12JxzK_cpB_Sm43Znt_1934rVVBC9aVsJ');
  const CAIPORA_IMG = getDriveImageUrl('1IvaEhlGPNdk1C-I394w6PBSrKQhH7UIn');
  const NEGRO_IMG = getDriveImageUrl('1Jo4socsRaotDXlXYIU155vIJp_4PlhUa');
  const GARRAFA_IMG = getDriveImageUrl('1e1goF0azTX75KFfrN1Z3HzAtmLzI8Eje');

  const suspects = [
    {
      id: 'iara',
      name: t('suspects.iara_title'),
      role: t('suspects.iara_sub'),
      desc: t('suspects.iara_desc'),
      img: IARA_IMG,
      thumbnail: IARA_IMG
    },
    {
      id: 'caipora',
      name: t('suspects.caipora_title'),
      role: t('suspects.caipora_sub'),
      desc: t('suspects.caipora_desc'),
      img: CAIPORA_IMG,
      thumbnail: CAIPORA_IMG
    },
    {
      id: 'negro',
      name: t('suspects.negro_title'),
      role: t('suspects.negro_sub'),
      desc: t('suspects.negro_desc'),
      img: NEGRO_IMG,
      thumbnail: NEGRO_IMG
    },
    {
      id: 'garrafa',
      name: t('suspects.garrafa_title'),
      role: t('suspects.garrafa_sub'),
      desc: t('suspects.garrafa_desc'),
      img: GARRAFA_IMG,
      thumbnail: GARRAFA_IMG
    }
  ];

  return (
    <section id="suspects" className="relative py-24 bg-[#D9C6A4] text-noir-black overflow-hidden">
      {/* Old paper texture overlay */}
      <div className="absolute inset-0 bg-noise opacity-40 mix-blend-multiply" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/10 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        <div className="embla" ref={emblaRef}>
          <div className="embla__container flex">
            {suspects.map((suspect, index) => (
              <div 
                key={suspect.id} 
                className={cn(
                  "embla__slide flex-none w-full transition-opacity duration-500",
                  index === selectedIndex ? "opacity-100" : "opacity-0"
                )}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center h-full min-h-[600px]">
                  
                  {/* Info */}
                  <div className="lg:col-span-5 flex flex-col justify-center order-2 lg:order-1 relative z-20 bg-[#D9C6A4]/80 lg:bg-transparent backdrop-blur-md lg:backdrop-blur-none p-6 lg:p-0">
                    <div className="mb-4">
                      <div className="w-12 h-px bg-noir-brown mb-4" />
                      <h2 className="text-6xl md:text-8xl font-cinzel-dec font-bold text-noir-brown mb-2 tracking-widest leading-none">
                        {suspect.name}
                      </h2>
                      <h3 className="text-xl font-cormorant font-bold italic text-noir-burgundy border-b border-noir-brown/20 pb-4 inline-block">
                        {suspect.role}
                      </h3>
                    </div>
                    <p className="text-lg font-lora text-noir-brown/90 max-w-md">
                      {suspect.desc}
                    </p>
                  </div>

                  {/* Large Image */}
                  <div className="lg:col-span-7 h-[400px] lg:h-full relative order-1 lg:order-2">
                    <div className="absolute inset-0 overflow-hidden mask-image-gradient">
                      <img 
                        src={suspect.img} 
                        alt={suspect.name} 
                        className="w-full h-full object-cover object-top filter contrast-125 sepia-[0.2]"
                      />
                    </div>
                  </div>

                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Navigation & Thumbnails */}
        <div className="absolute bottom-12 left-6 lg:left-1/2 lg:-translate-x-1/2 flex items-center space-x-4 z-30">
          <button 
            onClick={scrollPrev}
            className="w-12 h-12 rounded-full border border-noir-brown/30 flex items-center justify-center hover:bg-noir-brown hover:text-[#D9C6A4] transition-colors"
          >
            <ChevronLeft size={24} />
          </button>
          
          <div className="hidden md:flex space-x-4">
            {suspects.map((suspect, idx) => (
              <button 
                key={suspect.id}
                onClick={() => emblaApi?.scrollTo(idx)}
                className={cn(
                  "relative w-24 h-32 border-2 transition-all duration-300 overflow-hidden bg-noir-black",
                  idx === selectedIndex ? "border-noir-burgundy scale-110 z-10" : "border-noir-brown/30 opacity-50 hover:opacity-100"
                )}
              >
                <img src={suspect.thumbnail} alt="thumb" className="w-full h-full object-cover sepia" />
                <div className="absolute bottom-0 inset-x-0 bg-noir-black/80 py-1 text-center">
                  <span className="text-[10px] font-cinzel text-noir-paper uppercase">{suspect.name}</span>
                </div>
              </button>
            ))}
          </div>

          <button 
            onClick={scrollNext}
            className="w-12 h-12 rounded-full border border-noir-brown/30 flex items-center justify-center hover:bg-noir-brown hover:text-[#D9C6A4] transition-colors"
          >
            <ChevronRight size={24} />
          </button>
        </div>

      </div>

      <style>{`
        .mask-image-gradient {
          mask-image: linear-gradient(to right, transparent, black 20%, black 80%, transparent);
          -webkit-mask-image: linear-gradient(to right, transparent, black 20%, black 80%, transparent);
        }
        @media (max-width: 1024px) {
          .mask-image-gradient {
            mask-image: none;
            -webkit-mask-image: none;
          }
        }
      `}</style>
    </section>
  );
}
