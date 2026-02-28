"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Quote, Star } from "lucide-react";

interface Testimonial {
  id: number;
  name: string;
  role: string;
  image?: string;
  content: string;
  rating: number;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Maria Garcia",
    role: "Student",
    content:
      "Smarty's teaching style is incredible! I've improved so much in just a few months. The personalized attention and passion for bachata really shows.",
    rating: 5,
  },
  {
    id: 2,
    name: "James Wilson",
    role: "Workshop Attendee",
    content:
      "Attended one of Smarty's workshops at a festival. Clear instructions, great energy, and made bachata accessible for all levels. Highly recommended!",
    rating: 5,
  },
  {
    id: 3,
    name: "Sophie Martin",
    role: "Private Student",
    content:
      "The best bachata teacher I've had. Smarty adapts to your learning pace and makes every lesson fun and engaging. My confidence has grown tremendously.",
    rating: 5,
  },
];

const liquidSpring = {
  type: "spring",
  stiffness: 300,
  damping: 30,
};

export const Testimonials: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="testimonials"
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
            What <span className="bg-gradient-to-r from-jade-400 to-persimmon-400 bg-clip-text text-transparent">Students</span> Say
          </h2>
          <div className="w-32 h-1 bg-gradient-to-r from-jade-500 via-persimmon-500 to-jade-500 mx-auto mb-8 rounded-full" />
          <p className="text-base sm:text-xl md:text-2xl text-plum-noir-200 max-w-3xl mx-auto leading-relaxed font-light px-4 sm:px-0">
            Real feedback from dancers who have learned and grown with Smarty.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
              animate={isInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : { opacity: 0, y: 40, filter: "blur(10px)" }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="glass glass-strong rounded-2xl p-8 shadow-glass-strong relative group cursor-default border border-transparent hover:border-white/15 transition-colors duration-300"
              whileHover={{ y: -6, scale: 1.02 }}
            >
              {/* Quote Icon */}
              <div className="absolute top-6 right-6 opacity-10 group-hover:opacity-20 transition-opacity">
                <Quote className="w-16 h-16 text-jade-400" strokeWidth={1} fill="currentColor" />
              </div>

              {/* Rating */}
              <div className="flex items-center gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 text-persimmon-400 fill-persimmon-400"
                    strokeWidth={1.5}
                  />
                ))}
              </div>

              {/* Content */}
              <p className="text-plum-noir-100 leading-relaxed mb-6 relative z-10">
                &quot;{testimonial.content}&quot;
              </p>

              {/* Author */}
              <div className="flex items-center gap-4 pt-6 border-t border-white/10">
                <div className="w-12 h-12 glass-jade rounded-full flex items-center justify-center shrink-0">
                  <span className="text-jade-400 font-bold text-lg">
                    {testimonial.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <p className="font-semibold text-plum-noir-50">{testimonial.name}</p>
                  <p className="text-sm text-plum-noir-300">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
