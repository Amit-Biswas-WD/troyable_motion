"use client";
import React, { useRef } from "react";
import { motion, AnimatePresence, MotionConfig, useScroll, useTransform } from "framer-motion";

// Helper variants
const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

const pop = {
  hidden: { scale: 0.95, opacity: 0 },
  visible: { scale: 1, opacity: 1, transition: { duration: 0.4 } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.35 } },
};

export default function Motion() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start end", "end start"] });
  const yParallax = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const opacityParallax = useTransform(scrollYProgress, [0, 1], [1, 0.3]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen w-full bg-gray-950 text-white">
        {/* HERO */}
        <section ref={heroRef} className="relative flex flex-col items-center justify-center gap-6 px-6 pt-24 pb-16 sm:pt-28">
          <motion.h1
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="text-3xl sm:text-5xl font-bold text-center max-w-3xl"
          >
            Framer Motion <span className="text-indigo-400">motion.div</span> Animations
          </motion.h1>
          <motion.p
            initial="hidden"
            animate="visible"
            variants={pop}
            className="text-base sm:text-lg text-gray-300 text-center max-w-2xl"
          >
            Ready‑to‑copy examples: hover, tap, drag, in‑view reveal, staggered lists, page transitions, and parallax.
          </motion.p>

          {/* Parallax accent */}
          <motion.div
            style={{ y: yParallax, opacity: opacityParallax }}
            className="absolute -z-0 top-4 sm:top-10 left-1/2 -translate-x-1/2 h-32 sm:h-40 w-9/12 rounded-2xl bg-gradient-to-r from-indigo-600/30 via-fuchsia-600/30 to-cyan-600/30 blur-2xl"
          />
        </section>

        {/* GRID of cards */}
        <section className="grid md:grid-cols-2 xl:grid-cols-3 gap-6 px-6 pb-20 max-w-7xl mx-auto">
          {/* 1. Hover lift */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.4 }}
            variants={fadeUp}
            className="group rounded-2xl bg-gray-900/60 border border-white/10 p-6 shadow-lg">
            <div className="text-sm text-indigo-300 mb-2">Hover</div>
            <motion.div
              whileHover={{ y: -8, boxShadow: "0px 12px 30px rgba(0,0,0,0.35)" }}
              transition={{ type: "spring", stiffness: 320, damping: 22 }}
              className="rounded-xl bg-gray-800/80 p-5"
            >
              <h3 className="text-xl font-semibold">Lift on hover</h3>
              <p className="text-gray-400 text-sm mt-1">Smooth spring lift with shadow.</p>
            </motion.div>
          </motion.div>

          {/* 2. Tap ripple button */}
          <motion.button
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            variants={fadeUp}
            whileTap={{ scale: 0.96 }}
            className="rounded-2xl bg-indigo-600 px-6 py-4 font-medium shadow-lg shadow-indigo-900/40 focus:outline-none"
          >
            Tap / Click feedback
          </motion.button>

          {/* 3. Draggable card */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            variants={fadeUp}
            drag
            dragConstraints={{ left: -50, right: 50, top: -30, bottom: 30 }}
            dragElastic={0.2}
            className="cursor-grab active:cursor-grabbing rounded-2xl bg-gray-900/60 border border-white/10 p-6"
          >
            <div className="text-sm text-cyan-300 mb-2">Drag</div>
            <h3 className="text-xl font-semibold">Draggable card</h3>
            <p className="text-gray-400 text-sm mt-1">Limited bounds and elastic pull.</p>
          </motion.div>

          {/* 4. In‑view reveal */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.35 }}
            variants={stagger}
            className="rounded-2xl bg-gray-900/60 border border-white/10 p-6"
          >
            <div className="text-sm text-emerald-300 mb-2">In‑view reveal</div>
            <motion.h3 variants={item} className="text-xl font-semibold">Reveals as it scrolls</motion.h3>
            <motion.p variants={item} className="text-gray-400 text-sm mt-1">Uses variants, viewport and stagger.</motion.p>
            <motion.ul variants={stagger} className="mt-4 space-y-2">
              {["Fast", "Accessible", "Declarative"].map((t) => (
                <motion.li
                  key={t}
                  variants={item}
                  className="rounded-lg border border-white/10 bg-gray-800/50 px-3 py-2"
                >
                  {t}
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>

          {/* 5. Staggered list (on mount) */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={stagger}
            className="rounded-2xl bg-gray-900/60 border border-white/10 p-6"
          >
            <div className="text-sm text-fuchsia-300 mb-2">Stagger</div>
            <div className="grid grid-cols-3 gap-3">
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <motion.div
                  key={n}
                  variants={item}
                  className="aspect-video rounded-xl bg-gray-800/70 grid place-items-center text-gray-300"
                >
                  #{n}
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* 6. Page transition demo with AnimatePresence */}
          <PageLikeCard />

          {/* 7. Parallax banner (scroll‑linked) */}
          <ParallaxBanner />
        </section>

        <footer className="px-6 pb-16 text-center text-xs text-gray-500">
          Tip: Reduce Motion is respected from OS preferences via MotionConfig.
        </footer>
      </div>
    </MotionConfig>
  );
}

function PageLikeCard() {
  const [open, setOpen] = React.useState(false);
  return (
    <div className="rounded-2xl bg-gray-900/60 border border-white/10 p-6">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-sm text-amber-300 mb-1">AnimatePresence</div>
          <h3 className="text-xl font-semibold">Page‑like transition</h3>
        </div>
        <button
          onClick={() => setOpen((v) => !v)}
          className="rounded-xl bg-white/10 px-3 py-2 text-sm hover:bg-white/15"
        >
          {open ? "Close" : "Open"}
        </button>
      </div>

      <div className="relative mt-4 h-40 overflow-hidden rounded-xl">
        <AnimatePresence mode="wait">
          {open ? (
            <motion.div
              key="open"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="absolute inset-0 grid place-items-center bg-indigo-600/20"
            >
              <span className="text-sm text-indigo-200">Panel A (open)</span>
            </motion.div>
          ) : (
            <motion.div
              key="closed"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="absolute inset-0 grid place-items-center bg-emerald-600/20"
            >
              <span className="text-sm text-emerald-200">Panel B (closed)</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function ParallaxBanner() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, -50]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.05]);

  return (
    <div ref={ref} className="rounded-2xl bg-gray-900/60 border border-white/10 overflow-hidden">
      <motion.div style={{ y, scale }} className="h-40 sm:h-52 w-full bg-gradient-to-br from-cyan-500/20 via-indigo-500/20 to-fuchsia-500/20" />
      <div className="p-6">
        <div className="text-sm text-cyan-300 mb-1">Parallax</div>
        <h3 className="text-xl font-semibold">Scroll‑linked parallax</h3>
        <p className="text-gray-400 text-sm mt-1">Motion values drive y & scale based on scrollYProgress.</p>
      </div>
    </div>
  );
}
