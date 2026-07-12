'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useLang } from '../providers/LanguageProvider';
import SectionLabel from '../ui/SectionLabel';

export default function ColorSystem() {
  const { lang, t } = useLang();
  const [copiedText, setCopiedText] = useState<string | null>(null);

  const colors = [
    {
      name: 'Warm White',
      hex: '#FAF7F3',
      rgb: 'RGB 250, 247, 243',
      cmyk: 'CMYK 0, 1, 3, 2',
      desc: lang === 'en'
        ? 'Primary background. Warm cotton tone. Psychology: openness, honesty, natural luxury.'
        : 'الخلفية الأساسية. لون قطني دافئ. سيكولوجيا: الانفتاح، والصدق، والفخامة الطبيعية.',
      bg: '#FAF7F3',
      textColor: '#1E1A18',
    },
    {
      name: 'Soft Ivory',
      hex: '#F0E8DE',
      rgb: 'RGB 240, 232, 222',
      cmyk: 'CMYK 0, 3, 8, 6',
      desc: lang === 'en'
        ? 'Secondary background and surfaces. Psychology: stability, warmth, heritage.'
        : 'الخلفية والأسطح الثانوية. سيكولوجيا: الاستقرار، والدفء، والإرث والتراث.',
      bg: '#F0E8DE',
      textColor: '#1E1A18',
    },
    {
      name: 'Powder Pink',
      hex: '#E2CAC0',
      rgb: 'RGB 226, 202, 192',
      cmyk: 'CMYK 0, 11, 15, 11',
      desc: lang === 'en'
        ? 'Primary accent. Tone of a rose petal in morning light. Psychology: gentleness, care, beauty.'
        : 'اللون التعبيري الأساسي. لون بتلات الورد في الصباح. سيكولوجيا: اللطف، والاهتمام، والجمال.',
      bg: '#E2CAC0',
      textColor: '#1E1A18',
    },
    {
      name: 'Rose Dust',
      hex: '#CAB0A8',
      rgb: 'RGB 202, 176, 168',
      cmyk: 'CMYK 0, 13, 17, 21',
      desc: lang === 'en'
        ? 'Woven ribbons, text indicators, and brand seals. Psychology: sophistication, age, details.'
        : 'الأشرطة المنسوجة، مؤشرات النصوص، والأختام. سيكولوجيا: الرقي، والنضج، والاهتمام بالتفاصيل.',
      bg: '#CAB0A8',
      textColor: '#FAF7F3',
    },
    {
      name: 'Deep Earth',
      hex: '#1E1A18',
      rgb: 'RGB 30, 26, 24',
      cmyk: 'CMYK 0, 13, 20, 88',
      desc: lang === 'en'
        ? 'Primary text and structural components. Warm organic near-black. Psychology: grounding, strength.'
        : 'النصوص ومكونات الهيكل الأساسية. لون عضوي دافئ يقارب السواد. سيكولوجيا: الرسوخ، والقوة.',
      bg: '#1E1A18',
      textColor: '#FAF7F3',
    },
  ];

  const handleCopy = (hex: string) => {
    navigator.clipboard.writeText(hex).then(() => {
      setCopiedText(hex);
      setTimeout(() => setCopiedText(null), 2000);
    });
  };

  const secondaryColors = [
    {
      name: 'Pearl White',
      hex: '#FCFAF6',
      rgb: 'RGB 252, 250, 246',
      desc: lang === 'en'
        ? 'Luminous, warm white reflecting natural shell and pearl surfaces.'
        : 'أبيض لؤلؤي دافئ يعكس نقاء الأصداف واللآلئ الطبيعية.',
      bg: '#FCFAF6',
    },
    {
      name: 'Sea Glass',
      hex: '#CBDCD8',
      rgb: 'RGB 203, 220, 216',
      desc: lang === 'en'
        ? 'Extremely desaturated coastal mist green. Silent undertone.'
        : 'درجة بالغة النقاء من الأخضر الساحلي الباهت كزجاج البحر.',
      bg: '#CBDCD8',
    },
    {
      name: 'Coastal Mist',
      hex: '#E5EAE9',
      rgb: 'RGB 229, 234, 233',
      desc: lang === 'en'
        ? 'Near-neutral cool tint mirroring early morning Gulf atmosphere.'
        : 'رمادي ساحلي بارد يحاكي ضباب الصباح على ضفاف الخليج.',
      bg: '#E5EAE9',
    },
    {
      name: 'Wet Sand',
      hex: '#DFD7C7',
      rgb: 'RGB 223, 215, 199',
      desc: lang === 'en'
        ? 'Refined warm shell-beige serving as an organic ground.'
        : 'بيج رملي دافئ ومطفأ يمثل رمال الساحل المبللة.',
      bg: '#DFD7C7',
    },
    {
      name: 'Botanical Sage',
      hex: '#A2B097',
      rgb: 'RGB 162, 176, 151',
      desc: lang === 'en'
        ? 'Muted desaturated sage green linking the garden to the coast.'
        : 'أخضر عشبي مطفأ يربط الغطاء النباتي بالساحل المالح.',
      bg: '#A2B097',
    },
  ];

  return (
    <section id="strategy" className="py-24 md:py-36 px-6 md:px-12 bg-warm-white">
      <div className="max-w-7xl mx-auto">
        <SectionLabel num="05" label={t('strategy.essence.label')} />

        <div className="max-w-3xl mb-16 md:mb-24">
          <h2 className={`text-4xl md:text-5xl font-light text-deep-earth tracking-tight leading-tight ${
            lang === 'ar' ? 'font-ar text-right' : 'font-sans text-left'
          }`}>
            {lang === 'en'
              ? 'Our color system draws from organic light and earthy textures.'
              : 'نظام الألوان لدينا مستمد من الضوء العضوي واللمسات الترابية.'
            }
          </h2>
        </div>

        {/* Swatches Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-20">
          {colors.map((color, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => handleCopy(color.hex)}
              className="group cursor-pointer flex flex-col bg-soft-ivory border border-deep-earth/5 hover:border-powder-pink transition-colors duration-500 overflow-hidden"
            >
              {/* Color Block */}
              <div
                className="h-48 relative transition-transform duration-700 ease-out group-hover:scale-102"
                style={{ backgroundColor: color.bg }}
              >
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-deep-earth/10 backdrop-blur-[2px]">
                  <span className="text-[10px] tracking-widest text-warm-white uppercase font-medium bg-deep-earth/80 px-3 py-1.5 rounded-full">
                    {copiedText === color.hex ? 'Copied' : 'Copy HEX'}
                  </span>
                </div>
              </div>

              {/* Specs */}
              <div className={`p-6 flex flex-col gap-3 ${lang === 'ar' ? 'text-right' : 'text-left'}`}>
                <h3 className="text-lg font-medium text-deep-earth">{color.name}</h3>
                <div className="flex flex-col font-mono text-[10px] text-stone-mist gap-0.5">
                  <span>{color.hex}</span>
                  <span>{color.rgb}</span>
                  <span>{color.cmyk || 'CMYK N/A'}</span>
                </div>
                <p className="text-xs text-warm-umber font-light leading-relaxed border-t border-deep-earth/5 pt-3 mt-2">
                  {color.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Secondary Environmental Palette */}
        <div className="border-t border-deep-earth/10 pt-16 mt-16">
          <div className="max-w-3xl mb-12">
            <h3 className={`text-2xl font-light text-deep-earth tracking-tight mb-2 ${
              lang === 'ar' ? 'font-ar text-right' : 'font-sans text-left'
            }`}>
              {lang === 'en'
                ? 'Environmental Undertones (Saihat Coast & Landscape)'
                : 'الألوان البيئية الفرعية (سواحل سيهات وتفاصيل طبيعتها)'
              }
            </h3>
            <p className="text-xs text-warm-umber font-light">
              {lang === 'en'
                ? 'Subtle coastal accents representing tidal reflection, natural pearls, and sea glass.'
                : 'درجات لونية هادئة تعكس بريق اللؤلؤ، وانعكاسات مياه الخليج، والزجاج الساحلي المطفأ.'
              }
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {secondaryColors.map((color, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => handleCopy(color.hex)}
                className="group cursor-pointer flex flex-col bg-soft-ivory border border-deep-earth/5 hover:border-powder-pink transition-colors duration-500 overflow-hidden"
              >
                {/* Color Block */}
                <div
                  className="h-32 relative transition-transform duration-700 ease-out group-hover:scale-102"
                  style={{ backgroundColor: color.bg }}
                >
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-deep-earth/10 backdrop-blur-[2px]">
                    <span className="text-[10px] tracking-widest text-warm-white uppercase font-medium bg-deep-earth/80 px-3 py-1.5 rounded-full">
                      {copiedText === color.hex ? 'Copied' : 'Copy HEX'}
                    </span>
                  </div>
                </div>

                {/* Specs */}
                <div className={`p-6 flex flex-col gap-3 ${lang === 'ar' ? 'text-right' : 'text-left'}`}>
                  <h4 className="text-sm font-medium text-deep-earth">{color.name}</h4>
                  <div className="flex flex-col font-mono text-[9px] text-stone-mist gap-0.5">
                    <span>{color.hex}</span>
                    <span>{color.rgb}</span>
                  </div>
                  <p className="text-xs text-warm-umber font-light leading-relaxed border-t border-deep-earth/5 pt-3 mt-2">
                    {color.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
