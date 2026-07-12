'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useLang } from '../providers/LanguageProvider';
import SectionLabel from '../ui/SectionLabel';

export default function LaunchPlan() {
  const { lang, t } = useLang();

  const phases = [
    {
      num: 'Phase I',
      days: 'Days 1–30',
      title: lang === 'en' ? 'Visual Build' : 'التأسيس والبناء البصري',
      tasks: lang === 'en' 
        ? [
            'Finalize logo concept designs and brief external calligrapher.',
            'Order rigid boxes, cotton ribbons, and handmade wax seal tools.',
            'Execute 3-day brand photography shoot in Saihat coastal groves.',
            'Launch website holding page and set up premium email channels.'
          ]
        : [
            'الاستقرار على الشعار وإرسال خطوط الخط العربي للخطاطين.',
            'طلب صناديق الهدايا الفاخرة، الأشرطة المنسوجة، وأختام الشمع.',
            'بدء جلسات تصوير الهوية البصرية لمدة ٣ أيام في بساتين سيهات الساحلية.',
            'إطلاق الصفحة التعريفية للموقع وتفعيل حسابات البريد الإلكتروني.'
          ]
    },
    {
      num: 'Phase II',
      days: 'Days 31–60',
      title: lang === 'en' ? 'Private Seeding' : 'التدشين الخاص والاستهداف',
      tasks: lang === 'en'
        ? [
            'Silent Instagram soft launch containing 18 curated editorial posts.',
            'Send bespoke floral packaging welcome boxes to top 10 wedding planners.',
            'Coordinate partner invitations for Khobar/Dammam luxury boutique hotel events.',
            'Initiate VIP influencer preview deliveries across Eastern Province.'
          ]
        : [
            'تدشين حساب الإنستقرام بصمت بـ ١٨ منشوراً منسقاً بعناية.',
            'إرسال علب ترحيبية خاصة لعشرة من كبار منظمي حفلات الزفاف بالشرقية.',
            'تنسيق شراكات خاصة مع الفنادق الفاخرة في الخبر والدمام.',
            'بدء تقديم عينات وإهداءات للشخصيات الهامة والمؤثرين بالمنطقة.'
          ]
    },
    {
      num: 'Phase III',
      days: 'Days 61–90',
      title: lang === 'en' ? 'Public Launch' : 'التدشين العام والإشهار',
      tasks: lang === 'en'
        ? [
            'Publish 60-second cinematic brand film on Instagram and YouTube.',
            'Deploy targeted Meta ads aimed at brides and corporate coordinators in KSA.',
            'Implement local SEO campaigns focusing on luxury floristry keywords.',
            'Introduce the invite-only loyalty circle (Valley Rose Circle).'
          ]
        : [
            'إطلاق الفيلم السينمائي الخاص بالهوية البصرية على المنصات الرقمية.',
            'تفعيل الحملات الإعلانية الممولة للمقبلين على الزواج ومنسقي الفعاليات.',
            'تحسين الظهور المحلي بمحركات البحث لـ "الزهور الفاخرة بالمنطقة الشرقية".',
            'إطلاق دائرة الولاء الخاصة للنخبة والعملاء الدائمين.'
          ]
    },
  ];

  return (
    <section id="launch" className="py-24 md:py-36 px-6 md:px-12 bg-warm-white">
      <div className="max-w-7xl mx-auto">
        <SectionLabel num="09" label={t('nav.launch')} />

        <div className="max-w-3xl mb-16 md:mb-24">
          <h2 className={`text-4xl md:text-5xl font-light text-deep-earth tracking-tight leading-tight ${
            lang === 'ar' ? 'font-ar text-right' : 'font-sans text-left'
          }`}>
            {lang === 'en'
              ? 'A 90-day roadmap engineered to build anticipation and secure brand authority.'
              : 'خارطة طريق لمدة ٩٠ يوماً مصممة لبناء الشغف وتأكيد حضور ومكانة العلامة.'
            }
          </h2>
        </div>

        {/* Timeline Stack */}
        <div className="flex flex-col gap-6">
          {phases.map((phase, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="p-8 md:p-10 bg-soft-ivory border border-deep-earth/5 hover:border-powder-pink transition-all duration-500"
            >
              <div className="flex flex-col md:flex-row md:items-baseline justify-between border-b border-deep-earth/10 pb-6 mb-6 gap-2">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs text-rose-dust font-medium">{phase.num}</span>
                  <h3 className={`text-xl font-medium text-deep-earth ${lang === 'ar' ? 'font-ar' : ''}`}>
                    {phase.title}
                  </h3>
                </div>
                <span className="text-xs text-stone-mist uppercase tracking-widest">{phase.days}</span>
              </div>

              <div className={`grid grid-cols-1 md:grid-cols-2 gap-4 ${
                lang === 'ar' ? 'text-right' : 'text-left'
              }`}>
                {phase.tasks.map((task, tidx) => (
                  <div key={tidx} className="flex gap-3 items-start">
                    <span className="w-1.5 h-1.5 rounded-full bg-rose-dust mt-2 flex-shrink-0" />
                    <p className="text-sm text-warm-umber font-light leading-relaxed">{task}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
