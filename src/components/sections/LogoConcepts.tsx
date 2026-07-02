'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useLang } from '../providers/LanguageProvider';
import SectionLabel from '../ui/SectionLabel';

export default function LogoConcepts() {
  const { lang } = useLang();

  const concepts = [
    {
      num: '01',
      name: lang === 'en' ? 'The Palm Architecture' : 'بنية النخلة الهندسية',
      desc: lang === 'en'
        ? 'A single date palm rendered as pure geometric lines — a vertical trunk with graduating horizontal arcs representing palm frond tiers.'
        : 'نخلة واحدة مصممة كخطوط هندسية بحتة — جذع عمودي مع أقواس أفقية متدرجة تمثل طبقات السعف.',
      tags: ['Geometric', 'Structural', 'Heritage'],
    },
    {
      num: '02',
      name: lang === 'en' ? 'The Spring Eye' : 'عين النبع',
      desc: lang === 'en'
        ? 'Three concentric circles derived from Qatif\'s artesian springs — mimicking water ripples and the cross-section of a rose stem.'
        : 'ثلاث دوائر متداخلة مستمدة من عيون القطيف الارتوازية — تحاكي تموجات الماء ومقطعاً عرضياً لساق الوردة.',
      tags: ['Concentric', 'Poetic', 'Fluid'],
    },
    {
      num: '03',
      name: lang === 'en' ? 'The Valley Form' : 'منحنيات الوادي',
      desc: lang === 'en'
        ? 'Two mirrored organic arcs forming the silhouette of a valley, symbolizing two cupped hands in a gesture of offering.'
        : 'قوسان عضويان متعاكسان يشكلان صورة وادي، يرمزان إلى يدين مضمومتين في إيماءة عطاء وتقديم.',
      tags: ['Symmetry', 'Gestural', 'Wordmark'],
    },
    {
      num: '04',
      name: lang === 'en' ? 'The Thorn Geometry' : 'هندسة الشوك',
      desc: lang === 'en'
        ? 'Nested triangles derived from a rose thorn. Communicates authenticity and natural structure over mere decorative graphics.'
        : 'مثلثات متداخلة مستمدة من شوك الورد. تعبر عن الأصالة والبنية الطبيعية بدلاً من الزخارف السطحية.',
      tags: ['Linear', 'Minimal', 'Raw'],
    },
    {
      num: '05',
      name: lang === 'en' ? 'The Qatif Lattice' : 'المشربية القطيفية',
      desc: lang === 'en'
        ? 'Mirrored diamond shapes inspired by traditional mashrabiyya architectural lattice screens filtering light.'
        : 'أشكال معينية متناظرة مستوحاة من شبكات المشربية التقليدية التي تصفي الضوء وتصنع ظلالاً هندسية.',
      tags: ['Pattern', 'Architectural', 'Light'],
    },
    {
      num: '06',
      name: lang === 'en' ? 'The Water Line' : 'خط الماء',
      desc: lang === 'en'
        ? 'A single sine wave representing sea ripples combined with an arc above. Suggests the Arabic character (و).'
        : 'موجة جيبية واحدة تمثل تموجات البحر يعلوها قوس. تشير خفية إلى الحرف العربي (و).',
      tags: ['Calligraphic', 'Coastal', 'Bilingual'],
    },
  ];

  return (
    <section className="py-24 md:py-36 px-6 md:px-12 bg-soft-ivory">
      <div className="max-w-7xl mx-auto">
        <SectionLabel num="06" label={lang === 'en' ? 'Logo Explorations' : 'مفاهيم الشعار'} />

        <div className="max-w-3xl mb-16 md:mb-24">
          <h2 className={`text-4xl md:text-5xl font-light text-deep-earth tracking-tight leading-tight ${
            lang === 'ar' ? 'font-ar text-right' : 'font-sans text-left'
          }`}>
            {lang === 'en'
              ? 'Conveying brand mythology through geometric abstraction and cultural symbols.'
              : 'نقل أسطورة العلامة التجارية من خلال التجريد الهندسي والرموز الثقافية.'
            }
          </h2>
        </div>

        {/* Grid of Concept Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {concepts.map((concept, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="p-8 bg-warm-white border border-deep-earth/5 hover:border-powder-pink transition-all duration-500 flex flex-col justify-between min-h-[260px]"
            >
              {/* Text Info */}
              <div className={`flex flex-col gap-4 ${lang === 'ar' ? 'text-right' : 'text-left'}`}>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-sm text-rose-dust font-medium">{concept.num}</span>
                  <h3 className={`text-lg font-medium text-deep-earth ${lang === 'ar' ? 'font-ar' : ''}`}>
                    {concept.name}
                  </h3>
                </div>
                <p className="text-xs text-warm-umber font-light leading-relaxed">
                  {concept.desc}
                </p>
              </div>

              {/* Tag Pills */}
              <div className="flex flex-wrap gap-2 mt-6">
                {concept.tags.map((tag, tIdx) => (
                  <span key={tIdx} className="text-[9px] uppercase tracking-widest text-stone-mist border border-deep-earth/5 px-2.5 py-1">
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
