'use client';

import React from 'react';
import { useLang } from '../providers/LanguageProvider';

export default function Footer() {
  const { t } = useLang();

  return (
    <footer className="bg-deep-earth py-16 px-6 md:px-12 border-t border-warm-white/5">
      <div className="max-w-7xl mx-auto flex flex-col items-center gap-8 text-center">
        {/* Wordmark */}
        <span className="font-sans text-sm font-light tracking-[0.35em] text-champagne-cream uppercase">
          VALLEY ROSE
        </span>

        {/* Info */}
        <p className="text-xs tracking-[0.08em] text-[#E8DECE]/40 font-light max-w-lg leading-relaxed">
          {t('footer.doc')}
        </p>

        {/* Credit */}
        <p className="text-[10px] tracking-[0.05em] text-[#E8DECE]/20 font-light">
          {t('footer.credit')}
        </p>
      </div>
    </footer>
  );
}
