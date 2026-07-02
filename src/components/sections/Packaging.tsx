'use client';

import React from 'react';
import { useLang } from '../providers/LanguageProvider';
import SectionLabel from '../ui/SectionLabel';
import ParallaxImage from '../ui/ParallaxImage';

export default function Packaging() {
  const { lang } = useLang();

  const components = [
    {
      name: lang === 'en' ? 'Signature Gift Box' : 'علبة الهدايا المميزة',
      desc: lang === 'en'
        ? 'Matte powder pink rigid box (HEX #E2CAC0) featuring a tonal blind-embossed rose mark. Elegant, thick, and durable, meant to be repurposed in the home.'
        : 'علبة متينة بلون وردي باهت مطفأ (HEX #E2CAC0) تتميز بشعار وردة بارز متناسق. مصممة لتبقى ويتم استخدامها كحافظة في المنزل.',
    },
    {
      name: lang === 'en' ? 'Woven Cotton Ribbon' : 'أشرطة القطن المنسوجة',
      desc: lang === 'en'
        ? 'Heavyweight woven cotton ribbon in warm stone-beige (HEX #CAB0A8). Tied by hand in a flat luxury knot. No synthetic gloss.'
        : 'أشرطة قطنية منسوجة ثقيلة الوزن بلون بيج حجري دافئ (HEX #CAB0A8). تُربط يدوياً في عقدة مسطحة فاخرة وخالية من اللمعان البلاستيكي.',
    },
    {
      name: lang === 'en' ? 'Handmade Wax Seal' : 'ختم الشمع المصنوع يدوياً',
      desc: lang === 'en'
        ? 'Terracotta-tinted custom wax seal hand-pressed onto the vellum tissue folding. Every order contains a unique imprint.'
        : 'ختم شمع مخصص بلون الطين الفخاري، يضغط يدوياً على ورق التغليف الداخلي الرقيق. كل طلب يحمل بصمة ختم فريدة.',
    },
    {
      name: lang === 'en' ? 'Seeded Note Card' : 'بطاقة الإهداء بالبذور',
      desc: lang === 'en'
        ? 'Heavy cotton note card embedded with wildflower seeds. The recipient can plant the card to grow wildflowers in their garden.'
        : 'بطاقة إهداء قطنية ثقيلة مدمجة ببذور الزهور البرية. يمكن لمتلقي الهدية زراعة البطاقة لتنمو أزهار برية في بستانه.',
    },
  ];

  return (
    <section className="py-24 md:py-36 px-6 md:px-12 bg-soft-ivory overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Visual Showcase (Parallax Image) */}
        <div className="relative aspect-[1/1] w-full max-w-lg mx-auto overflow-hidden bg-warm-white order-2 lg:order-1">
          <ParallaxImage
            src="/images/packaging.png"
            alt="Valley Rose luxury packaging detailing"
            offset={40}
          />
        </div>

        {/* Technical Detail Breakdown */}
        <div className="flex flex-col gap-8 order-1 lg:order-2">
          <SectionLabel num="08" label={lang === 'en' ? 'Unboxing Experience' : 'تجربة فتح الهدايا'} />

          <h2 className={`text-4xl md:text-5xl font-light text-deep-earth tracking-tight leading-tight ${
            lang === 'ar' ? 'font-ar text-right' : 'font-sans text-left'
          }`}>
            {lang === 'en'
              ? 'Thoughtful tactile layers designed for viral sharing.'
              : 'طبقات ملموسة مدروسة بعناية صممت لتبهر وتثير الرغبة في المشاركة.'
            }
          </h2>

          <div className="grid grid-cols-1 gap-6 mt-6">
            {components.map((comp, idx) => (
              <div key={idx} className={`flex flex-col gap-2 border-b border-deep-earth/5 pb-4 ${
                lang === 'ar' ? 'text-right' : 'text-left'
              }`}>
                <h3 className={`text-lg font-medium text-deep-earth ${lang === 'ar' ? 'font-ar' : ''}`}>
                  {comp.name}
                </h3>
                <p className="text-sm text-warm-umber font-light leading-relaxed">
                  {comp.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
