'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useLang } from '../providers/LanguageProvider';
import SectionLabel from '../ui/SectionLabel';

export default function Personas() {
  const { lang } = useLang();

  const personas = [
    {
      role: lang === 'en' ? 'The Bride' : 'العروس',
      name: 'Noor',
      age: '26–34',
      bio: lang === 'en'
        ? 'Her wedding is the most photographed day of her life. She needs absolute visual excellence.'
        : 'زفافها هو اليوم الأكثر توثيقاً وتصويراً في حياتها. تبحث عن الامتياز البصري الكامل.',
      pain: lang === 'en' ? 'Local florists do not match her international aesthetic standards.' : 'منسقو الزهور المحليون لا يطابقون تطلعاتها الجمالية العالمية.',
    },
    {
      role: lang === 'en' ? 'The VIP Gifter' : 'المهدي الكبير والراقي',
      name: 'Khalid',
      age: '38–55',
      bio: lang === 'en'
        ? 'Senior executive. The gift represents his taste and status. He values presentation.'
        : 'تنفيذي رفيع المستوى. تمثل الهدية ذوقه ومكانته الاجتماعية. يقدر العرض والتفاصيل الفاخرة.',
      pain: lang === 'en' ? 'Cannot find standard premium services that guarantee absolute discretion and quality.' : 'صعوبة العثور على خدمات فاخرة قياسية تضمن الجودة الكاملة والسرية.',
    },
    {
      role: lang === 'en' ? 'Corporate Affairs' : 'العلاقات العامة والشؤون المؤسسية',
      name: 'Hessa',
      age: '30–45',
      bio: lang === 'en'
        ? 'Public relations manager. Needs a floral partner who delivers on brand, at scale, with seamless billing.'
        : 'مديرة العلاقات العامة. تحتاج شريكاً زهرياً يقدم جودة متسقة ومواعيد منضبطة.',
      pain: lang === 'en' ? 'Vendors fail to meet corporate premium standards consistently.' : 'فشل الموردين في تلبية المعايير المؤسسية الفاخرة بشكل متسق.',
    },
  ];

  return (
    <section className="py-24 md:py-36 px-6 md:px-12 bg-warm-white">
      <div className="max-w-7xl mx-auto">
        <SectionLabel num="07" label={lang === 'en' ? 'Target Audience' : 'الجمهور المستهدف'} />

        <div className="max-w-3xl mb-16 md:mb-24">
          <h2 className={`text-4xl md:text-5xl font-light text-deep-earth tracking-tight leading-tight ${
            lang === 'ar' ? 'font-ar' : ''
          }`}>
            {lang === 'en'
              ? 'Serving patrons who view beauty as a form of respect.'
              : 'نخدم النخبة الذين يرون في الجمال شكلاً من أشكال الاحترام والتقدير.'
            }
          </h2>
        </div>

        {/* Personas Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {personas.map((pers, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="p-8 bg-soft-ivory border border-deep-earth/5 hover:border-powder-pink transition-all duration-500 flex flex-col justify-between"
            >
              <div className={`flex flex-col gap-6 ${lang === 'ar' ? 'text-right' : 'text-left'}`}>
                {/* Header */}
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] uppercase tracking-widest text-rose-dust font-medium">
                    {pers.role}
                  </span>
                  <h3 className={`text-2xl font-light text-deep-earth ${lang === 'ar' ? 'font-ar' : ''}`}>
                    {pers.name}
                  </h3>
                  <span className="text-xs text-stone-mist">{pers.age}</span>
                </div>

                {/* Bio */}
                <p className="text-sm font-light text-warm-umber leading-relaxed">
                  {pers.bio}
                </p>
              </div>

              {/* Pain points */}
              <div className={`border-t border-deep-earth/10 pt-6 mt-8 ${lang === 'ar' ? 'text-right' : 'text-left'}`}>
                <span className="text-[9px] uppercase tracking-widest text-stone-nude font-medium block mb-2">
                  Key Objective
                </span>
                <p className="text-xs text-stone-mist font-light leading-relaxed">
                  {pers.pain}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
