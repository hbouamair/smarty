"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";
import { VideoModal, type PortfolioItem } from "@/components/VideoModal";

const portfolioItems: PortfolioItem[] = [
  {
    id: 1,
    title: "Festival Performance",
    category: "Performance",
    videoUrl: "",
    thumbnail: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=800&q=80",
  },
  {
    id: 2,
    title: "Social Dancing Night",
    category: "Social Dancing",
    videoUrl: "",
    thumbnail: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=800&q=80",
  },
  {
    id: 3,
    title: "Bachata Demo",
    category: "Demos",
    videoUrl: "",
    thumbnail: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=800&q=80",
  },
  {
    id: 4,
    title: "Social Dancing Session",
    category: "Social Dancing",
    videoUrl: "",
    thumbnail: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=800&q=80",
  },
  {
    id: 5,
    title: "Stage Performance",
    category: "Performance",
    videoUrl: "",
    thumbnail: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=800&q=80",
  },
  {
    id: 6,
    title: "Bachata Demo Video",
    category: "Demos",
    videoUrl: "",
    thumbnail: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=800&q=80",
  },
];

const categories = ["All", "Social Dancing", "Performance", "Demos"];

const easeSmooth = [0.22, 1, 0.36, 1];

export const Portfolio: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const filteredItems =
    selectedCategory === "All"
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === selectedCategory);

  const handleCloseModal = (): void => setSelectedItem(null);

  return (
    <section
      id="portfolio"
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
          className="text-center mb-12 sm:mb-16 md:mb-20"
        >
          <span className="text-xs sm:text-sm font-medium tracking-[0.2em] uppercase text-jade-400 mb-4 sm:mb-5 block">
            Reels & Performances
          </span>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight">
            My{" "}
            <span className="bg-gradient-to-r from-jade-400 to-persimmon-400 bg-clip-text text-transparent">
              Portfolio
            </span>
          </h2>
          <p className="mt-6 sm:mt-8 text-plum-noir-200 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed font-light">
            Explore my social dancing moments, performances, and demo videos.
          </p>
        </motion.header>

        {/* Category filter - 2026 pills */}
        <motion.nav
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1, ease: easeSmooth }}
          className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-10 sm:mb-14"
          aria-label="Filter portfolio by category"
        >
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`
                px-4 py-2.5 sm:px-5 sm:py-3 rounded-full text-sm font-medium transition-all duration-300 min-h-[44px]
                ${selectedCategory === category
                  ? "bg-white/10 border border-white/20 text-plum-noir-50"
                  : "border border-white/10 text-plum-noir-300 hover:border-white/20 hover:text-plum-noir-200"
                }
              `}
            >
              {category}
            </button>
          ))}
        </motion.nav>

        {/* Portfolio grid - 2026 minimal cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          <AnimatePresence mode="wait">
            {filteredItems.map((item, index) => (
              <motion.button
                key={item.id}
                type="button"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                exit={{ opacity: 0, y: 12 }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.05,
                  ease: easeSmooth,
                }}
                layout
                className="group relative text-left rounded-2xl overflow-hidden border border-white/10 bg-plum-noir-900/30 hover:border-white/20 transition-colors duration-300 aspect-[9/16] focus:outline-none focus-visible:ring-2 focus-visible:ring-jade-400 focus-visible:ring-offset-2 focus-visible:ring-offset-plum-noir-950"
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                onClick={() => setSelectedItem(item)}
                whileHover={{ y: -6 }}
              >
                {/* Image */}
                {item.thumbnail ? (
                  <div className="absolute inset-0">
                    <Image
                      src={item.thumbnail}
                      alt={item.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                      quality={85}
                    />
                  </div>
                ) : (
                  <div className="absolute inset-0 bg-gradient-to-br from-jade-500/10 to-persimmon-500/10 flex items-center justify-center">
                    <Play className="w-14 h-14 text-jade-400/80" strokeWidth={1.5} />
                  </div>
                )}

                {/* Gradient overlay for text */}
                <div className="absolute inset-0 bg-gradient-to-t from-plum-noir-950/95 via-plum-noir-950/30 to-transparent opacity-90" />

                {/* Play icon on hover */}
                <motion.div
                  className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none"
                  initial={false}
                  animate={{
                    opacity: hoveredIndex === index ? 1 : 0,
                    scale: hoveredIndex === index ? 1 : 0.9,
                  }}
                  transition={{ duration: 0.25 }}
                >
                  <span className="flex h-14 w-14 items-center justify-center rounded-full border border-white/30 bg-white/10 backdrop-blur-sm">
                    <Play className="w-6 h-6 text-plum-noir-50 ml-0.5" strokeWidth={2} fill="currentColor" />
                  </span>
                </motion.div>

                {/* Card footer */}
                <div className="absolute bottom-0 left-0 right-0 z-10 p-5 sm:p-6">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className="text-[10px] sm:text-xs font-medium tracking-wider uppercase text-jade-400/90">
                      {item.category}
                    </span>
                    {!item.videoUrl && (
                      <span className="text-[10px] sm:text-xs font-medium text-persimmon-400/90">Coming soon</span>
                    )}
                  </div>
                  <h3 className="font-display text-lg sm:text-xl font-semibold text-plum-noir-50 tracking-tight">
                    {item.title}
                  </h3>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </div>
      </div>

      <VideoModal
        isOpen={!!selectedItem}
        onClose={handleCloseModal}
        item={selectedItem}
      />
    </section>
  );
};
