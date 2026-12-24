"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown } from "lucide-react";
import { type FaqItem } from "@/lib/data";
import { cn } from "@/lib/utils";

interface AccordionProps {
  items: FaqItem[];
  defaultOpenIndex?: number;
}

export function Accordion({ items, defaultOpenIndex = 0 }: AccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(defaultOpenIndex);

  return (
    <div className="flex flex-col gap-gutter-sm">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={item.question}
            className="rounded-md bg-pure-white border border-light-outline-variant overflow-hidden"
          >
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="w-full flex items-center justify-between gap-4 px-gutter-md py-gutter-md text-left hover:bg-light-surface-container-low transition-colors"
            >
              <span className="font-headline text-title-md text-light-on-surface">
                {item.question}
              </span>
              <ChevronDown
                className={cn(
                  "w-5 h-5 shrink-0 text-light-on-surface-variant transition-transform duration-200",
                  isOpen && "rotate-180 text-electric-blue"
                )}
                aria-hidden="true"
              />
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.22, ease: [0.2, 0, 0, 1] }}
                  className="overflow-hidden"
                >
                  <div className="px-gutter-md pb-gutter-md pt-0 border-t border-light-outline-variant/60">
                    <p className="pt-gutter-sm font-body text-body-md text-light-on-surface-variant leading-relaxed">
                      {item.answer}
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
