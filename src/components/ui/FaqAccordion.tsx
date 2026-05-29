import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { useState } from 'react';
import type { FaqItem } from '../../types';
import Reveal from './Reveal';

type FaqAccordionProps = {
  items: FaqItem[];
};

export default function FaqAccordion({ items }: FaqAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <div className="space-y-4">
      {items.map((item, index) => {
        const isOpen = item.id === openId;

        return (
          <Reveal key={item.id} delay={index * 0.04}>
            <article className="surface-card overflow-hidden">
              <button
                type="button"
                className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                aria-expanded={isOpen}
                onClick={() => setOpenId(isOpen ? null : item.id)}
              >
                <div>
                  {item.category && (
                    <p className="mb-2 text-xs font-semibold uppercase tracking-[0.22em] text-sand-500">
                      {item.category}
                    </p>
                  )}
                  <h3 className="text-lg font-bold tracking-tight text-ink-950">
                    {item.question}
                  </h3>
                </div>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sand-100 text-sand-500">
                  <Plus
                    size={18}
                    className={`transition-transform duration-300 ${isOpen ? 'rotate-45' : ''}`}
                  />
                </span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <div className="border-t border-black/6 px-6 py-5 text-sm leading-7 text-ink-600">
                      {item.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </article>
          </Reveal>
        );
      })}
    </div>
  );
}
