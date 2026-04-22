"use client";

import { motion, Variants } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

export default function AboutPage() {
  // Animation Variants
  const fadeUpVariants: Variants = {
    hidden: { opacity: 0, y: 50 },
    show: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.8, ease: "easeOut" } 
    }
  };

  const staggerContainer: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.1 }
    }
  };

  // Gallery Images List
  const galleryImages = [
    "https://images.unsplash.com/photo-1545128485-c400e7702796?q=80&w=2070&auto=format&fit=cro", // Crowd hands
    "https://images.unsplash.com/photo-1618409698966-6caa2b95733a?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", // DJ Equipment
    "https://images.unsplash.com/photo-1504509546545-e000b4a62425?q=80&w=2070&auto=format&fit=cro", // Wide club shot
    "https://images.unsplash.com/photo-1598387181032-a3103a2db5b3?q=80&w=2076&auto=format&fit=crop", // Dark DJ booth
  ];

  return (
    <div className="w-full flex flex-col bg-[#050505] overflow-hidden text-white">
      
      {/* ================= HERO SECTION ================= */}
      <section className="relative w-full h-[70vh] flex flex-col items-center justify-center pt-20 overflow-hidden">
        <div className="absolute inset-0 z-0 h-full w-full">
          <Image
            src="https://images.unsplash.com/photo-1574169208507-84376144848b?q=80&w=2079&auto=format&fit=crop"
            alt="DJ Nexus Stage"
            fill
            className="object-cover opacity-30"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-[#050505]/50 to-[#050505]"></div>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative z-10 text-center px-4"
        >
          <h3 className="text-[#39FF14] text-sm font-bold tracking-[0.5em] uppercase mb-4 drop-shadow-[0_0_10px_rgba(57,255,20,0.5)]">
            Behind The Decks
          </h3>
          <h1 className="text-5xl md:text-8xl font-black uppercase tracking-tighter text-white mb-6">
            The Story of <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#B026FF] to-[#39FF14] drop-shadow-[0_0_20px_#B026FF]">Nexus</span>
          </h1>
        </motion.div>
      </section>

      {/* ================= THE BIOGRAPHY SECTION ================= */}
      <section className="relative w-full py-24 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Bio Image with Neon Frame */}
          <motion.div 
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            className="relative aspect-[4/5] w-full group"
          >
            <div className="absolute inset-0 border-2 border-[#39FF14] translate-x-6 translate-y-6 group-hover:translate-x-8 group-hover:translate-y-8 transition-transform duration-500 rounded-sm z-0"></div>
            <div className="absolute inset-0 border-2 border-[#B026FF] -translate-x-6 -translate-y-6 group-hover:-translate-x-8 group-hover:-translate-y-8 transition-transform duration-500 rounded-sm z-0"></div>
            
            <div className="relative z-10 w-full h-full overflow-hidden border border-white/10 bg-[#111] rounded-sm">
              <Image
                src="https://images.unsplash.com/photo-1599423424751-54e0c1187a02?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                alt="DJ mixing in the studio"
                fill
                className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
              />
            </div>
          </motion.div>

          {/* Bio Text Content */}
          <motion.div 
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            className="flex flex-col justify-center"
          >
            <h2 className="text-4xl font-black uppercase tracking-wider mb-8 border-b border-white/10 pb-4">
              Born in the <span className="text-[#B026FF]">Underground</span>
            </h2>
            <div className="space-y-6 text-gray-400 text-lg leading-relaxed">
              <p>
                What started as a mild obsession with synthesizers in a dimly lit basement has evolved into a full-blown sonic movement. DJ NEXUS doesn&apos;t just play tracks; he architects experiences.
              </p>
              <p>
                Drawing heavy inspiration from the gritty warehouse raves of Berlin and the pulsating energy of Detroit techno, the Nexus sound is an aggressive yet melodic blend of heavy basslines, ethereal synths, and driving rhythms. 
              </p>
              <p className="text-white border-l-4 border-[#39FF14] pl-6 italic font-medium">
                     &quot;Music isn&apos;t just heard; it&apos;s felt in the chest. My goal is to make the crowd forget the outside world for just a few hours.&quot;
              </p>
              <p>
                Today, performing at some of the most prestigious underground clubs and festivals globally, NEXUS continues to push the boundaries of electronic dance music.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ================= THE NUMBERS (STATS) ================= */}
      <section className="w-full py-16 bg-[#0a0a0a] border-y border-white/5 relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center"
          >
            {[
              { number: "10+", label: "Years Active", color: "#39FF14" },
              { number: "500+", label: "Shows Played", color: "#B026FF" },
              { number: "25", label: "Countries Toured", color: "#39FF14" },
              { number: "5M+", label: "Global Streams", color: "#B026FF" },
            ].map((stat, i) => (
              <motion.div key={i} variants={fadeUpVariants} className="flex flex-col items-center">
                <h3 className="text-5xl font-black mb-2" style={{ color: stat.color, textShadow: `0 0 15px ${stat.color}50` }}>
                  {stat.number}
                </h3>
                <p className="text-gray-500 uppercase tracking-[0.2em] text-xs font-bold">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ================= VIBE GALLERY ================= */}
      <section className="relative w-full py-24 px-6 md:px-12 lg:px-24 z-10">
        <motion.div 
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter">
            The <span className="text-[#39FF14] drop-shadow-[0_0_15px_#39FF14]">Vibe</span>
          </h2>
          <p className="text-gray-500 uppercase tracking-widest mt-4 text-sm">Moments captured in the chaos</p>
        </motion.div>

        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto"
        >
          {galleryImages.map((src, index) => (
            <motion.div 
              key={index}
              variants={fadeUpVariants}
              whileHover={{ scale: 1.02 }}
              className={`relative overflow-hidden rounded-sm border border-white/10 group ${index === 0 || index === 3 ? "aspect-video" : "aspect-square"}`}
            >
              <Image
                src={src}
                alt={`Gallery Image ${index + 1}`}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110 opacity-70 group-hover:opacity-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </motion.div>
          ))}
        </motion.div>
        
        {/* Call to action at the bottom */}
        <div className="w-full flex justify-center mt-20">
           <Link href="/booking">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-4 border-2 border-[#B026FF] text-[#B026FF] font-bold text-lg tracking-widest uppercase rounded-sm transition-all hover:bg-[#B026FF] hover:text-white hover:shadow-[0_0_20px_#B026FF]"
            >
              Book For Your City
            </motion.button>
           </Link>
        </div>
      </section>

    </div>
  );
}