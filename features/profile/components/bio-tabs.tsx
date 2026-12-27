"use client";

import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { BioVariantRow } from "../models/bio";

interface BioTabsProps {
  /** Already resolved to the active language by the server. */
  variants: readonly BioVariantRow[];
  todo: string;
}

/** DESIGN.md § Motion, spring for heights. */
const HEIGHT = { type: "spring", visualDuration: 0.25, bounce: 0 } as const;

export function BioTabs({ variants, todo }: BioTabsProps) {
  const [value, setValue] = useState<BioVariantRow["id"]>(variants[0].id);
  const panels = useRef<HTMLDivElement>(null);
  // Only a tab change springs; a first measure or a window resize just lands.
  const switching = useRef(false);
  const [box, setBox] = useState<{ height: number | "auto"; spring: boolean }>({
    height: "auto",
    spring: false,
  });

  useEffect(() => {
    const element = panels.current;
    if (!element) return;

    const observer = new ResizeObserver(() => {
      setBox({ height: element.offsetHeight, spring: switching.current });
      switching.current = false;
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  function select(next: BioVariantRow["id"]): void {
    switching.current = true;
    setValue(next);
  }

  return (
    <Tabs value={value} onValueChange={select}>
      <TabsList className="gap-3">
        {variants.map((variant) => (
          <TabsTrigger key={variant.id} value={variant.id}>
            {variant.label}
          </TabsTrigger>
        ))}
      </TabsList>

      <motion.div
        initial={false}
        animate={{ height: box.height }}
        transition={box.spring ? HEIGHT : { duration: 0 }}
        className="overflow-hidden"
      >
        <div ref={panels}>
          {variants.map((variant) => (
            <TabsContent key={variant.id} value={variant.id}>
              {variant.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 32)}>{paragraph}</p>
              ))}
              <p className="text-muted-foreground">{todo}</p>
            </TabsContent>
          ))}
        </div>
      </motion.div>
    </Tabs>
  );
}
