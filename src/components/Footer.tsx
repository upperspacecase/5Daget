"use client";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-12 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-cyan-500 flex items-center justify-center text-white font-bold text-sm">
            5D
          </div>
          <span className="text-white/60 font-semibold">5Daget</span>
        </div>

        <nav className="flex items-center gap-8 text-sm text-white/30">
          <a href="#features" className="hover:text-white/60 transition-colors">
            Features
          </a>
          <a href="#demo" className="hover:text-white/60 transition-colors">
            Demo
          </a>
          <a href="#pricing" className="hover:text-white/60 transition-colors">
            Pricing
          </a>
        </nav>

        <p className="text-white/20 text-sm">
          &copy; {new Date().getFullYear()} 5Daget. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
