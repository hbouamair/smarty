"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Instagram, Youtube, Facebook, ArrowUp } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

const liquidSpring = {
  type: "spring",
  stiffness: 300,
  damping: 30,
};

const iconBySocialName: Record<string, typeof Instagram> = {
  Instagram,
  YouTube: Youtube,
  Facebook,
};

const quickLinks = [
  { name: "About", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Portfolio", href: "#portfolio" },
  { name: "Festivals", href: "#festivals" },
  { name: "Contact", href: "#contact" },
];

const scrollToTop = (): void => {
  window.scrollTo({ top: 0, behavior: "smooth" });
};

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative mt-20 sm:mt-24 md:mt-32 overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute bottom-0 left-1/4 w-96 h-96 bg-jade-500/5 rounded-full blur-3xl will-change-transform"
          style={{ transform: "translateZ(0)" }}
          animate={{
            scale: [1, 1.15],
            x: [0, 40],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            repeatType: "reverse",
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-0 right-1/4 w-96 h-96 bg-persimmon-500/5 rounded-full blur-3xl will-change-transform"
          style={{ transform: "translateZ(0)" }}
          animate={{
            scale: [1, 1.2],
            x: [0, -40],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            repeatType: "reverse",
            ease: "easeInOut",
          }}
        />
      </div>

      {/* Main Footer Content */}
      <div className="relative z-10">
        {/* Top Border with Glass Effect */}
        <div className="glass border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12 mb-12">
              {/* Brand Section */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="lg:col-span-1"
              >
                <Link href="#home" className="inline-block mb-6">
                  <motion.h3
                    className="font-display text-3xl sm:text-4xl font-bold bg-gradient-to-r from-jade-400 via-persimmon-400 to-jade-400 bg-clip-text text-transparent bg-[length:200%_auto]"
                    whileHover={{ scale: 1.05 }}
                    animate={{
                      backgroundPosition: ["0% center", "200% center"],
                    }}
                    transition={{
                      backgroundPosition: {
                        duration: 5,
                        repeat: Infinity,
                        repeatType: "reverse",
                        ease: "linear",
                      },
                      scale: liquidSpring,
                    }}
                  >
                    Smarty
                  </motion.h3>
                </Link>
                <p className="text-plum-noir-300 text-xs sm:text-sm leading-relaxed mb-4 sm:mb-6">
                  Professional bachata dancer and teacher. Sharing the passion for
                  dance through personalized instruction and captivating performances.
                </p>
                
                {/* Social Links - only show when URL is set */}
                <div className="flex items-center gap-3">
                  {siteConfig.social
                    .filter((s) => s.href && s.href.trim() !== "")
                    .map((social, index) => {
                      const Icon = iconBySocialName[social.name];
                      if (!Icon) return null;
                      return (
                        <motion.a
                          key={social.name}
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-10 h-10 sm:w-11 sm:h-11 glass rounded-lg flex items-center justify-center text-plum-noir-400 hover:text-plum-noir-50 transition-colors group min-w-[44px] min-h-[44px]"
                          initial={{ opacity: 0, scale: 0 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ delay: index * 0.1, duration: 0.3 }}
                          whileHover={{ scale: 1.1, y: -2 }}
                          whileTap={{ scale: 0.9 }}
                          aria-label={social.name}
                        >
                          <Icon className="w-5 h-5" strokeWidth={1.5} />
                          <motion.div
                            className={`absolute inset-0 bg-gradient-to-br ${social.color} opacity-0 group-hover:opacity-20 rounded-lg transition-opacity duration-300`}
                          />
                        </motion.a>
                      );
                    })}
                </div>
              </motion.div>

              {/* Quick Links */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              >
                <h4 className="text-base sm:text-lg font-semibold text-plum-noir-50 mb-4 sm:mb-6 flex items-center gap-2">
                  <span className="w-1 h-6 bg-gradient-to-b from-jade-400 to-persimmon-400 rounded-full" />
                  Quick Links
                </h4>
                <ul className="space-y-3">
                  {quickLinks.map((link, index) => (
                    <motion.li
                      key={link.name}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.1 + index * 0.05, duration: 0.4 }}
                    >
                      <Link
                        href={link.href}
                        className="text-plum-noir-400 hover:text-jade-400 transition-colors text-sm flex items-center group relative"
                      >
                        <motion.span
                          className="absolute left-0 w-0 h-0.5 bg-gradient-to-r from-jade-400 to-persimmon-400 group-hover:w-6 transition-all duration-300"
                        />
                        <span className="ml-8 group-hover:translate-x-1 transition-transform duration-300">
                          {link.name}
                        </span>
                      </Link>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>

              {/* Contact Info */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              >
                <h4 className="text-base sm:text-lg font-semibold text-plum-noir-50 mb-4 sm:mb-6 flex items-center gap-2">
                  <span className="w-1 h-6 bg-gradient-to-b from-jade-400 to-persimmon-400 rounded-full" />
                  Contact
                </h4>
                <ul className="space-y-4">
                  {siteConfig.contact.email ? (
                    <motion.li
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3, duration: 0.4 }}
                      className="flex items-start gap-3 group"
                    >
                      <div className="w-10 h-10 glass-jade rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                        <Mail className="w-5 h-5 text-jade-400" strokeWidth={1.5} />
                      </div>
                      <div>
                        <p className="text-xs text-plum-noir-500 mb-1">Email</p>
                        <a
                          href={`mailto:${siteConfig.contact.email}`}
                          className="text-plum-noir-300 hover:text-jade-400 transition-colors text-sm"
                        >
                          {siteConfig.contact.email}
                        </a>
                      </div>
                    </motion.li>
                  ) : null}
                  {siteConfig.contact.phone ? (
                    <motion.li
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.35, duration: 0.4 }}
                      className="flex items-start gap-3 group"
                    >
                      <div className="w-10 h-10 glass-jade rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                        <Phone className="w-5 h-5 text-jade-400" strokeWidth={1.5} />
                      </div>
                      <div>
                        <p className="text-xs text-plum-noir-500 mb-1">Phone</p>
                        <a
                          href={`tel:${siteConfig.contact.phone.replace(/\s/g, "")}`}
                          className="text-plum-noir-300 hover:text-jade-400 transition-colors text-sm"
                        >
                          {siteConfig.contact.phone}
                        </a>
                      </div>
                    </motion.li>
                  ) : null}
                  <motion.li
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4, duration: 0.4 }}
                    className="flex items-start gap-3 group"
                  >
                    <div className="w-10 h-10 glass-jade rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                      <MapPin className="w-5 h-5 text-jade-400" strokeWidth={1.5} />
                    </div>
                    <div>
                      <p className="text-xs text-plum-noir-500 mb-1">Location</p>
                      <p className="text-plum-noir-300 text-sm">{siteConfig.contact.location}</p>
                    </div>
                  </motion.li>
                </ul>
              </motion.div>

              {/* Newsletter / CTA */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              >
                <h4 className="text-base sm:text-lg font-semibold text-plum-noir-50 mb-4 sm:mb-6 flex items-center gap-2">
                  <span className="w-1 h-6 bg-gradient-to-b from-jade-400 to-persimmon-400 rounded-full" />
                  Stay Connected
                </h4>
                <p className="text-plum-noir-400 text-sm mb-4 leading-relaxed">
                  Follow my journey and get updates on upcoming festivals and workshops.
                </p>
                <motion.button
                  onClick={scrollToTop}
                    className="w-full px-6 py-3 glass glass-jade rounded-xl text-plum-noir-50 font-medium text-sm flex items-center justify-center gap-2 group min-h-[44px]"
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  transition={liquidSpring}
                >
                  <ArrowUp className="w-4 h-4 group-hover:-translate-y-1 transition-transform" strokeWidth={1.5} />
                  Back to Top
                </motion.button>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="glass border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col sm:flex-row items-center justify-between gap-4"
            >
              <p className="text-plum-noir-500 text-sm text-center sm:text-left">
                &copy; {currentYear} <span className="text-jade-400 font-semibold">Smarty</span>. All rights reserved.
              </p>
              <div className="flex items-center gap-6 text-sm text-plum-noir-500">
                <Link
                  href="/privacy"
                  className="hover:text-jade-400 transition-colors"
                >
                  Privacy Policy
                </Link>
                <span className="w-1 h-1 bg-plum-noir-600 rounded-full" />
                <Link
                  href="/terms"
                  className="hover:text-jade-400 transition-colors"
                >
                  Terms of Service
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </footer>
  );
};
