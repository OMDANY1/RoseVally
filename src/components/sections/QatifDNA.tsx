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
      arSymbol: 'النخلة',
      title: lang === 'en' ? 'The Palm Grove' : 'بستان النخيل',
      desc: lang === 'en' 
        ? 'Qatif\'s date palm groves are among the oldest continuously cultivated landscapes in Arabia. Their geometry — repeating verticals and filtered light — becomes a design language.' 
        : 'بساتين نخيل القطيف من أقدم المشاهد الطبيعية المزروعة باستمرار في الجزيرة العربية. هندستها — الخطوط العمودية المتكررة والضوء المصفى — تصبح لغة تصميم.',
    },
    {
      arSymbol: 'العيون',
      title: lang === 'en' ? 'The Natural Springs' : 'العيون الطبيعية',
      desc: lang === 'en' 
        ? 'Fed by underground artesian springs, water rises without effort. This is our brand metaphor: beauty that emerges naturally, reflecting depth, stillness and quiet abundance.' 
        : 'تُغذى القطيف بالينابيع الارتوازية — الماء يرتفع من الأعماق دون جهد ودون قوة. هذه استعارة علامتنا: الجمال الذي ينبثق بشكل طبيعي، ليعكس العمق والهدوء والوفرة.',
    },
    {
      arSymbol: 'الظل',
      title: lang === 'en' ? 'Shadow & Light' : 'الظل والنور',
      desc: lang === 'en' 
        ? 'The interplay of dappled light through palm fronds onto stone and water. Shadow is not absence — it is texture, depth, and rest. We use shadow as a design material.' 
        : 'تلاعب الضوء المرقش عبر السعف على الحجر أو الماء. الظل ليس غياباً — إنه نسيج وعمق وراحة. نستخدم الظل كمادة تصميم أساسية.',
    },
    {
      arSymbol: 'الأرض',
      title: lang === 'en' ? 'Agricultural Heritage' : 'الإرث الزراعي',
      desc: lang === 'en' 
        ? 'Centuries of cultivating pomegranates, citrus, and roses. Valley Rose inherits this legacy, positioning ourselves not as decorators, but as cultivators.' 
        : 'قرون من زراعة الرمان والحمضيات والورود. يرث وادي الورد هذا الإرث الزراعي، لنضع أنفسنا كمزارعين ومصممين، وليس مجرد منسقين.',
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
