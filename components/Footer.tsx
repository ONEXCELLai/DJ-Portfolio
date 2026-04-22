"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { name: "Instagram", url: "#" },
    { name: "SoundCloud", url: "#" },
    { name: "Spotify", url: "#" },
    { name: "YouTube", url: "#" },
  ];

  return (
    <footer className="relative w-full bg-[#020202] border-t border-white/5 pt-16 pb-8 overflow-hidden z-20">
      {/* Background Subtle Glow Effect */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-[#B026FF]/10 blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          
          {/* Brand & Bio Section */}
          <div className="md:col-span-2">
            <Link href="/">
              <motion.div 
                whileHover={{ textShadow: "0px 0px 15px #39FF14" }}
                className="text-3xl font-black tracking-widest text-white cursor-pointer inline-block mb-4"
              >
                DJ <span className="text-[#39FF14]">NEXUS</span>
              </motion.div>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed max-w-sm mt-2">
              Elevating the underground. Professional DJ & Music Producer blending deep techno with electrifying house beats. Available for worldwide bookings.
            </p>
          </div>

          {/* Quick Links Section */}
          <div>
            <h4 className="text-white font-bold tracking-[0.2em] uppercase mb-6 text-sm drop-shadow-[0_0_5px_rgba(255,255,255,0.3)]">Explore</h4>
            <ul className="flex flex-col gap-4">
              {["Home", "Music", "Booking"].map((item) => (
                <li key={item}>
                  <Link href={item === "Home" ? "/" : `/${item.toLowerCase()}`}>
                    <span className="text-gray-400 hover:text-[#39FF14] text-sm tracking-wider uppercase transition-all duration-300 hover:tracking-widest">
                      {item}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Socials Section */}
          <div>
            <h4 className="text-white font-bold tracking-[0.2em] uppercase mb-6 text-sm drop-shadow-[0_0_5px_rgba(255,255,255,0.3)]">Connect</h4>
            <ul className="flex flex-col gap-4">
              {socialLinks.map((link) => (
                <li key={link.name}>
                  <Link href={link.url}>
                    <motion.span 
                      whileHover={{ x: 10, color: "#B026FF" }}
                      className="text-gray-400 text-sm tracking-wider uppercase transition-colors duration-300 inline-block cursor-pointer"
                    >
                      {link.name}
                    </motion.span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar (Copyright & Legal) */}
        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-white/5 text-xs text-gray-600 tracking-widest uppercase">
          <p>&copy; {currentYear} DJ NEXUS. All Rights Reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}