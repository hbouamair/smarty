"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import {
  Users,
  User,
  Calendar,
  Video,
  Music2,
  Sparkles,
} from "lucide-react";

const services = [
  {
    icon: User,
    title: "Private Lessons",
    description:
      "One-on-one instruction tailored to your skill level and goals. Perfect for focused learning and rapid progress.",
    features: ["Personalized attention", "Flexible scheduling", "Custom curriculum"],
    gradient: "from-jade-500/20 to-persimmon-500/20",
  },
  {
    icon: Users,
    title: "Group Classes",
    description:
      "Learn in a fun, social environment with other dancers. Great for building confidence and meeting fellow bachata enthusiasts.",
    features: ["Small class sizes", "Progressive curriculum", "Social atmosphere"],
    gradient: "from-persimmon-500/20 to-jade-500/20",
  },
  {
    icon: Calendar,
    title: "Workshops",
    description:
      "Intensive sessions covering specific techniques, styling, or choreography. Ideal for dancers looking to deepen their skills.",
    features: ["Focused topics", "Advanced techniques", "Performance skills"],
    gradient: "from-jade-500/20 to-persimmon-500/20",
  },
  {
    icon: Video,
    title: "Online Classes",
    description:
      "Learn from anywhere with virtual lessons. Perfect for busy schedules or remote learning.",
    features: ["Live sessions", "Recorded content", "Flexible access"],
    gradient: "from-persimmon-500/20 to-jade-500/20",
  },
  {
    icon: Music2,
    title: "Choreography",
    description:
      "Custom choreography for performances, competitions, or special events. Bring your vision to life.",
    features: ["Original routines", "Performance coaching", "Stage presence"],
    gradient: "from-jade-500/20 to-persimmon-500/20",
  },
  {
    icon: Sparkles,
    title: "Special Events",
    description:
      "Bachata performances and demonstrations for events, parties, or celebrations. Add rhythm to your occasion.",
    features: ["Live performances", "Event entertainment", "Cultural experiences"],
    gradient: "from-persimmon-500/20 to-jade-500/20",
  },
];

const liquidSpring = {
  type: "spring",
  stiffness: 300,
  damping: 30,
};

export const Services: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section
      id="services"
      ref={ref}
      className="relative py-24 sm:py-28 md:py-36 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
          animate={isInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : { opacity: 0, y: 40, filter: "blur(10px)" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-12 sm:mb-16 md:mb-20"
        >
          <h2 className="font-display text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 sm:mb-6 px-2 sm:px-0">
            My <span className="bg-gradient-to-r from-jade-400 to-persimmon-400 bg-clip-text text-transparent">Services</span>
          </h2>
          <div className="w-32 h-1 bg-gradient-to-r from-jade-500 via-persimmon-500 to-jade-500 mx-auto mb-8 rounded-full" />
          <p className="text-base sm:text-xl md:text-2xl text-plum-noir-200 max-w-3xl mx-auto leading-relaxed font-light px-4 sm:px-0">
            Comprehensive bachata instruction and services designed to meet your
            unique needs and goals.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
                animate={isInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : { opacity: 0, y: 40, filter: "blur(10px)" }}
                transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="group relative glass glass-strong rounded-2xl p-6 sm:p-8 shadow-glass-strong border-glow border-glow-hover cursor-pointer overflow-hidden transition-all duration-300 hover:border-white/20"
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                whileHover={{ y: -6, scale: 1.02 }}
              >
                {/* Animated gradient background */}
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                  animate={{
                    backgroundPosition: hoveredIndex === index ? ["0% 0%", "100% 100%"] : "0% 0%",
                  }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                />

                <div className="relative z-10">
                  <motion.div
                    className="w-14 h-14 sm:w-16 sm:h-16 glass-jade rounded-xl flex items-center justify-center mb-4 sm:mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300"
                    whileHover={{ rotate: [0, -5, 5, 0] }}
                    transition={{ duration: 0.5 }}
                  >
                    <Icon className="w-7 h-7 sm:w-8 sm:h-8 text-jade-400" strokeWidth={1.5} />
                  </motion.div>
                  <h3 className="text-xl sm:text-2xl font-semibold text-plum-noir-50 mb-3 sm:mb-4">
                    {service.title}
                  </h3>
                  <p className="text-plum-noir-200 mb-4 sm:mb-6 leading-relaxed text-sm sm:text-base">
                    {service.description}
                  </p>
                  <ul className="space-y-2">
                    {service.features.map((feature) => (
                      <li
                        key={feature}
                        className="text-sm text-plum-noir-300 flex items-center"
                      >
                        <motion.span
                          className="w-1.5 h-1.5 bg-jade-400 rounded-full mr-3"
                          whileHover={{ scale: 1.5 }}
                        />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
