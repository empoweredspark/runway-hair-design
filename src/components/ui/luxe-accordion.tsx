"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface LuxeAccordionItemProps {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}

export function LuxeAccordionItem({ title, children, defaultOpen = false }: LuxeAccordionItemProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="luxe-accordion">
      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        className="luxe-accordion-trigger group"
      >
        <span>{title}</span>
        <ChevronDown
          className={cn(
            "size-5 text-gold-dark transition-transform duration-300 group-hover:text-gold",
            isOpen && "rotate-180"
          )}
        />
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
            className="overflow-hidden"
          >
            <div className="luxe-accordion-content">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

interface LuxeAccordionProps {
  children: React.ReactNode;
  className?: string;
}

export function LuxeAccordion({ children, className }: LuxeAccordionProps) {
  return <div className={cn("space-y-3", className)}>{children}</div>;
}
