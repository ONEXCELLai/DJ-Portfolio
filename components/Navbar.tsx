"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();
  // Mobile menu එක විවෘතද/වැසී ඇත්දැයි පාලනය කිරීමට State එකක්
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { name: "HOME", path: "/" },
    { name: "ABOUT", path: "/about" },
    { name: "MUSIC", path: "/music" },
    { name: "BOOKING", path: "/booking" },
  ];

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-0 left-0 w-full z-50 bg-[#050505]/80 backdrop-blur-md border-b border-[#39FF14]/20"
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        
        {/* Logo */}
        <Link href="/" onClick={() => setIsOpen(false)}>
          <motion.div 
            whileHover={{ scale: 1.05, textShadow: "0px 0px 15px #39FF14" }}
            className="text-2xl font-black tracking-widest text-white cursor-pointer"
          >
            DJ <span className="text-[#39FF14]">NEXUS</span>
          </motion.div>
        </Link>

        {/* Desktop Links (පරිගණක සඳහා පමණක් පෙනේ - hidden md:flex) */}
        <div className="hidden md:flex gap-8">
          {links.map((link) => {
            const isActive = pathname === link.path;
            return (
              <Link key={link.name} href={link.path} className="relative group">
                <motion.span 
                  whileHover={{ color: "#B026FF", textShadow: "0px 0px 10px #B026FF" }}
                  className={`text-sm font-bold tracking-widest transition-colors ${isActive ? "text-[#39FF14]" : "text-gray-300"}`}
                >
                  {link.name}
                </motion.span>
                <span className={`absolute -bottom-2 left-0 h-[2px] bg-[#39FF14] transition-all duration-300 ${isActive ? "w-full shadow-[0_0_10px_#39FF14]" : "w-0 group-hover:w-full group-hover:bg-[#B026FF] group-hover:shadow-[0_0_10px_#B026FF]"}`}></span>
              </Link>
            );
          })}
        </div>

        {/* Mobile Hamburger Button (ෆෝන් සඳහා පමණක් පෙනේ - md:hidden) */}
        <div className="md:hidden flex items-center">
          <button 
            onClick={() => setIsOpen(!isOpen)} 
            className="text-white focus:outline-none flex flex-col gap-[6px] z-50 relative"
          >
            {/* Animated Hamburger Lines */}
            <motion.div animate={isOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }} className="w-8 h-[2px] bg-[#39FF14] transition-all duration-300"></motion.div>
            <motion.div animate={isOpen ? { opacity: 0, x: -20 } : { opacity: 1, x: 0 }} className="w-8 h-[2px] bg-white transition-all duration-300"></motion.div>
            <motion.div animate={isOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }} className="w-8 h-[2px] bg-[#B026FF] transition-all duration-300"></motion.div>
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay (පහළට දිගහැරෙන මෙනුව) */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "100vh" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="md:hidden absolute top-20 left-0 w-full bg-[#050505]/95 backdrop-blur-xl border-b border-[#B026FF]/30 flex flex-col items-center pt-16 gap-10 h-screen overflow-hidden"
          >
            {links.map((link, i) => {
              const isActive = pathname === link.path;
              return (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 + 0.2 }}
                >
                  <Link href={link.path} onClick={() => setIsOpen(false)}>
                    <span className={`text-3xl font-black tracking-[0.2em] uppercase transition-colors ${isActive ? "text-[#39FF14] drop-shadow-[0_0_15px_#39FF14]" : "text-gray-300 hover:text-[#B026FF]"}`}>
                      {link.name}
                    </span>
                  </Link>
                </motion.div>
              );
            })}
            
            {/* Mobile Menu Decoration Glow */}
            <div className="absolute bottom-40 left-1/2 -translate-x-1/2 w-64 h-64 bg-[#B026FF]/20 blur-[100px] rounded-full pointer-events-none"></div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}