'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useLang } from '../providers/LanguageProvider';
import Image from 'next/image';

export default function ClosingManifesto() {
  const { lang } = useLang();

  return (
    <section className="relative min-h-[90svh] flex items-center justify-center overflow-hidden bg-deep-earth">
      {/* Background Image Layer */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/closing-hero.png"
          alt="Valley Rose Golden Field"
          fill
          sizes="100vw"
          className="object-cover opacity-30 mix-blend-screen"
        />
        {/* Dark overlay gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-deep-earth via-deep-earth/80 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-12 text-center flex flex-col items-center gap-8">
        <motion.span
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-sm font-sans tracking-[0.4em] text-champagne-cream uppercase font-light"
        >
          VALLEY ROSE
        </motion.span>

        <div className="w-[1px] h-16 bg-rose-dust/30" />

        <motion.blockquote
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className={`text-2xl sm:text-4xl md:text-5xl font-light leading-relaxed text-warm-white italic max-w-3xl ${
            lang === 'ar' ? 'font-ar text-center' : 'font-sans text-center'
          }`}
        >
          {lang === 'en' ? (
            <>
              &ldquo;Not a flower shop.<br />
              A house of beauty.<br />
              Rooted in the oldest soil of Arabia.<br />
              Expressed in the language of now.&rdquo;
            </>
          ) : (
            <>
              &ldquo;ليس محل زهور.<br />
              بيت الجمال الرفيع.<br />
              متجذر في أعرق تربة الجزيرة العربية.<br />
              ومعبر عنه بلغة الحاضر.&rdquo;
            </>
          )}
        </motion.blockquote>

        <motion.span
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.6 }}
          className="text-[10px] uppercase tracking-widest text-[#E8DECE]/40 font-light mt-4"
        >
          {lang === 'en' 
            ? 'Saihat · Qatif · Eastern Province · Kingdom of Saudi Arabia'
            : 'سيهات · القطيف · المنطقة الشرقية · المملكة العربية السعودية'
          }
        </motion.span>
      </div>
    </section>
  );
}
