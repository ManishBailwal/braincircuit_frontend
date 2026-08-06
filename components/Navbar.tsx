"use client";

import { BrainCircuit } from "lucide-react";

const Navbar = () => {
  return (
   <header className="sticky top-0 z-50 border-b border-white/5 bg-black/40 backdrop-blur-3xl">
     <div className="mx-auto flex h-20 w-full max-w-[1400px] items-center justify-between px-5 pt-8 lg:pt-2 sm:px-6 lg:px-8">
        {/* Left */}
        <div className="flex items-center gap-4">
         {/* Logo */}
<div className="relative flex h-[60px] w-[60px] items-center justify-center rounded-2xl border border-white/10 bg-gradient-to-br from-[#7B1E3A] via-[#9C274A] to-[#D14B72] shadow-[0_0_30px_rgba(123,30,58,0.45)] transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(123,30,58,0.6)]">
  {/* Glow */}
  <div className="absolute inset-0 rounded-2xl bg-[#7B1E3A]/20 blur-xl" />

  {/* Icon */}
  <BrainCircuit
    size={28}
    className="relative z-10 text-white"
  />
</div>

          {/* Title */}
          <div>
            <h1 className="bg-gradient-to-r from-white via-white to-[#D14B72] bg-clip-text text-2xl font-bold text-transparent">
              AI Knowledge Assistant
            </h1>

           <p className="max-w-md text-sm text-gray-400">
  Intelligent conversations with your documents
</p>
          </div>
        </div>

        {/* Right Badge */}
        <div className="hidden items-center gap-2 rounded-full border border-[#7B1E3A]/40 bg-[#7B1E3A]/15 px-4 py-2 md:flex">
          <div className="h-2.5 w-2.5 animate-pulse rounded-full bg-red-400 shadow-[0_0_10px_#ef4444]" />

          <span className="text-sm font-medium tracking-wide text-red-200">
            RAG Powered
          </span>
        </div>
      </div>
    </header>
  );
};

export default Navbar;