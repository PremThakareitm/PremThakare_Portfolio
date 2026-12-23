import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { site } from "@/data/site";

// His three languages.
const greetings = [
  { lang: "en", text: "Hello" },
  { lang: "hi", text: "नमस्ते" },
  { lang: "mr", text: "नमस्कार" },
];
const SESSION_KEY = "prem.intro-seen";

/** Very short premium intro. Skipped on repeat visits and with reduced motion. */
export function IntroSequence() {
  const reduce = useReducedMotion();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (reduce) return;
    let seen = false;
    try {
      seen = sessionStorage.getItem(SESSION_KEY) === "1";
    } catch {
      /* ignore */
    }
    if (seen) return;
    setVisible(true);
    try {
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      /* ignore */
    }
    const t = setTimeout(() => setVisible(false), 1250);
    return () => clearTimeout(t);
  }, [reduce]);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          aria-hidden
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-200 flex flex-col justify-between bg-background p-6 sm:p-10"
        >
          <span className="text-sm font-medium">{site.brandCaps}</span>
          <div className="flex flex-wrap items-baseline gap-x-6 gap-y-2">
            {greetings.map((g, i) => (
              <motion.span
                key={g.lang}
                lang={g.lang}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 + i * 0.25, duration: 0.4 }}
                className="display text-5xl leading-tight sm:text-7xl"
              >
                {g.text}
              </motion.span>
            ))}
          </div>
          <span className="text-sm text-muted-foreground">I'm Prem.</span>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
