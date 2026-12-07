'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { FaqItem } from '@/types/site';

interface FaqAccordionProps {
  faqs: FaqItem[];
}

export function FaqAccordion({ faqs }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-border-warm rounded-2xl border border-border-warm bg-white">
      {faqs.map((faq, index) => {
        const isOpen = openIndex === index;
        const panelId = `faq-panel-${index}`;
        const buttonId = `faq-button-${index}`;

        return (
          <div key={faq.question} className="px-5 py-4 sm:px-7 sm:py-5">
            <button
              id={buttonId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenIndex(isOpen ? null : index)}
              className="flex w-full items-start justify-between gap-4 text-left"
            >
              <span className="font-display text-xl font-semibold text-teal-deep sm:text-2xl">
                {faq.question}
              </span>
              <ChevronDown
                className={`mt-1.5 h-5 w-5 shrink-0 text-copper transition-transform duration-200 ${
                  isOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className="pt-3 text-sm leading-relaxed text-slate-sage sm:text-base"
            >
              {faq.answer}
            </div>
          </div>
        );
      })}
    </div>
  );
}

