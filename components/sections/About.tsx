"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { Music, Heart, Award } from "lucide-react";

const features = [
  {
    icon: Music,
    title: "Passion for Dance",
    description:
      "Years of dedication to mastering bachata and sharing its beautiful rhythm with others.",
  },
  {
    icon: Heart,
    title: "Personalized Teaching",
    description:
      "Tailored instruction that adapts to your learning style and helps you progress at your own pace.",
  },
  {
    icon: Award,
    title: "Professional Experience",
    description:
      "Extensive training and performance experience in bachata dance styles and techniques.",
  },
];

const spring = { type: "spring" as const, stiffness: 400, damping: 35 };
const easeSmooth = [0.22, 1, 0.36, 1];

export const About: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="about"
      ref={ref}
      className="relative py-24 sm:py-28 md:py-36 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      {/* 2026 background: subtle grid */}
      <div
        className="absolute inset-0 opacity-[0.02] pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,.6) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,.6) 1px, transparent 1px)
          `,
          backgroundSize: "min(72px, 10vw) min(72px, 10vw)",
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section header - 2026 editorial */}
        <motion.header
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: easeSmooth }}
          className="text-center mb-14 sm:mb-16 md:mb-24"
        >
          <span className="text-xs sm:text-sm font-medium tracking-[0.2em] uppercase text-jade-400 mb-4 sm:mb-5 block">
            The Story
          </span>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight">
            About{" "}
            <span className="bg-gradient-to-r from-jade-400 to-persimmon-400 bg-clip-text text-transparent">
              Me
            </span>
          </h2>
          <p className="mt-6 sm:mt-8 text-plum-noir-200 text-base sm:text-lg md:text-xl max-w-2xl mx-auto leading-relaxed font-light">
            Welcome to my world of bachata. I&apos;m a passionate dancer and
            dedicated teacher committed to sharing the joy and artistry of this
            beautiful dance form.
          </p>
        </motion.header>

        {/* Main content: copy + image - 2026 layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 xl:gap-20 items-center mb-16 sm:mb-20 md:mb-24">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.1, ease: easeSmooth }}
            className="space-y-6 order-2 lg:order-1"
          >
            <h3 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-plum-noir-50 tracking-tight">
              My Journey with Bachata
            </h3>
            <p className="text-plum-noir-200 leading-relaxed text-base sm:text-lg">
              My love for bachata began years ago, and it has since become an
              integral part of my life. Through countless hours of practice,
              performances, and teaching, I&apos;ve developed a deep understanding
              of this dance&apos;s nuances and cultural significance.
            </p>
            <p className="text-plum-noir-200 leading-relaxed text-base sm:text-lg">
              As a teacher, I believe in creating a supportive and encouraging
              environment where students can explore their potential, build
              confidence, and develop their own unique style. Whether you&apos;re
              a complete beginner or looking to refine your technique, I&apos;m
              here to guide you every step of the way.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.2, ease: easeSmooth }}
            className="relative order-1 lg:order-2"
          >
            <div className="relative aspect-[4/5] sm:aspect-[3/4] max-w-lg mx-auto lg:max-w-none">
              {/* 2026 frame: thin border + soft shadow, no heavy glass */}
              <div className="absolute inset-0 rounded-2xl border border-white/10 bg-plum-noir-900/50 shadow-[0_24px_48px_-12px_rgba(0,0,0,0.5)]" />
              <div className="relative w-full h-full rounded-2xl overflow-hidden">
                <Image
                  src="/DSC00042.jpeg"
                  alt="Smarty - Bachata dancer and teacher"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center"
                  priority
                />
              </div>
              {/* Accent corner - 2026 detail */}
              <div
                className="absolute -bottom-3 -right-3 w-24 h-24 border-r-2 border-b-2 border-jade-500/40 rounded-br-2xl"
                aria-hidden
              />
            </div>
          </motion.div>
        </div>

        {/* Features - 2026 minimal cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.article
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.5,
                  delay: 0.25 + index * 0.08,
                  ease: easeSmooth,
                }}
                className="group relative rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:p-8 transition-colors duration-300 hover:border-white/20 hover:bg-white/[0.04]"
                whileHover={{ y: -4 }}
              >
                <div className="flex items-center gap-4 mb-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-jade-500/30 bg-jade-500/10 text-jade-400 transition-colors duration-300 group-hover:border-jade-400/40 group-hover:bg-jade-500/15">
                    <Icon className="w-5 h-5" strokeWidth={1.5} />
                  </span>
                  <h4 className="font-display text-lg sm:text-xl font-semibold text-plum-noir-50 tracking-tight">
                    {feature.title}
                  </h4>
                </div>
                <p className="text-plum-noir-200 text-sm sm:text-base leading-relaxed">
                  {feature.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
