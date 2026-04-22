"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

// --- Music Data Array ---
const tracks = [
  { id: 1, title: "Neon Genesis", category: "Originals", duration: "06:45", image: "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?q=80&w=2070&auto=format&fit=crop", color: "#39FF14" },
  { id: 2, title: "Midnight Pulse", category: "Remixes", duration: "07:12", image: "https://images.unsplash.com/photo-1603048588665-791ca8aea617?q=80&w=2070&auto=format&fit=crop", color: "#B026FF" },
  { id: 3, title: "Acid Rain", category: "Originals", duration: "05:55", image: "https://images.unsplash.com/photo-1660211934853-e33d8a02201d?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", color: "#39FF14" },
  { id: 4, title: "Dark Matter", category: "Live Sets", duration: "1:20:00", image: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=2070&auto=format&fit=crop", color: "#B026FF" },
  { id: 5, title: "Cyber Funk", category: "Remixes", duration: "04:30", image: "https://images.unsplash.com/photo-1598387181032-a3103a2db5b3?q=80&w=2076&auto=format&fit=crop", color: "#39FF14" },
  { id: 6, title: "Underground Echo", category: "Originals", duration: "08:15", image: "https://images.unsplash.com/photo-1693434998054-2784e49ca563?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", color: "#B026FF" },
];

const categories = ["All", "Originals", "Remixes", "Live Sets"];

export default function MusicPage() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredTracks = activeFilter === "All" 
    ? tracks 
    : tracks.filter(track => track.category === activeFilter);

  return (
    <div className="min-h-screen w-full bg-[#050505] flex flex-col items-center pt-12 pb-24 px-6 md:px-12 relative overflow-hidden">
      
      {/* Background Ambient Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-[#B026FF]/10 blur-[150px] rounded-full pointer-events-none"></div>

      {/* Page Header */}
      <motion.div 
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="text-center z-10 mb-16 mt-10"
      >
        <h3 className="text-[#39FF14] text-sm font-bold tracking-[0.5em] uppercase mb-4">The Vault</h3>
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-black uppercase tracking-tighter text-white drop-shadow-[0_0_20px_rgba(255,255,255,0.1)]">
          Sound <span className="text-transparent bg-clip-text bg-linear-to-r from-[#39FF14] to-[#B026FF]">Arsenal</span>
        </h1>
      </motion.div>

      {/* Filter Tabs */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.8 }}
        className="flex flex-wrap justify-center gap-4 md:gap-8 z-10 mb-16"
      >
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveFilter(cat)}
            className="relative px-6 py-2 text-sm font-bold tracking-[0.2em] uppercase transition-colors"
          >
            <span className={`relative z-10 ${activeFilter === cat ? "text-black" : "text-gray-400 hover:text-white"}`}>
              {cat}
            </span>
            {/* Active Tab Neon Background Animation */}
            {activeFilter === cat && (
              <motion.div
                layoutId="activeTab"
                className="absolute inset-0 bg-[#39FF14] rounded-sm shadow-[0_0_15px_#39FF14]"
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
              />
            )}
          </button>
        ))}
      </motion.div>

      {/* Tracks Grid */}
      <motion.div 
        layout
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-7xl z-10"
      >
        <AnimatePresence mode="popLayout">
          {filteredTracks.map((track) => (
            <motion.div
              layout
              key={track.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.4, type: "spring" }}
              className="group relative aspect-square bg-[#111] border border-white/5 overflow-hidden rounded-sm cursor-pointer"
              style={{ '--accent': track.color } as React.CSSProperties}
            >
              {/* Image Background */}
              <Image
                src={track.image}
                alt={track.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110 opacity-70 group-hover:opacity-40"
              />

              {/* Hover Borders */}
              <div className="absolute inset-4 border border-transparent group-hover:border-[var(--accent)] transition-colors duration-500 z-20"></div>

              {/* Center Play Icon & Audio Visualizer (Shows on Hover) */}
              <div className="absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-30">
                <div className="w-16 h-16 rounded-full border-2 border-[var(--accent)] flex items-center justify-center bg-black/50 shadow-[0_0_20px_var(--accent)] mb-4">
                  <div className="w-0 h-0 border-y-8 border-y-transparent border-l-[12px] border-l-[var(--accent)] ml-1"></div>
                </div>
                
                {/* Animated EQ Bars */}
                <div className="flex gap-1 items-end h-8">
                  {[...Array(5)].map((_, i) => (
                    <motion.div
                      key={i}
                      animate={{ height: ["20%", "100%", "40%", "80%", "20%"] }}
                      transition={{ duration: 1.5, repeat: Infinity, ease: "linear", delay: i * 0.1 }}
                      className="w-1.5 bg-[var(--accent)] rounded-t-sm"
                      style={{ height: "20%" }}
                    />
                  ))}
                </div>
              </div>

              {/* Track Info (Bottom Left) */}
              <div className="absolute bottom-6 left-6 right-6 z-20 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                <h3 className="text-2xl font-black text-white uppercase tracking-wider mb-1 drop-shadow-md">
                  {track.title}
                </h3>
                <div className="flex justify-between items-center text-xs font-bold tracking-widest uppercase">
                  <span className="text-[var(--accent)]">{track.category}</span>
                  <span className="text-gray-400">{track.duration}</span>
                </div>
              </div>
              
              {/* Bottom Gradient for text readability */}
              <div className="absolute bottom-0 left-0 w-full h-1/2 bg-linear-to-t from-black/90 to-transparent z-10"></div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

    </div>
  );
}