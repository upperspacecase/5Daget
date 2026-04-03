"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#030014]/80 backdrop-blur-xl border-b border-white/5"
          : ""
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
        <a href="#" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-cyan-500 flex items-center justify-center text-white font-bold text-sm">
            5D
          </div>
          <span className="text-white font-semibold text-lg">5Daget</span>
        </a>

        <nav className="hidden md:flex items-center gap-8 text-sm text-white/50">
          <a
            href="#features"
            className="hover:text-white/90 transition-colors"
          >
            Features
          </a>
          <a href="#demo" className="hover:text-white/90 transition-colors">
            Demo
          </a>
          <a href="#pricing" className="hover:text-white/90 transition-colors">
            Pricing
          </a>
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <button className="px-4 py-2 text-sm text-white/60 hover:text-white transition-colors">
            Log in
          </button>
          <a
            href="#pricing"
            className="px-4 py-2 bg-purple-600 hover:bg-purple-500 rounded-lg text-white text-sm font-medium transition-all"
          >
            Get Started
          </a>
        </div>

        <button
          className="md:hidden text-white/60"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <svg
            className="w-6 h-6"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
          >
            {menuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3.75 9h16.5m-16.5 6.75h16.5"
              />
            )}
          </svg>
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="md:hidden bg-[#030014]/95 backdrop-blur-xl border-t border-white/5 px-6 py-4 space-y-4"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
          >
            <a
              href="#features"
              className="block text-white/50 hover:text-white"
              onClick={() => setMenuOpen(false)}
            >
              Features
            </a>
            <a
              href="#demo"
              className="block text-white/50 hover:text-white"
              onClick={() => setMenuOpen(false)}
            >
              Demo
            </a>
            <a
              href="#pricing"
              className="block text-white/50 hover:text-white"
              onClick={() => setMenuOpen(false)}
            >
              Pricing
            </a>
            <a
              href="#pricing"
              className="block px-4 py-2 bg-purple-600 rounded-lg text-white text-sm font-medium text-center"
              onClick={() => setMenuOpen(false)}
            >
              Get Started
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
