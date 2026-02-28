"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Mail, Phone, MapPin, Send, CheckCircle } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  subject: z.string().min(3, "Subject must be at least 3 characters"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactFormData = z.infer<typeof contactSchema>;

const liquidSpring = {
  type: "spring",
  stiffness: 300,
  damping: 30,
};

function buildContactInfo() {
  const { contact } = siteConfig;
  const items: { icon: typeof Mail; label: string; value: string; href: string }[] = [];
  if (contact.email) {
    items.push({
      icon: Mail,
      label: "Email",
      value: contact.email,
      href: `mailto:${contact.email}`,
    });
  }
  if (contact.phone) {
    items.push({
      icon: Phone,
      label: "Phone",
      value: contact.phone,
      href: `tel:${contact.phone.replace(/\s/g, "")}`,
    });
  }
  items.push({
    icon: MapPin,
    label: "Location",
    value: contact.location,
    href: "#",
  });
  return items;
}

export const Contact: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData): Promise<void> => {
    setIsSubmitting(true);
    setSubmitSuccess(false);
    setSubmitError(null);

    const formId = siteConfig.formspreeFormId;
    try {
      if (formId) {
        const res = await fetch(`https://formspree.io/f/${formId}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        });
        if (!res.ok) throw new Error("Form submission failed");
      } else {
        await new Promise((resolve) => setTimeout(resolve, 800));
        console.log("Form data (no Formspree ID set):", data);
      }
      setSubmitSuccess(true);
      reset();
      setTimeout(() => setSubmitSuccess(false), 5000);
    } catch (error) {
      console.error("Error submitting form:", error);
      setSubmitError("Something went wrong. Please try again or email me directly.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = buildContactInfo();
  const contactFormOnly = !siteConfig.contact.email && !siteConfig.contact.phone;

  return (
    <section
      id="contact"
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
            Get in <span className="bg-gradient-to-r from-jade-400 to-persimmon-400 bg-clip-text text-transparent">Touch</span>
          </h2>
          <div className="w-32 h-1 bg-gradient-to-r from-jade-500 via-persimmon-500 to-jade-500 mx-auto mb-6 rounded-full" />
          <p className="text-base sm:text-xl md:text-2xl text-plum-noir-200 max-w-3xl mx-auto leading-relaxed font-light px-4 sm:px-0 mb-4">
            Ready to start your bachata journey? Let&apos;s connect and discuss
            how I can help you achieve your dance goals.
          </p>
          <p className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium glass glass-jade border border-jade-400/20 text-jade-300">
            Book me for 2026 – festivals, workshops & private events.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30, filter: "blur(10px)" }}
            animate={isInView ? { opacity: 1, x: 0, filter: "blur(0px)" } : { opacity: 0, x: -30, filter: "blur(10px)" }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-6"
          >
            <h3 className="text-2xl sm:text-3xl font-semibold text-plum-noir-50 mb-6 sm:mb-8">
              Contact Information
            </h3>
            {contactFormOnly ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="flex items-start space-x-4 p-6 glass glass-strong rounded-2xl shadow-glass-strong"
              >
                <div className="w-12 h-12 sm:w-14 sm:h-14 glass-jade rounded-xl flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 sm:w-7 sm:h-7 text-jade-400" strokeWidth={1.5} />
                </div>
                <div>
                  <p className="text-plum-noir-200 font-medium">Contact form only</p>
                  <p className="text-sm text-plum-noir-400 mt-1">Use the form to get in touch. I&apos;ll reply as soon as possible.</p>
                </div>
              </motion.div>
            ) : null}
            {contactInfo.map((info, index) => {
              const Icon = info.icon;
              const isLink = info.href && info.href !== "#";
              const Wrapper = isLink ? motion.a : motion.div;
              return (
                <Wrapper
                  key={info.label}
                  href={isLink ? info.href : undefined}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.6, delay: 0.3 + index * 0.1, ease: [0.22, 1, 0.36, 1] }}
                  className="flex items-start space-x-4 p-6 glass glass-strong rounded-2xl shadow-glass-strong group"
                  whileHover={isLink ? { x: 5, scale: 1.02 } : {}}
                >
                  <div className="w-12 h-12 sm:w-14 sm:h-14 glass-jade rounded-xl flex items-center justify-center group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                    <Icon className="w-6 h-6 sm:w-7 sm:h-7 text-jade-400" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="text-sm text-plum-noir-400 mb-1">{info.label}</p>
                    <p className="text-plum-noir-200 font-medium">{info.value}</p>
                  </div>
                </Wrapper>
              );
            })}
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30, filter: "blur(10px)" }}
            animate={isInView ? { opacity: 1, x: 0, filter: "blur(0px)" } : { opacity: 0, x: 30, filter: "blur(10px)" }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-2"
          >
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="glass glass-strong rounded-3xl p-6 sm:p-8 shadow-glass-strong space-y-5 sm:space-y-6"
            >
              <AnimatePresence>
                {submitSuccess && (
                  <motion.div
                    initial={{ opacity: 0, y: -10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.95 }}
                    className="flex items-center space-x-3 p-4 glass-jade rounded-xl text-jade-300"
                  >
                    <CheckCircle className="w-5 h-5 shrink-0" strokeWidth={1.5} />
                    <p>Message sent successfully! I&apos;ll get back to you soon.</p>
                  </motion.div>
                )}
                {submitError && (
                  <motion.div
                    initial={{ opacity: 0, y: -10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.95 }}
                    className="flex items-center space-x-3 p-4 glass-persimmon rounded-xl text-persimmon-300"
                    role="alert"
                  >
                    <p>{submitError}</p>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-plum-noir-300 mb-2"
                  >
                    Name *
                  </label>
                  <input
                    {...register("name")}
                    type="text"
                    id="name"
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? "name-error" : undefined}
                    className="w-full px-4 py-3 glass rounded-xl text-plum-noir-50 placeholder-plum-noir-500 focus:outline-none focus:ring-2 focus:ring-jade-400/50 transition-all"
                    placeholder="Your name"
                  />
                  {errors.name && (
                    <motion.p
                      id="name-error"
                      role="alert"
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-2 text-sm text-persimmon-400"
                    >
                      {errors.name.message}
                    </motion.p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-plum-noir-300 mb-2"
                  >
                    Email *
                  </label>
                  <input
                    {...register("email")}
                    type="email"
                    id="email"
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? "email-error" : undefined}
                    className="w-full px-4 py-3 glass rounded-xl text-plum-noir-50 placeholder-plum-noir-500 focus:outline-none focus:ring-2 focus:ring-jade-400/50 transition-all"
                    placeholder="your.email@example.com"
                  />
                  {errors.email && (
                    <motion.p
                      id="email-error"
                      role="alert"
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-2 text-sm text-persimmon-400"
                    >
                      {errors.email.message}
                    </motion.p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="block text-sm font-medium text-plum-noir-300 mb-2"
                >
                  Subject *
                </label>
                <input
                  {...register("subject")}
                  type="text"
                  id="subject"
                  aria-invalid={!!errors.subject}
                  aria-describedby={errors.subject ? "subject-error" : undefined}
                  className="w-full px-4 py-3 glass rounded-xl text-plum-noir-50 placeholder-plum-noir-500 focus:outline-none focus:ring-2 focus:ring-jade-400/50 transition-all"
                  placeholder="What is this about?"
                />
                {errors.subject && (
                  <motion.p
                    id="subject-error"
                    role="alert"
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-2 text-sm text-persimmon-400"
                  >
                    {errors.subject.message}
                  </motion.p>
                )}
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-plum-noir-300 mb-2"
                >
                  Message *
                </label>
                <textarea
                  {...register("message")}
                  id="message"
                  rows={6}
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? "message-error" : undefined}
                  className="w-full px-4 py-3 glass rounded-xl text-plum-noir-50 placeholder-plum-noir-500 focus:outline-none focus:ring-2 focus:ring-jade-400/50 transition-all resize-none"
                  placeholder="Tell me about your dance goals or ask any questions..."
                />
                {errors.message && (
                  <motion.p
                    id="message-error"
                    role="alert"
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-2 text-sm text-persimmon-400"
                  >
                    {errors.message.message}
                  </motion.p>
                )}
              </div>

              <motion.button
                type="submit"
                disabled={isSubmitting}
                className="w-full sm:w-auto px-10 py-4 glass glass-jade rounded-xl shadow-glass-strong border-glow border-glow-hover disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-3 group transition-shadow duration-300"
                whileHover={!isSubmitting ? { scale: 1.05, y: -2 } : {}}
                whileTap={!isSubmitting ? { scale: 0.95 } : {}}
                transition={liquidSpring}
              >
                {isSubmitting ? (
                  <>
                    <motion.div
                      className="w-5 h-5 border-2 border-jade-400 border-t-transparent rounded-full"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    />
                    <span className="text-plum-noir-50 font-semibold">Sending...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5 text-jade-400 group-hover:translate-x-1 transition-transform" strokeWidth={1.5} />
                    <span className="text-plum-noir-50 font-semibold">Send Message</span>
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
