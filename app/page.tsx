"use client";

import { motion, Variants } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { FC } from "react";

// ==========================================
// INTERNAL REUSABLE COMPONENTS
// ==========================================

// --- TrackCard (The redesigned music box) ---
interface TrackCardProps {
  title: string;
  mixType: string;
  imageUrl: string;
  duration: string;
  colorAccent: string; // "green" or "purple"
}

const TrackCard: FC<TrackCardProps> = ({ title, mixType, imageUrl, duration, colorAccent }) => {
  const accentHex = colorAccent === "green" ? "#39FF14" : "#B026FF";
  
  // Variants for staggered children entry
  const childVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <motion.div
      variants={childVariants}
      whileHover={{ scale: 1.03, y: -5 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="relative group bg-[#111] border border-white/5 overflow-hidden rounded-sm transition-all duration-300 hover:border-white/10"
    >
      {/* 1. Large Album Art Container with Spinning Vinyl Overlay */}
      <div className="relative aspect-square w-full overflow-hidden bg-black/50">
        {/* Main Background Album Art */}
        <Image
          src={imageUrl}
          alt={title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />
        
        {/* The Spinning Vinyl Record Overlay */}
        <div className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            whileHover={{ scale: 1.1, animationDuration: "3s" }} // Faster spin on direct hover
            className="relative w-3/4 h-3/4 border-4 rounded-full border-black/80 flex items-center justify-center p-2"
            style={{ boxShadow: `0 0 40px ${accentHex}50` }}
          >
            {/* Vinyl groves visual pattern */}
            <div className="absolute inset-0 rounded-full bg-[radial-gradient(#1a1a1a_0%,#0a0a0a_100%)] opacity-80" />
            <div className="absolute inset-0 rounded-full border border-black/30" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full border-4 border-black bg-white" style={{ borderColor: accentHex }}></div>
          </motion.div>
        </div>
      </div>

      {/* 2. Content Container */}
      <div className="p-6 relative">
        {/* Pulse Glowing Background effect on hover */}
        <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-sm`} 
          style={{ background: `radial-gradient(circle at center, ${accentHex}20 0%, transparent 80%)` }}
        />
        
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h4 className="text-white text-2xl font-black uppercase tracking-wider mb-1 drop-shadow-[0_2px_5px_rgba(0,0,0,0.5)]">
              {title}
            </h4>
            <p className="text-[#888] text-sm uppercase tracking-widest font-bold">
              {mixType}
            </p>
          </div>
          <div className="text-right flex flex-col sm:items-end gap-2">
            <span className="text-gray-400 text-xs font-bold tracking-widest">{duration}</span>
            <button className={`text-xs text-white border-2 px-6 py-3 uppercase tracking-widest font-bold transition-all hover:bg-white hover:text-black`}
              style={{ borderColor: accentHex, color: accentHex, boxShadow: `0 0 10px ${accentHex}30` }}>
              Listen Now
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

// ==========================================
// MAIN PAGE COMPONENT
// ==========================================

export default function Home() {
  // --- Animation Variants (Framer Motion) ---
  
  // Hero 3D Text Reveal
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.3 }
    }
  };

  const textVariants: Variants = {
    hidden: { opacity: 0, y: 100, rotateX: -90 },
    show: { 
      opacity: 1, 
      y: 0, 
      rotateX: 0,
      transition: { type: "spring", stiffness: 50, damping: 10, duration: 1 }
    }
  };

  // Staggered Child Container for Scroll Fade Ups
  const staggerContainer: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.3, delayChildren: 0.1 }
    }
  };

  const fadeUpVariants: Variants = {
    hidden: { opacity: 0, y: 50 },
    show: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.8, ease: "easeOut" } 
    }
  };

  return (
    <div className="w-full flex flex-col bg-[#050505] overflow-hidden text-white">
      
      {/* ================= HERO SECTION (SEAMLESS UPDATE) ================= */}
      {/* h-full -> h-screen කර, content එක පල්ලෙහාට ගැනීමට pt-32 එකතු කර ඇත */}
      <section className="relative w-full h-screen flex flex-col items-center justify-center pt-32 pb-16 overflow-hidden">
        {/* Background Image - Seamless integration */}
        <div className="absolute inset-0 z-0 h-full w-full">
          <Image
            src="https://images.unsplash.com/photo-1594623930572-300a3011d9ae?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="Professional DJ Setup"
            fill
            className="object-cover opacity-40"
            priority
          />
          {/* Improved Gradient Overlay for seamless blending with Navbar and background */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-transparent to-[#050505] opacity-80"></div>
          {/* Subtle color ambient glows behind hero content */}
          <div className="absolute top-1/4 left-0 w-96 h-96 bg-[#39FF14]/10 blur-[120px] rounded-full pointer-events-none"></div>
          <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-[#B026FF]/10 blur-[120px] rounded-full pointer-events-none"></div>
        </div>

        {/* Hero Content - Existing animations, positioned correctly */}
        <div className="relative z-10 flex flex-col items-center text-center px-4 perspective-1000">
          <motion.div variants={containerVariants} initial="hidden" animate="show">
            <motion.h2 variants={textVariants} className="text-[#B026FF] text-xl md:text-3xl font-bold tracking-[0.3em] mb-4 uppercase drop-shadow-[0_0_15px_#B026FF]">
              Feel The Bass
            </motion.h2>
            
            <motion.h1 variants={textVariants} className="text-6xl md:text-8xl lg:text-9xl font-black leading-none uppercase tracking-tighter mb-8">
              <span className="block drop-shadow-[0_10px_20px_rgba(0,0,0,0.8)]">Own The</span>
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#39FF14] to-[#B026FF] drop-shadow-[0_0_30px_rgba(57,255,20,0.5)]">
                Night
              </span>
            </motion.h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.5, duration: 0.5 }}
            className="mt-8"
          >
            <Link href="/booking">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                animate={{
                  boxShadow: [
                    "0px 0px 0px 0px rgba(57,255,20,0.4)",
                    "0px 0px 30px 10px rgba(57,255,20,0.6)",
                    "0px 0px 0px 0px rgba(57,255,20,0.4)",
                  ],
                }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="px-10 py-4 bg-[#050505]/50 border-2 border-[#39FF14] text-[#39FF14] font-bold text-lg tracking-widest uppercase rounded-none backdrop-blur-md transition-all hover:bg-[#39FF14] hover:text-black"
              >
                Book For Events
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ================= ABOUT SECTION ================= */}
      <section className="relative w-full py-24 px-6 md:px-12 lg:px-24 flex flex-col md:flex-row items-center justify-between z-10 border-t border-white/5 bg-[#050505]">
        <motion.div 
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="md:w-1/2 mb-12 md:mb-0"
        >
          <h3 className="text-[#39FF14] text-sm font-bold tracking-[0.4em] uppercase mb-4">The Architect of Sound</h3>
          <h2 className="text-4xl md:text-5xl font-black mb-6 uppercase leading-tight">
            Elevating The <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#B026FF] to-[#39FF14]">Underground</span>
          </h2>
          <p className="text-gray-400 text-lg leading-relaxed max-w-lg">
            With over a decade of manipulating frequencies, DJ NEXUS blurs the line between deep techno and electrifying house. Every set is a journey, every drop is an earthquake. Get ready to experience sound in its purest, most energetic form.
          </p>
        </motion.div>

        <motion.div 
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="md:w-5/12 relative aspect-square w-full max-w-md group"
        >
          {/* Decorative Glowing Borders background */}
          <div className="absolute inset-0 border-2 border-[#B026FF] translate-x-4 translate-y-4 group-hover:translate-x-6 group-hover:translate-y-6 transition-transform duration-500 rounded-sm"></div>
          <div className="absolute inset-0 border-2 border-[#39FF14] -translate-x-4 -translate-y-4 group-hover:-translate-x-6 group-hover:-translate-y-6 transition-transform duration-500 rounded-sm"></div>
          
          <div className="relative w-full h-full overflow-hidden border border-white/10 bg-[#111] rounded-sm">
            {/* Valid DJ Performance Image from Unsplash */}
            <Image
              src="https://images.unsplash.com/photo-1541126274323-dbac58d14741?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              alt="DJ Performance Action Shot"
              fill
              className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
            />
          </div>
        </motion.div>
      </section>

      {/* ================= LATEST DROPS ================= */}
      <section className="relative w-full py-24 px-6 md:px-12 lg:px-24 bg-gradient-to-b from-[#050505] to-[#0a0a0a] z-10 border-t border-white/5">
        <motion.div 
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-7xl lg:text-8xl font-black uppercase tracking-tighter">
            Latest <span className="text-[#B026FF] drop-shadow-[0_0_20px_#B026FF]">Drops</span>
          </h2>
        </motion.div>

        {/* Redesigned Staggered Track Grid */}
        <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto px-4"
        >
          {/* Track 1 - Green Accent */}
          <TrackCard
              title="Neon Genesis"
              mixType="Original Mix"
              duration="06:45"
              colorAccent="green"
              imageUrl="https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?q=80&w=2070&auto=format&fit=crop"
          />

          {/* Track 2 - Updated Image & Purple Accent */}
          <TrackCard
              title="Midnight Pulse"
              mixType="Club Edit"
              duration="07:12"
              colorAccent="purple"
              imageUrl="https://images.unsplash.com/photo-1603048588665-791ca8aea617?q=80&w=2070&auto=format&fit=crop"
          />
        </motion.div>
        
        <div className="w-full flex justify-center mt-16">
           <Link href="/music" className="text-gray-400 hover:text-white uppercase tracking-[0.3em] text-sm border-b-2 border-transparent hover:border-[#39FF14] transition-all pb-2 drop-shadow-[0_0_5px_rgba(255,255,255,0.2)]">
              View All Music &rarr;
           </Link>
        </div>
      </section>

    </div>
  );
}