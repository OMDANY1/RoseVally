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
      name: lang === 'en' ? 'The Blooming Tide' : 'المد المزهر',
      tags: ['Fluid', 'Asymmetric', 'Organic'],
      details: [
        { label: lang === 'en' ? 'Strategic Idea' : 'الفكرة الاستراتيجية', text: lang === 'en' ? 'A conceptual intersection between organic rose petal forms and tidal water ripples.' : 'تلاقٍ مفاهيمي بين خطوط بتلات الورد العضوية وتموجات مياه المد الساحلي.' },
        { label: lang === 'en' ? 'Symbolic Logic' : 'المنطق الرمزي', text: lang === 'en' ? 'A form that lives between botanical expansion and fluid movement. Neither strictly petal nor strictly wave.' : 'شكل وسيط يجمع بين الامتداد النباتي والانسيابية السائلة، دون تفضيل أحدهما.' },
        { label: lang === 'en' ? 'Visual Construction' : 'البناء البصري', text: lang === 'en' ? 'Three cascading offset curves expanding outward like a soft tide.' : 'ثلاثة أقواس متداخلة ومتحاذية تتسع تدريجياً إلى الخارج كأمواج هادئة.' },
        { label: lang === 'en' ? 'Hidden Meaning' : 'المعنى الكامن', text: lang === 'en' ? 'The perpetual transition of stable land merging into the rhythmic sea.' : 'التحول الدائم للأرض المستقرة وهي تلتحم بإيقاع البحر المتكرر.' },
        { label: lang === 'en' ? 'Brand Relevance' : 'الارتباط بالهوية', text: lang === 'en' ? 'Direct expression of "Where the Garden meets the Gulf".' : 'تعبير مباشر عن فلسفة "حيث تلتقي الحديقة بالخليج العربي".' }
      ]
    },
    {
      num: '02',
      name: lang === 'en' ? 'Pearl in Bloom' : 'لؤلؤة التكوين',
      tags: ['Concentric', 'Heritage', 'Luminous'],
      details: [
        { label: lang === 'en' ? 'Strategic Idea' : 'الفكرة الاستراتيجية', text: lang === 'en' ? 'Concentric, expanding organic curves starting from a single quiet core.' : 'منظومة من المنحنيات العضوية الدائرية المتداخلة التي تنطلق من مركز ساكن.' },
        { label: lang === 'en' ? 'Symbolic Logic' : 'المنطق الرمزي', text: lang === 'en' ? 'Represents both the layering of a natural pearl and the slow opening of a rose.' : 'يرمز لنمو طبقات اللؤلؤة الطبيعية وتفتح بتلات الوردة التدريجي.' },
        { label: lang === 'en' ? 'Visual Construction' : 'البناء البصري', text: lang === 'en' ? 'Concentric organic rings with intentional micro-gaps in alignment.' : 'حلقات عضوية متداخلة ذات فراغات محاذية طفيفة ومدروسة.' },
        { label: lang === 'en' ? 'Hidden Meaning' : 'المعنى الكامن', text: lang === 'en' ? 'Patient, natural growth over time; value hidden in depth.' : 'النمو الطبيعي الصبور عبر الزمن، وقيمة الجمال الكامن في الأعماق.' },
        { label: lang === 'en' ? 'Brand Relevance' : 'الارتباط بالهوية', text: lang === 'en' ? "Connects Saihat's pearl diving memory with luxury floristry." : 'يربط التراث الغوصي القديم لسيهات بلغة الفخامة وصياغة الزهور الفاخرة.' }
      ]
    },
    {
      num: '03',
      name: lang === 'en' ? 'The Quiet Current' : 'التيار الهادئ',
      tags: ['Movement', 'Minimal', 'Tension'],
      details: [
        { label: lang === 'en' ? 'Strategic Idea' : 'الفكرة الاستراتيجية', text: lang === 'en' ? 'Visual tension between two flowing lines without literal wave elements.' : 'توتر بصري متزن بين خطين انسيابيين دون الاستعانة برموز الأمواج المباشرة.' },
        { label: lang === 'en' ? 'Symbolic Logic' : 'المنطق الرمزي', text: lang === 'en' ? 'Represents grace, coastal breeze, and quiet natural current.' : 'يعبر عن النعومة، ونسيم البحر المنساب، وحركة التيارات الهادئة.' },
        { label: lang === 'en' ? 'Visual Construction' : 'البناء البصري', text: lang === 'en' ? 'Two mirrored, smooth S-curves that overlap slightly.' : 'منحنيان انسيابيان متعاكسان على شكل حرف S يتداخلان بشكل طفيف.' },
        { label: lang === 'en' ? 'Hidden Meaning' : 'المعنى الكامن', text: lang === 'en' ? 'The invisible forces of the Gulf breeze and seasonal tides.' : 'القوى غير المرئية لنسيم الخليج وحركات المد والجزر الموسمية.' },
        { label: lang === 'en' ? 'Brand Relevance' : 'الارتباط بالهوية', text: lang === 'en' ? 'Sets a calm, premium motion standard across brand digital touchpoints.' : 'يحدد معيار الحركة والوقار في جميع نقاط اتصال العلامة التجارية.' }
      ]
    },
    {
      num: '04',
      name: lang === 'en' ? 'Between Land & Water' : 'بين البر والماء',
      tags: ['Negative Space', 'Structural', 'Refined'],
      details: [
        { label: lang === 'en' ? 'Strategic Idea' : 'الفكرة الاستراتيجية', text: lang === 'en' ? 'Negative space representing the coastline where palm groves meet shores.' : 'مساحات سلبية هندسية تمثل خط الساحل حيث تلتقي بساتين النخيل بالشاطئ.' },
        { label: lang === 'en' ? 'Symbolic Logic' : 'المنطق الرمزي', text: lang === 'en' ? 'The identity exists in the clean space where two abstract planes touch.' : 'وجود الهوية في الفراغ النقي المتبقي بين مستويين متلامسين.' },
        { label: lang === 'en' ? 'Visual Construction' : 'البناء البصري', text: lang === 'en' ? 'An organic contour line separating light and dark earth surfaces.' : 'خط كونتور عضوي يفصل بين المساحات اللونية الفاتحة والداكنة.' },
        { label: lang === 'en' ? 'Hidden Meaning' : 'المعنى الكامن', text: lang === 'en' ? 'Fluid transition and boundary-free hospitality.' : 'التحول الانسيابي والضيافة والترحاب اللامتناهي.' },
        { label: lang === 'en' ? 'Brand Relevance' : 'الارتباط بالهوية', text: lang === 'en' ? "Grounds the boutique's location in coastal geography." : 'يؤصل تموضع الدار الفني جغرافياً في النسيج الطبيعي لسيهات.' }
      ]
    }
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
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {concepts.map((concept, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="p-8 md:p-10 bg-warm-white border border-deep-earth/5 hover:border-powder-pink transition-all duration-500 flex flex-col justify-between"
            >
              {/* Text Info */}
              <div className={`flex flex-col gap-6 ${lang === 'ar' ? 'text-right' : 'text-left'}`}>
                <div className="flex items-center gap-3 border-b border-deep-earth/5 pb-4">
                  <span className="font-mono text-sm text-rose-dust font-medium">{concept.num}</span>
                  <h3 className={`text-xl font-medium text-deep-earth ${lang === 'ar' ? 'font-ar' : ''}`}>
                    {concept.name}
                  </h3>
                </div>

                {/* Brand Manual Fields */}
                <div className="flex flex-col gap-4 mt-2">
                  {concept.details.map((detail, dIdx) => (
                    <div key={dIdx} className="flex flex-col gap-1 border-l-2 border-powder-pink/30 pl-3 rtl:border-l-0 rtl:border-r-2 rtl:pl-0 rtl:pr-3">
                      <span className="text-[10px] uppercase tracking-wider text-stone-mist font-medium">
                        {detail.label}
                      </span>
                      <p className="text-xs text-warm-umber font-light leading-relaxed">
                        {detail.text}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tag Pills */}
              <div className="flex flex-wrap gap-2 mt-8 pt-4 border-t border-deep-earth/5">
                {concept.tags.map((tag, tIdx) => (
                  <span key={tIdx} className="text-[9px] uppercase tracking-widest text-stone-mist border border-deep-earth/5 px-2.5 py-1 bg-soft-ivory/30">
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
