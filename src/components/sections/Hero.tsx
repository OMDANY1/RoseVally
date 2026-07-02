'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useLang } from '../providers/LanguageProvider';
import Image from 'next/image';

export default function Hero() {
  const { lang, t } = useLang();

  return (
    <section
      id="hero"
      className="relative min-h-[100svh] flex items-center justify-center overflow-hidden bg-warm-white"
    >
      {/* Background Cinematic Image Layer */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero.png"
          alt="Valley Rose Cinematic Hero"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-25 mix-blend-multiply"
        />
        {/* Soft elegant gradient overlays for readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-warm-white via-warm-white/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-warm-white/40 via-transparent to-warm-white" />
        <div className="absolute inset-0 bg-warm-white/10 backdrop-blur-[1px]" />
      </div>

      {/* SVG Palm/Botanical Abstraction Layer */}
      <div className="absolute inset-0 z-10 pointer-events-none opacity-40">
        <svg className="w-full h-full" viewBox="0 0 1440 900" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M 720 900 Q 700 600 600 400 Q 500 200 300 50"
            stroke="rgba(30, 26, 24, 0.06)"
            strokeWidth="1.5"
            fill="none"
          />
          <path
            d="M 720 900 Q 740 600 840 400 Q 940 200 1140 50"
            stroke="rgba(30, 26, 24, 0.06)"
            strokeWidth="1.5"
            fill="none"
          />
          <path
            d="M 720 900 Q 720 500 720 100"
            stroke="rgba(30, 26, 24, 0.04)"
            strokeWidth="1"
            fill="none"
          />
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-6 md:px-12 flex flex-col justify-center h-full pt-24 pb-16">
        <div className="flex flex-col gap-6 md:gap-8 max-w-4xl">
          {/* Eyebrow */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-xs uppercase tracking-[0.3em] text-rose-dust font-medium"
          >
            {t('hero.eyebrow')}
          </motion.p>

          {/* Title */}
          <div className="overflow-hidden py-2">
            <motion.h1
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              transition={{ duration: 1.6, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className={`text-5xl sm:text-7xl md:text-8xl lg:text-[10vw] font-light leading-[0.9] tracking-tight text-deep-earth ${
                lang === 'ar' ? 'font-ar text-right' : 'font-sans text-left'
              }`}
            >
              {lang === 'en' ? (
                <>
                  {t('hero.title1')}{' '}
                  <span className="font-serif italic text-rose-dust">{t('hero.title2')}</span>
                </>
              ) : (
                <>
                  {t('hero.title1')}{' '}
                  <span className="font-ar italic text-rose-dust">{t('hero.title2')}</span>
                </>
              )}
            </motion.h1>
          </div>

          {/* Meta & Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.4, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 flex flex-col md:flex-row md:items-center justify-between gap-8 border-t border-deep-earth/10 pt-8"
          >
            {/* Location */}
            <span className="text-xs uppercase tracking-[0.18em] text-stone-mist font-light">
              {t('hero.loc')}
            </span>

            {/* Stats */}
            <div className="flex items-center gap-8 md:gap-12">
              <div className="flex flex-col">
                <span className="text-3xl font-light text-deep-earth">20</span>
                <span className="text-[10px] uppercase tracking-widest text-stone-mist">
                  {t('hero.chapters')}
                </span>
              </div>
              <div className="h-8 w-[1px] bg-deep-earth/10" />
              <div className="flex flex-col">
                <span className="text-3xl font-light text-deep-earth">4</span>
                <span className="text-[10px] uppercase tracking-widest text-stone-mist">
                  {t('hero.territories')}
                </span>
              </div>
              <div className="h-8 w-[1px] bg-deep-earth/10" />
              <div className="flex flex-col">
                <span className="text-3xl font-light text-deep-earth">10</span>
                <span className="text-[10px] uppercase tracking-widest text-stone-mist">
                  {t('hero.concepts')}
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="absolute bottom-10 left-6 md:left-12 flex flex-col items-center gap-2"
        >
          <span className="w-1 h-1 rounded-full bg-rose-dust animate-bounce" />
          <div className="w-[1px] h-12 bg-gradient-to-b from-rose-dust to-transparent" />
        </motion.div>
      </div>
    </section>
  );
}
