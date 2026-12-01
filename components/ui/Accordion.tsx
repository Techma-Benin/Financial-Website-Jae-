"use client";

import * as RadixAccordion from "@radix-ui/react-accordion";
import { Plus } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState, type ReactNode } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";
import { easeOut } from "@/lib/easing";

export type AccordionItem = {
  id: string;
  title: string;
  text?: string;
  content?: ReactNode;
};

type AccordionProps = {
  items: readonly AccordionItem[];
  headingAs?: "h2" | "h3";
  value?: string;
  onValueChange?: (value: string) => void;
  previewOnHover?: boolean;
};

export function Accordion({
  items,
  headingAs: Heading = "h3",
  value,
  onValueChange,
  previewOnHover = false,
}: AccordionProps) {
  const [localValue, setLocalValue] = useState("");
  const [hoveredValue, setHoveredValue] = useState("");
  const selectedValue = value ?? localValue;
  const open = hoveredValue || selectedValue;
  const reduce = useReducedMotion();
  return (
    <RadixAccordion.Root
      type="single"
      collapsible
      value={open}
      onValueChange={(next) => {
        // Activating a preview keeps it open after the pointer leaves.
        const selection =
          !next && hoveredValue !== selectedValue ? hoveredValue : next;
        setHoveredValue("");
        (onValueChange ?? setLocalValue)(selection);
      }}
      onPointerLeave={previewOnHover ? () => setHoveredValue("") : undefined}
      className="border-b border-line"
    >
      {items.map(({ id, title, text, content }) => (
        <RadixAccordion.Item
          id={id}
          key={id}
          value={id}
          className="border-t border-line"
        >
          <RadixAccordion.Header asChild>
            <Heading>
              <RadixAccordion.Trigger
                className="accordion-trigger group flex min-h-16 w-full items-center justify-between gap-5 py-4 text-left text-lg font-semibold"
                // Panel animation can move a different trigger under a still pointer.
                onPointerMove={
                  previewOnHover
                    ? (event) => {
                        if (
                          event.pointerType === "mouse" &&
                          event.buttons === 0
                        ) {
                          setHoveredValue(id);
                        }
                      }
                    : undefined
                }
              >
                {title}
                <span className="grid size-8 shrink-0 place-items-center rounded-full transition-colors group-hover:bg-gold group-focus-visible:bg-gold group-data-[state=open]:bg-gold">
                  <Plus className="accordion-icon" size={22} aria-hidden />
                </span>
              </RadixAccordion.Trigger>
            </Heading>
          </RadixAccordion.Header>
          <AnimatePresence initial={false}>
            {open === id && (
              <RadixAccordion.Content forceMount asChild>
                <motion.div
                  className="overflow-hidden"
                  initial={reduce ? false : { height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={reduce ? undefined : { height: 0, opacity: 0 }}
                  transition={{
                    duration: reduce ? 0 : 0.4,
                    ease: easeOut,
                  }}
                >
                  <div className="max-w-3xl pb-6 pr-8 text-muted">
                    {content ?? text}
                  </div>
                </motion.div>
              </RadixAccordion.Content>
            )}
          </AnimatePresence>
        </RadixAccordion.Item>
      ))}
    </RadixAccordion.Root>
  );
}
