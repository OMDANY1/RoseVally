'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useLang } from '../providers/LanguageProvider';
import SectionLabel from '../ui/SectionLabel';
import ImageReveal from '../ui/ImageReveal';

export default function Services() {
  const { lang } = useLang();

  const services = [
    {
      num: '01',
      title: lang === 'en' ? 'Luxury Flower Boutique' : 'بوتيك زهور فاخرة',
      desc: lang === 'en' ? 'Bespoke daily arrangements crafted with rare stems for discerning homes.' : 'تنسيقات يومية مخصصة مصنوعة من أغصان نادرة للمنازل الراقية.',
      image: '/images/arrangements.png',
    },
    {
      num: '02',
      title: lang === 'en' ? 'Wedding Floral Styling' : 'تنسيق زهور الأعراس',
      desc: lang === 'en' ? 'Transforming spaces into breathtaking poetic landscapes of scent and color.' : 'تحويل المساحات إلى مشاهد شعرية خلابة تعبق بالرائحة واللون.',
      image: '/images/wedding.png',
    },
    {
      num: '03',
      title: lang === 'en' ? 'Event Floral Decoration' : 'زهور الفعاليات والمناسبات',
      desc: lang === 'en' ? 'Immersive floral designs for corporate gatherings, VIP launches, and private dinners.' : 'تصاميم زهرية غامرة للاجتماعات المؤسسية، وإطلاقات الشخصيات الهامة، والعشاء الخاص.',
      image: '/images/event-decor.png',
    },
    {
      num: '04',
      title: lang === 'en' ? 'Luxury Gifting & Custom Boxes' : 'علب هدايا فاخرة مخصصة',
      desc: lang === 'en' ? 'Artfully assembled gift boxes featuring hand-tied flowers and curated elements.' : 'علب هدايا مجمعة بفنية تضم زهوراً منسقة يدوياً وعناصر مختارة.',
      image: '/images/packaging.png',
    },
    {
      num: '05',
      title: lang === 'en' ? 'Corporate Gifting' : 'الهدايا المؤسسية الفاخرة',
      desc: lang === 'en' ? 'Signature gift designs tailored to communicate respect and luxury for VIP clients.' : 'تصاميم هدايا مميزة مصممة للتعبير عن التقدير والفخامة للعملاء الهامين.',
      image: '/images/hero.png',
    },
    {
      num: '06',
      title: lang === 'en' ? 'Customized Floral Experiences' : 'تجارب زهرية مخصصة',
      desc: lang === 'en' ? 'Private floral curation services, subscription models, and masterclasses.' : 'خدمات تنسيق زهور خاصة، ونماذج اشتراك، وورش عمل احترافية.',
      image: '/images/editorial-arrangement.png',
    },
  ];

  return (
    <section id="identity" className="py-24 md:py-36 px-6 md:px-12 bg-warm-white">
      <div className="max-w-7xl mx-auto">
        {/* Label */}
        <SectionLabel num="02" label={lang === 'en' ? 'Floral Offerings' : 'الخدمات والتجارب'} />

        {/* Header */}
        <div className="max-w-3xl mb-16 md:mb-24">
          <h2 className={`text-4xl md:text-5xl font-light text-deep-earth tracking-tight leading-tight ${
            lang === 'ar' ? 'font-ar' : ''
          }`}>
            {lang === 'en' 
              ? 'Immersive experiences crafted through contemporary botanical architecture.'
              : 'تجارب غامرة تصاغ عبر هندسة نباتية معاصرة.'
            }
          </h2>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10%' }}
              transition={{ duration: 0.8, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="group flex flex-col gap-6"
            >
              {/* Image Reveal */}
              <div className="aspect-[3/4] w-full overflow-hidden bg-soft-ivory relative">
                <ImageReveal
                  src={service.image}
                  alt={service.title}
                  fill
                  className="group-hover:scale-105 transition-transform duration-1000 ease-out"
                />
              </div>

              {/* Info */}
              <div className={`flex flex-col gap-2 ${lang === 'ar' ? 'text-right' : 'text-left'}`}>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs text-rose-dust font-medium">{service.num}</span>
                  <h3 className={`text-lg font-medium text-deep-earth tracking-tight ${
                    lang === 'ar' ? 'font-ar' : ''
                  }`}>
                    {service.title}
                  </h3>
                </div>
                <p className="text-sm text-warm-umber font-light leading-relaxed">
                  {service.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
