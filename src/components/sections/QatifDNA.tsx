'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useLang } from '../providers/LanguageProvider';
import SectionLabel from '../ui/SectionLabel';
import Image from 'next/image';

export default function QatifDNA() {
  const { lang, t } = useLang();
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const imgY = useTransform(scrollYProgress, [0, 1], [-60, 60]);

  const dnaItems = [
    {
      arSymbol: 'الساحل',
      title: lang === 'en' ? 'The Coastal Palm' : 'النخلة الساحلية',
      desc: lang === 'en' 
        ? "Saihat's coastal palm groves represent the fertile lung of the Qatif oasis. Their vertical geometry meets the horizontal Gulf tide, defining our brand's structured organic layouts." 
        : 'تمثل بساتين النخيل الساحلية في سيهات امتداداً لواحة القطيف. يلتقي شموخها الرأسي مع امتداد أفق الخليج، ليصنع التوازن الهندسي لهويتنا البصرية.',
    },
    {
      arSymbol: 'اللؤلؤ',
      title: lang === 'en' ? 'Pearl Luster' : 'نقاء اللؤلؤ',
      desc: lang === 'en' 
        ? "Saihat's heritage of pearl diving inspires our search for rarity and light — representing concentric layered growth, iridescent reflections, and quiet luxury." 
        : 'تاريخ سيهات العريق في صيد واستخراج اللؤلؤ يلهمنا بالبحث عن النقاء والندرة؛ تكوين دائري يرمز للنمو الصبور وانعكاسات الضوء الطبيعية.',
    },
    {
      arSymbol: 'المد',
      title: lang === 'en' ? 'Tidal Rhythm' : 'إيقاع المد والجزر',
      desc: lang === 'en' 
        ? 'The slow rise and recede of the Gulf waters. We translate this natural cadence into visual breath, generous whitespace, and organic animation timing.' 
        : 'الانسياب الهادئ لحركة المد والجزر على سواحل سيهات. نترجم هذا التسامي الطبيعي إلى مساحات بيضاء ووثبات حركية بالغة النعومة والانسياب.',
    },
    {
      arSymbol: 'النبع',
      title: lang === 'en' ? 'Spring Reflections' : 'صفاء الانعكاس',
      desc: lang === 'en' 
        ? 'Inspired by oasis artesian springs flowing coastal-ward. Water as a design element — reflecting sky and palms, introducing transparency and depth.' 
        : 'مستوحى من ينابيع الواحة الجارية نحو الساحل. نستخدم صفاء الماء كعنصر تعبيري يعكس النور، مانحاً تجربة العلامة شفافية وعمقاً.',
    },
  ];

  return (
    <section ref={containerRef} id="qatif" className="py-24 md:py-36 px-6 md:px-12 bg-soft-ivory overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Text Storytelling */}
        <div className="flex flex-col gap-8">
          <SectionLabel num="01" label={t('qatif.title')} />
          
          <h2 className={`text-4xl md:text-5xl font-light text-deep-earth tracking-tight leading-tight ${
            lang === 'ar' ? 'font-ar' : ''
          }`}>
            {t('qatif.sub')}
          </h2>

          <p className="text-base text-warm-umber font-light leading-relaxed max-w-xl">
            {t('qatif.intro')}
          </p>

          {/* DNA Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mt-6">
            {dnaItems.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col gap-3 p-6 bg-warm-white border border-deep-earth/5 hover:border-powder-pink transition-colors duration-500"
              >
                <span className="font-ar text-sm font-light text-rose-dust">{item.arSymbol}</span>
                <h3 className={`text-lg font-medium text-deep-earth ${lang === 'ar' ? 'font-ar' : ''}`}>
                  {item.title}
                </h3>
                <p className="text-xs text-warm-umber font-light leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="border-t border-deep-earth/10 pt-8 mt-4">
            <blockquote className={`text-sm italic text-stone-nude leading-relaxed ${
              lang === 'ar' ? 'font-ar text-right' : 'font-sans text-left'
            }`}>
              {t('qatif.statement')}
            </blockquote>
          </div>
        </div>

        {/* Editorial Image Showcase */}
        <div className="relative aspect-[4/5] w-full max-w-lg mx-auto overflow-hidden bg-warm-white">
          <motion.div style={{ y: imgY }} className="absolute -top-20 -bottom-20 left-0 right-0">
            <Image
              src="/images/qatif-oasis.png"
              alt="Qatif Oasis Heritage Landscape"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover opacity-90"
            />
            {/* Soft gradient curtain */}
            <div className="absolute inset-0 bg-gradient-to-t from-soft-ivory/80 via-transparent to-soft-ivory/20" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
