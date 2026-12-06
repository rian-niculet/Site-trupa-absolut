'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { useLanguage } from '@/components/i18n/LanguageProvider';

export function BackToTopButton() {
  const { t } = useLanguage();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function onScroll() {
      setVisible(window.scrollY > 360);
    }

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={scrollToTop}
          aria-label={t.showDetail.backToTop}
          title={t.showDetail.backToTop}
          initial={{ opacity: 0, y: 12, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.92 }}
          transition={{ duration: 0.2 }}
          className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-1.5 rounded-full border border-gold-500/50 bg-obsidian-950/90 px-3.5 py-2.5 text-xs font-semibold uppercase tracking-wider text-gold-200 shadow-[0_8px_28px_rgba(0,0,0,0.45)] backdrop-blur-md transition hover:border-gold-400 hover:bg-crimson-950/85 hover:text-gold-100 focus:outline-none focus:ring-2 focus:ring-gold-400"
        >
          <ArrowUp className="h-3.5 w-3.5 text-gold-400" />
          <span className="hidden sm:inline">{t.showDetail.backToTop}</span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
