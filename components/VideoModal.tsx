"use client";

import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Play, X } from "lucide-react";

export interface PortfolioItem {
  id: number;
  title: string;
  category: string;
  videoUrl: string;
  thumbnail?: string;
}

const ease = [0.22, 1, 0.36, 1];

interface VideoModalProps {
  isOpen: boolean;
  onClose: () => void;
  item: PortfolioItem | null;
}

export function VideoModal({ isOpen, onClose, item }: VideoModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    closeRef.current?.focus();
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!item) return null;

  const modal = (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[2147483647] flex flex-col items-center justify-center p-4 bg-plum-noir-950/90 backdrop-blur-md"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="video-modal-title"
        >
          {/* Card: max height fits viewport, 2026 style */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.25, ease }}
            className="relative w-full max-w-[min(420px,calc(100vw-2rem))] md:max-w-lg lg:max-w-xl xl:max-w-2xl flex flex-col max-h-[calc(100vh-2rem)] min-h-0 rounded-2xl border border-white/15 bg-plum-noir-900/90 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top bar: title + close - always visible */}
            <div className="flex items-center justify-between gap-4 flex-shrink-0 px-4 py-3 border-b border-white/10 bg-plum-noir-900/50">
              <h2 id="video-modal-title" className="font-display text-lg font-bold text-plum-noir-50 truncate pr-2">
                {item.title}
              </h2>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                className="flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2.5 text-sm font-medium text-plum-noir-100 hover:bg-white/15 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-jade-400 focus-visible:ring-offset-2 focus-visible:ring-offset-plum-noir-900 shrink-0"
                aria-label="Close"
              >
                <span className="hidden sm:inline">Close</span>
                <X className="w-5 h-5" strokeWidth={2} />
              </button>
            </div>

            {/* Video / thumbnail area - flexible height, keeps 9:16 */}
            <div className="flex-1 min-h-0 flex items-center justify-center p-0 bg-plum-noir-950">
              <div className="w-full aspect-[9/16] max-h-[calc(100vh-12rem)] max-w-full bg-plum-noir-900 relative overflow-hidden rounded-b-xl">
                {item.videoUrl ? (
                  <iframe
                    src={item.videoUrl}
                    className="absolute inset-0 w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    title={item.title}
                  />
                ) : item.thumbnail ? (
                  <div className="absolute inset-0">
                    <Image
                      src={item.thumbnail}
                      alt={item.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 512px"
                      className="object-cover"
                      quality={90}
                    />
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-plum-noir-950/80">
                      <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/20 bg-white/10 mb-3">
                        <Play className="w-7 h-7 text-plum-noir-200 ml-1" strokeWidth={2} fill="currentColor" />
                      </span>
                      <p className="text-plum-noir-400 text-sm font-medium">Add video URL to play</p>
                    </div>
                  </div>
                ) : (
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-jade-500/10 to-persimmon-500/10">
                    <Play className="w-16 h-16 text-jade-400/80 mb-3" strokeWidth={1.5} />
                    <p className="text-plum-noir-400 text-sm">Add video URL</p>
                  </div>
                )}
              </div>
            </div>

            {/* Footer - minimal */}
            <div className="flex-shrink-0 px-4 py-3 border-t border-white/10 flex items-center justify-between">
              <span className="text-xs font-medium tracking-wider uppercase text-jade-400/90">
                {item.category}
              </span>
              <span className="text-xs text-plum-noir-500">Reels</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  if (typeof document === "undefined") return null;
  const mountNode = document.getElementById("modal-root") ?? document.body;
  return createPortal(modal, mountNode);
}
