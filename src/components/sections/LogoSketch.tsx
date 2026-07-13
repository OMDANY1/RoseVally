'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useLang } from '../providers/LanguageProvider';
import SectionLabel from '../ui/SectionLabel';
import Image from 'next/image';

export default function LogoSketch() {
  const { lang } = useLang();

  // Easing curve following the "Tidal Motion" rhythm
  const tidalTransition = {
    duration: 1.6,
    ease: [0.25, 1, 0.5, 1] as const
  };

  const revealUp = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: tidalTransition
    }
  };

  const stretchMask = {
    hidden: { clipPath: 'inset(100% 0 0 0)' },
    visible: {
      clipPath: 'inset(0% 0 0 0)',
      transition: { duration: 1.8, ease: [0.25, 1, 0.5, 1] as const }
    }
  };

  const conceptualLenses = lang === 'en' 
    ? ['Bloom', 'Tide', 'Pearl'] 
    : ['تفتّح', 'مدّ', 'لؤلؤ'];

  return (
    <section id="sketch-exploration" className="py-24 md:py-36 px-6 md:px-12 bg-warm-white overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        {/* Section Header */}
        <div className="w-full flex flex-col gap-6 md:gap-8 mb-16 md:mb-24">
          <SectionLabel 
            num="06a" 
            label={lang === 'en' ? 'Form Studies / 01–16' : 'دراسات الشكل / ٠١–١٦'} 
          />
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7">
              <motion.h2
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-10%' }}
                variants={revealUp}
                className={`text-4xl sm:text-5xl md:text-6xl font-light text-deep-earth tracking-tight leading-tight ${
                  lang === 'ar' ? 'font-ar text-right' : 'font-sans text-left'
                }`}
              >
                {lang === 'en' ? (
                  <>Before the mark,<br />there was movement.</>
                ) : (
                  <>قبل الرمز،<br />كانت هناك حركة.</>
                )}
              </motion.h2>
            </div>
            
            <div className="lg:col-span-5 lg:pt-2">
              <motion.p
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-10%' }}
                variants={revealUp}
                className={`text-sm sm:text-base font-light text-warm-umber leading-relaxed max-w-lg ${
                  lang === 'ar' ? 'font-ar text-right' : 'font-sans text-left'
                }`}
              >
                {lang === 'en' ? (
                  <>
                    The first sketches did not begin with a rose. They began with a question:
                    <span className="block my-3 text-deep-earth italic font-serif">
                      How can a form exist somewhere between a bloom, a tide, and a pearl?
                    </span>
                    These studies explore reduction, rhythm, and ambiguity — searching for a symbol that feels organic before it feels obvious.
                  </>
                ) : (
                  <>
                    لم تبدأ المحاولات الأولى برسم وردة. بدأت بسؤال:
                    <span className="block my-3 text-deep-earth italic font-ar font-medium">
                      كيف يمكن لشكل واحد أن يقف بين التفتّح، وحركة الماء، وهدوء اللؤلؤ؟
                    </span>
                    دراسات أولية تبحث في الاختزال والإيقاع وتعدد القراءة، وصولاً إلى رمز يبدو عضوياً قبل أن يكون مباشراً.
                  </>
                )}
              </motion.p>
            </div>
          </div>
        </div>

        {/* Large Scale Sketch Sheet */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-5%' }}
          variants={stretchMask}
          className="w-full max-w-5xl aspect-[1000/786] relative bg-soft-ivory/30 border border-deep-earth/5 shadow-[0_4px_30px_rgba(30,26,24,0.015)] overflow-hidden"
        >
          {/* Subtle zoom transition on hover (Desktop only) */}
          <motion.div 
            className="w-full h-full relative"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 1.2, ease: [0.25, 1, 0.5, 1] }}
          >
            <Image
              src="/images/logo-sketches.jpg"
              alt={
                lang === 'en' 
                  ? 'Hand-drawn pencil studies exploring minimal organic logo forms for Valley Rose.' 
                  : 'دراسات مرسومة بالقلم الرصاص لاستكشاف أشكال عضوية مختزلة لهوية فالي روز.'
              }
              fill
              sizes="(max-width: 1024px) 100vw, 80vw"
              priority
              className="object-cover pointer-events-none select-none filter contrast-[1.02]"
            />
          </motion.div>
        </motion.div>

        {/* Conceptual Lenses */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.2 } }
          }}
          className="flex justify-center items-center gap-12 sm:gap-24 mt-12 md:mt-16 w-full"
        >
          {conceptualLenses.map((lens, index) => (
            <motion.div
              key={index}
              variants={revealUp}
              className="flex flex-col items-center gap-2"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-powder-pink" />
              <span className={`text-[10px] sm:text-xs uppercase tracking-[0.3em] text-stone-mist font-medium ${
                lang === 'ar' ? 'font-ar' : 'font-sans'
              }`}>
                {lens}
              </span>
            </motion.div>
          ))}
        </motion.div>

        {/* Transition statement */}
        <div className="w-full border-t border-deep-earth/10 pt-16 mt-20 md:mt-24 text-center">
          <motion.p
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={revealUp}
            className={`text-base sm:text-lg text-stone-nude italic leading-relaxed ${
              lang === 'ar' ? 'font-ar' : 'font-sans'
            }`}
          >
            {lang === 'en' 
              ? 'From sixteen studies, four ideas began to hold.'
              : 'من ست عشرة محاولة، بدأت أربع أفكار تتماسك.'
            }
          </motion.p>
        </div>
      </div>
    </section>
  );
}
