'use client';

import React from 'react';
import { useLang } from '../providers/LanguageProvider';
import SectionLabel from '../ui/SectionLabel';
import ImageReveal from '../ui/ImageReveal';

export default function EditorialGallery() {
  const { lang } = useLang();

  const galleryItems = [
    {
      src: '/images/rose-macro.png',
      alt: 'Blush pink rose macro close-up',
      span: 'col-span-1 md:col-span-2 row-span-1',
      aspect: 'aspect-[16/10]',
    },
    {
      src: '/images/editorial-arrangement.png',
      alt: 'Luxury vase rose arrangement in natural light',
      span: 'col-span-1',
      aspect: 'aspect-[3/4]',
    },
    {
      src: '/images/event-decor.png',
      alt: 'Premium event candlelight table setup',
      span: 'col-span-1',
      aspect: 'aspect-[1/1]',
    },
    {
      src: '/images/packaging.png',
      alt: 'Ribbon tied gift box detailing',
      span: 'col-span-1 md:col-span-2',
      aspect: 'aspect-[16/9]',
    },
  ];

  return (
    <section className="py-24 md:py-36 px-6 md:px-12 bg-warm-white">
      <div className="max-w-7xl mx-auto">
        <SectionLabel num="03" label={lang === 'en' ? 'Art Direction' : 'الاتجاه الفني'} />

        <div className="max-w-3xl mb-16">
          <h2 className={`text-4xl md:text-5xl font-light text-deep-earth tracking-tight leading-tight ${
            lang === 'ar' ? 'font-ar' : ''
          }`}>
            {lang === 'en'
              ? 'Sensory storytelling expressed through light, shadow and organic form.'
              : 'رواية حسية للمشهد معبر عنها من خلال الضوء، والظل، والأشكال العضوية.'
            }
          </h2>
        </div>

        {/* Asymmetric Masonry Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {galleryItems.map((item, idx) => (
            <div key={idx} className={`${item.span} overflow-hidden bg-soft-ivory relative ${item.aspect}`}>
              <ImageReveal
                src={item.src}
                alt={item.alt}
                fill
                className="hover:scale-102 transition-transform duration-[1.5s] ease-out"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
