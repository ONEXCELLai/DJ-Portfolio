"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  const links = [
    { name: "HOME", path: "/" },
    { name: "ABOUT", path: "/about" }, // <-- මෙය අලුතින් එකතු කරන්න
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
        <Link href="/">
          <motion.div 
            whileHover={{ scale: 1.05, textShadow: "0px 0px 15px #39FF14" }}
            className="text-2xl font-black tracking-widest text-white cursor-pointer"
          >
            DJ <span className="text-[#39FF14]">NEXUS</span>
          </motion.div>
        </Link>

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
                {/* Active Indicator & Hover Glow Line */}
                <span className={`absolute -bottom-2 left-0 h-0.5 bg-[#39FF14] transition-all duration-300 ${isActive ? "w-full shadow-[0_0_10px_#39FF14]" : "w-0 group-hover:w-full group-hover:bg-[#B026FF] group-hover:shadow-[0_0_10px_#B026FF]"}`}></span>
              </Link>
            );
          })}
        </div>
      </div>
    </motion.nav>
  );
}