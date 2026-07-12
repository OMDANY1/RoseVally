'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useLang } from '../providers/LanguageProvider';
import SectionLabel from '../ui/SectionLabel';
import Image from 'next/image';

export default function CreativeTerritory() {
  const { lang, t } = useLang();
  // Common fade reveals with Tidal Motion curve (rises slowly, suspends, settles gently)
  const revealUp = {
    hidden: { opacity: 0, y: 35 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 1.6, ease: [0.25, 1, 0.5, 1] as const },
    },
  };

  const staggerContainer = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.18,
      },
    },
  };

  return (
    <section id="territories" className="py-24 md:py-36 bg-soft-ivory overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <SectionLabel num="03" label={t('nav.territories')} />

        <div className="max-w-3xl mb-24 md:mb-32">
          <h2 className={`text-4xl md:text-6xl font-light text-deep-earth tracking-tight leading-tight ${
            lang === 'ar' ? 'font-ar text-right' : 'font-sans text-left'
          }`}>
            {lang === 'en'
              ? 'Four distinct creative proposals constructed to define the visual direction of Valley Rose.'
              : 'أربع مسارات إبداعية متكاملة تمت صياغتها لتحديد التوجه الفني والجمالي لوادي الورد.'
            }
          </h2>
        </div>

        {/* ─── TERRITORY 01: KHADRA (LEFT-HEAVY ORGANIC) ─── */}
        <div className="mb-32 md:mb-48 border-b border-deep-earth/5 pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Image column (Left-heavy) */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-10%' }}
              variants={revealUp}
              className="lg:col-span-7 relative aspect-[4/5] w-full overflow-hidden bg-warm-white"
            >
              <Image
                src="/images/moodboard-01.png"
                alt="Khadra Territory Visual"
                fill
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="object-cover filter saturate-[0.8] hover:saturate-100 transition-all duration-[2s] ease-out"
              />
              <div className="absolute top-8 left-8 bg-warm-white/95 backdrop-blur px-4 py-2 border border-deep-earth/5">
                <span className="font-mono text-xs text-rose-dust uppercase tracking-widest font-medium">T01 / Khadra</span>
              </div>
            </motion.div>

            {/* Right Information Column */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-10%' }}
              variants={staggerContainer}
              className="lg:col-span-5 flex flex-col gap-8 lg:pl-8"
            >
              <motion.div variants={revealUp} className="flex flex-col gap-2">
                <h3 className={`text-3xl md:text-4xl font-light text-deep-earth ${lang === 'ar' ? 'font-ar text-right' : ''}`}>
                  الخُضرة — Khadra
                </h3>
                <span className="text-xs uppercase tracking-[0.2em] text-stone-mist">The Living Green</span>
              </motion.div>

              <motion.p variants={revealUp} className="text-sm font-light text-warm-umber leading-relaxed">
                {lang === 'en'
                  ? 'Inspired by the moment morning light filters through Qatif date palms. Everything is saturated with quiet abundance, patient growth, and soil-fresh warmth.'
                  : 'مستوحى من اللحظة التي يتسلل فيها ضوء الصباح الباكر عبر بساتين نخيل القطيف. وفرة ناعمة، نمو صبور، ودفء ينبض بالحياة من قلب الأرض.'
                }
              </motion.p>

              {/* Keywords */}
              <motion.div variants={revealUp} className="flex flex-wrap gap-2">
                {['Organic', 'Alive', 'Breathing', 'Patient', 'Lush'].map((kw) => (
                  <span key={kw} className="text-[10px] uppercase tracking-wider text-warm-umber border border-deep-earth/5 bg-warm-white/40 px-3 py-1">
                    {kw}
                  </span>
                ))}
              </motion.div>

              {/* Swatches */}
              <motion.div variants={revealUp} className="flex flex-col gap-3">
                <span className="text-[10px] uppercase tracking-widest text-stone-mist font-medium">Color Palette</span>
                <div className="flex gap-1.5">
                  {['#F2EDE4', '#D4CDB8', '#B8C4AE', '#8FA886', '#5C7055'].map((color) => (
                    <div key={color} className="w-8 h-8 border border-deep-earth/5" style={{ backgroundColor: color }} title={color} />
                  ))}
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* ─── TERRITORY 02: AL-NAB'A (RIGHT-HEAVY IMMERSIVE - RECOMMENDED) ─── */}
        <div className="mb-32 md:mb-48 border-b border-deep-earth/5 pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Info Column */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-10%' }}
              variants={staggerContainer}
              className="lg:col-span-5 order-2 lg:order-1 flex flex-col gap-8 lg:pr-8"
            >
              <motion.div variants={revealUp} className="flex flex-col gap-2">
                <div className="flex items-center gap-3">
                  <h3 className={`text-3xl md:text-4xl font-light text-deep-earth ${lang === 'ar' ? 'font-ar text-right' : ''}`}>
                    {lang === 'en' ? 'الحديقة الساحلية — The Coastal Garden' : 'الحديقة الساحلية — The Coastal Garden'}
                  </h3>
                  <span className="text-[9px] uppercase tracking-widest bg-powder-pink/50 text-deep-earth px-2 py-0.5 font-medium">Selected</span>
                </div>
                <span className="text-xs uppercase tracking-[0.2em] text-stone-mist">
                  {lang === 'en' ? 'Garden × Tide × Pearl' : 'الحديقة والمد واللؤلؤ'}
                </span>
              </motion.div>

              <motion.p variants={revealUp} className="text-sm font-light text-warm-umber leading-relaxed">
                {lang === 'en'
                  ? "A visual world shaped by the quiet meeting of botanical growth and tidal movement. Inspired by Saihat's coastal springs, combining the deep rootedness of palm groves with the luminous reflection and rhythmic flow of the Gulf."
                  : 'محيط بصري يتشكل عند ملتقى النمو النباتي وحركة المد الهادئة. مستوحى من واحات سيهات الساحلية وينابيعها، ليجمع بين عمق بساتين النخيل والبريق العاكس لسطح مياه الخليج المنساب.'
                }
              </motion.p>

              {/* Keywords */}
              <motion.div variants={revealUp} className="flex flex-wrap gap-2">
                {(lang === 'en' 
                  ? ['Tidal Flow', 'Pearl Luster', 'Reflection', 'Translucency', 'Rootedness']
                  : ['حركة المد', 'بريق اللؤلؤ', 'انعكاس الضوء', 'نقاء التكوين', 'عراقة الجذور']
                ).map((kw) => (
                  <span key={kw} className="text-[10px] uppercase tracking-wider text-warm-umber border border-deep-earth/5 bg-warm-white/40 px-3 py-1">
                    {kw}
                  </span>
                ))}
              </motion.div>

              {/* Swatches */}
              <motion.div variants={revealUp} className="flex flex-col gap-3">
                <span className="text-[10px] uppercase tracking-widest text-stone-mist font-medium">Color Palette</span>
                <div className="flex gap-1.5">
                  {['#FAF7F3', '#E2CAC0', '#CBDCD8', '#DFD7C7', '#A2B097'].map((color) => (
                    <div key={color} className="w-8 h-8 border border-deep-earth/5" style={{ backgroundColor: color }} title={color} />
                  ))}
                </div>
              </motion.div>
            </motion.div>

            {/* Right Image Column (Right-heavy) */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-10%' }}
              variants={revealUp}
              className="lg:col-span-7 order-1 lg:order-2 relative aspect-[4/3] w-full overflow-hidden bg-warm-white"
            >
              <Image
                src="/images/moodboard-02.png"
                alt="Al-Nab'a Territory Visual"
                fill
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="object-cover filter saturate-[0.8] hover:saturate-100 transition-all duration-[2s] ease-out"
              />
              <div className="absolute top-8 right-8 bg-warm-white/95 backdrop-blur px-4 py-2 border border-deep-earth/5">
                <span className="font-mono text-xs text-rose-dust uppercase tracking-widest font-medium">T02 / Al-Nab&apos;a</span>
              </div>
            </motion.div>
          </div>
        </div>

        {/* ─── TERRITORY 03: AL-RIH (CENTERED & AIRY) ─── */}
        <div className="mb-32 md:mb-48 border-b border-deep-earth/5 pb-24 text-center">
          <div className="max-w-4xl mx-auto flex flex-col gap-12 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={revealUp}
              className="flex flex-col gap-3 items-center"
            >
              <span className="font-mono text-xs text-rose-dust uppercase tracking-widest font-medium">T03 / Al-Rih</span>
              <h3 className={`text-3xl md:text-4xl font-light text-deep-earth ${lang === 'ar' ? 'font-ar' : ''}`}>
                الريح — Al-Rih
              </h3>
              <span className="text-xs uppercase tracking-[0.2em] text-stone-mist">The Wind</span>
            </motion.div>

            {/* Wide Centered Image */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-10%' }}
              variants={revealUp}
              className="relative w-full aspect-[21/9] overflow-hidden bg-warm-white border border-deep-earth/5"
            >
              <Image
                src="/images/moodboard-03.png"
                alt="Al-Rih Territory Visual"
                fill
                sizes="100vw"
                className="object-cover filter saturate-[0.8] hover:saturate-100 transition-all duration-[2s] ease-out"
              />
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
              className="flex flex-col gap-6 max-w-xl items-center"
            >
              <motion.p variants={revealUp} className="text-sm font-light text-warm-umber leading-relaxed">
                {lang === 'en'
                  ? 'Movement without urgency. The Gulf breeze passing through palm fronds with a distinct, song-like murmur. Designs defined by flow, grace, and organic wind-lines.'
                  : 'حركة ونسيم هادئ بلا صخب. نسيم الخليج يمر عبر السعف كهمس شاعري دافئ. حركة رشيقة، تدفق انسيابي، وجمالية انسيابية عضوية.'
                }
              </motion.p>

              {/* Swatches */}
              <motion.div variants={revealUp} className="flex gap-2 justify-center">
                {['#FAFAF6', '#EDE8DC', '#D8CCB8', '#BFB5A0', '#8C8070'].map((color) => (
                  <div key={color} className="w-8 h-8 rounded-full border border-deep-earth/5" style={{ backgroundColor: color }} title={color} />
                ))}
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* ─── TERRITORY 04: AL-DHIL (ASYMMETRIC GRID GEOMETRY) ─── */}
        <div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Image Column (Geometric Offset) */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-10%' }}
              variants={revealUp}
              className="lg:col-span-6 relative aspect-[1/1] w-full overflow-hidden bg-warm-white border border-deep-earth/5"
            >
              <Image
                src="/images/moodboard-04.png"
                alt="Al-Dhil Territory Visual"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover filter saturate-[0.8] hover:saturate-100 transition-all duration-[2s] ease-out"
              />
              <div className="absolute bottom-8 left-8 bg-warm-white/95 backdrop-blur px-4 py-2 border border-deep-earth/5">
                <span className="font-mono text-xs text-rose-dust uppercase tracking-widest font-medium">T04 / Al-Dhil</span>
              </div>
            </motion.div>

            {/* Right Info Column (Structured) */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-10%' }}
              variants={staggerContainer}
              className="lg:col-span-6 flex flex-col gap-8 lg:pl-12"
            >
              <motion.div variants={revealUp} className="flex flex-col gap-2">
                <h3 className={`text-3xl md:text-4xl font-light text-deep-earth ${lang === 'ar' ? 'font-ar text-right' : ''}`}>
                  الظل — Al-Dhil
                </h3>
                <span className="text-xs uppercase tracking-[0.2em] text-stone-mist">The Shadow</span>
              </motion.div>

              <motion.p variants={revealUp} className="text-sm font-light text-warm-umber leading-relaxed">
                {lang === 'en'
                  ? 'Inspired by the geometric play of shadow on Qatif\'s ancient stone walls. Structured layouts, bold negative space, and absolute graphic restraint.'
                  : 'مستوحى من الهندسة الطبيعية للظلال الملقاة على الجدران الطينية والحجرية في عمارة القطيف التراثية. مساحات سلبية جريئة، وانضباط هيكلي صارم.'
                }
              </motion.p>

              {/* Keywords */}
              <motion.div variants={revealUp} className="flex flex-wrap gap-2">
                {['Geometric', 'Shadow', 'Structural', 'Bold', 'Asymmetric'].map((kw) => (
                  <span key={kw} className="text-[10px] uppercase tracking-wider text-warm-umber border border-deep-earth/5 bg-warm-white/40 px-3 py-1">
                    {kw}
                  </span>
                ))}
              </motion.div>

              {/* Swatches */}
              <motion.div variants={revealUp} className="flex flex-col gap-3">
                <span className="text-[10px] uppercase tracking-widest text-stone-mist font-medium">Color Palette</span>
                <div className="flex gap-1.5">
                  {['#F5F0E8', '#E0D8CC', '#C8B8A4', '#8C7860', '#3C3028'].map((color) => (
                    <div key={color} className="w-8 h-8 border border-deep-earth/5" style={{ backgroundColor: color }} title={color} />
                  ))}
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>

      </div>
    </section>
  );
}
