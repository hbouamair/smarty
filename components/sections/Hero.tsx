"use client";

import { motion } from "framer-motion";
import { ArrowDown, Sparkles } from "lucide-react";
import { useRef, useEffect, useState } from "react";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const spring = { type: "spring" as const, stiffness: 400, damping: 30 };

export const Hero: React.FC = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent): void => {
      if (heroRef.current) {
        const rect = heroRef.current.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) * 0.015;
        const y = (e.clientY - rect.top - rect.height / 2) * 0.015;
        setMousePosition({ x, y });
      }
    };
    const hero = heroRef.current;
    if (hero) {
      hero.addEventListener("mousemove", handleMouseMove);
      return () => hero.removeEventListener("mousemove", handleMouseMove);
    }
  }, []);

  const scrollToNext = (): void => {
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 sm:pt-28"
    >
      {/* 2026 background: subtle grid + gradient */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {/* Grid pattern - 2026 editorial feel */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,.8) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,.8) 1px, transparent 1px)
            `,
            backgroundSize: "min(80px, 12vw) min(80px, 12vw)",
          }}
        />
        {/* Decorative year - large, faint */}
        <motion.span
          className="absolute inset-0 flex items-center justify-center select-none font-display font-bold text-plum-noir-950/5"
          style={{
            fontSize: "min(28vw, 420px)",
            lineHeight: 1,
            letterSpacing: "-0.04em",
          }}
          aria-hidden
        >
          26
        </motion.span>
        {/* Single soft gradient blob - follows mouse slightly */}
        <motion.div
          className="absolute top-1/2 left-1/2 w-[min(100vw,800px)] h-[min(80vw,600px)] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[120px]"
          style={{
            background:
              "radial-gradient(circle, hsla(var(--jade-500), 0.18) 0%, hsla(var(--persimmon-500), 0.08) 50%, transparent 70%)",
            transform: `translate(calc(-50% + ${mousePosition.x}px), calc(-50% + ${mousePosition.y}px))`,
          }}
        />
      </div>

      {/* Content */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-20 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto"
      >
        {/* 2026 badge */}
        <motion.div variants={itemVariants} className="flex justify-center mb-6 sm:mb-8">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-medium tracking-wide uppercase text-plum-noir-300 border border-white/10 bg-white/5 backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5 text-jade-400" strokeWidth={2} />
            Booking 2026
          </span>
        </motion.div>

        {/* Headline - bold 2026 typography */}
        <motion.div variants={itemVariants} className="mb-6 sm:mb-8">
          <h1 className="font-display font-bold leading-[0.95] tracking-tight px-1">
            <motion.span
              className="block text-5xl sm:text-7xl md:text-8xl lg:text-9xl text-transparent"
              style={{
                backgroundImage: "linear-gradient(90deg, hsl(var(--jade-300)), hsl(var(--jade-400)), hsl(var(--persimmon-400)), hsl(var(--jade-400)))",
                backgroundSize: "200% auto",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
              }}
              animate={{ backgroundPosition: ["0% center", "200% center"] }}
              transition={{ duration: 8, repeat: Infinity, repeatType: "reverse", ease: "linear" }}
            >
              Dance
            </motion.span>
            <span className="block mt-2 sm:mt-3 text-plum-noir-50 text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-light tracking-tight">
              with Passion
            </span>
          </h1>
        </motion.div>

        {/* Tagline */}
        <motion.p
          variants={itemVariants}
          className="text-plum-noir-300 text-base sm:text-lg max-w-md mx-auto mb-10 sm:mb-12 font-light tracking-wide"
        >
          Bachata dancer & teacher — classes, workshops & performances worldwide
        </motion.p>

        {/* CTAs - 2026 pill style */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center"
        >
          <motion.a
            href="#contact"
            className="group relative w-full sm:w-auto px-8 sm:px-10 py-4 rounded-full font-semibold text-plum-noir-950 bg-white hover:bg-plum-noir-100 text-center shadow-[0_4px_24px_rgba(0,0,0,0.25)] hover:shadow-[0_8px_32px_rgba(0,0,0,0.35)] transition-all duration-300 flex items-center justify-center gap-2"
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            transition={spring}
          >
            Get Started
            <ArrowDown className="w-4 h-4 -rotate-90 group-hover:translate-x-0.5 transition-transform" strokeWidth={2.5} />
          </motion.a>
          <motion.a
            href="#services"
            className="w-full sm:w-auto px-8 sm:px-10 py-4 rounded-full font-medium text-plum-noir-200 border border-white/20 bg-white/5 backdrop-blur-sm hover:bg-white/10 hover:border-white/30 hover:text-plum-noir-100 text-center transition-all duration-300"
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            transition={spring}
          >
            Learn More
          </motion.a>
        </motion.div>

        {/* Scroll cue - minimal line */}
        <motion.div variants={itemVariants} className="mt-14 sm:mt-16 flex flex-col items-center gap-3">
          <motion.button
            onClick={scrollToNext}
            className="flex flex-col items-center gap-2 text-plum-noir-500 hover:text-jade-400 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-jade-400 focus-visible:ring-offset-2 focus-visible:ring-offset-plum-noir-950 rounded-full p-2"
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            aria-label="Scroll to next section"
          >
            <span className="text-[10px] uppercase tracking-widest font-medium">Scroll</span>
            <ArrowDown className="w-5 h-5" strokeWidth={2} />
          </motion.button>
        </motion.div>
      </motion.div>
    </section>
  );
};
