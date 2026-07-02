'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useLang } from '../providers/LanguageProvider';

export default function OpeningStatement() {
  const { lang, t } = useLang();

  return (
    <section className="bg-powder-pink py-24 md:py-36 px-6 md:px-12 relative overflow-hidden">
      {/* Decorative backdrop shape */}
      <div className="absolute -right-20 -top-20 w-80 h-80 rounded-full bg-warm-white/10 blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto flex flex-col justify-center items-start min-h-[30vh]">
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-20%' }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className={`text-2xl sm:text-4xl md:text-5xl lg:text-[4vw] font-light leading-[1.3] text-deep-earth tracking-tight max-w-4xl ${
            lang === 'ar' ? 'font-ar text-right' : 'font-sans text-left'
          }`}
        >
          {t('manifesto.quote')}
        </motion.p>
      </div>
    </section>
  );
}
