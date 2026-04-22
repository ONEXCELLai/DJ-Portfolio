"use client";

import { useState } from "react";
// මෙහි Variants අලුතින් import කර ඇත
import { motion, AnimatePresence, Variants } from "framer-motion";
import Image from "next/image";

export default function BookingPage() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    eventType: "",
    date: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call / Email sending delay
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 2000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormState({ ...formState, [e.target.name]: e.target.value });
  };

  // Animations සඳහා 'Variants' type එක යොදා ඇත
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.3 }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } }
  };

  return (
    <div className="min-h-screen w-full bg-[#050505] relative overflow-hidden flex items-center justify-center pt-24 pb-16 px-6">
      
      {/* Background Image & Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=2070&auto=format&fit=crop"
          alt="Nightclub Crowd"
          fill
          className="object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-[#050505]/90 to-transparent"></div>
      </div>

      {/* Ambient Neon Glows */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-[#39FF14]/10 blur-[120px] rounded-full pointer-events-none z-0"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#B026FF]/10 blur-[120px] rounded-full pointer-events-none z-0"></div>

      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-16 relative z-10">
        
        {/* Left Side: Info & Text */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col justify-center"
        >
          <h3 className="text-[#39FF14] text-sm font-bold tracking-[0.5em] uppercase mb-4 drop-shadow-[0_0_10px_rgba(57,255,20,0.5)]">
            Lock The Date
          </h3>
          <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter text-white mb-6 leading-none">
            Book <span className="text-[#B026FF] drop-shadow-[0_0_20px_#B026FF]">Nexus</span>
          </h1>
          <p className="text-gray-400 text-lg leading-relaxed mb-10 max-w-md">
            {/* මෙහි Let's වෙනුවට Let&apos;s යොදා ඇත */}
            Ready to elevate your event? Fill out the form with your event details, and our management team will get back to you within 24 hours. Let&apos;s make it a night to remember.
          </p>

          <div className="space-y-6">
            <div className="flex items-center gap-4 group">
              <div className="w-12 h-12 border border-white/10 flex items-center justify-center rounded-full group-hover:border-[#39FF14] group-hover:shadow-[0_0_15px_#39FF14] transition-all">
                <span className="text-white group-hover:text-[#39FF14]">✉</span>
              </div>
              <div>
                <p className="text-gray-500 text-xs tracking-widest uppercase">Direct Email</p>
                <p className="text-white font-bold tracking-wider">booking@djnexus.com</p>
              </div>
            </div>
            <div className="flex items-center gap-4 group">
              <div className="w-12 h-12 border border-white/10 flex items-center justify-center rounded-full group-hover:border-[#B026FF] group-hover:shadow-[0_0_15px_#B026FF] transition-all">
                <span className="text-white group-hover:text-[#B026FF]">☎</span>
              </div>
              <div>
                <p className="text-gray-500 text-xs tracking-widest uppercase">Management</p>
                <p className="text-white font-bold tracking-wider">+1 (555) 019-8372</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Side: The Booking Form */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="bg-[#0a0a0a]/80 backdrop-blur-xl border border-white/10 p-8 md:p-10 relative overflow-hidden"
        >
          {/* Top border glow */}
          <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#39FF14] to-transparent opacity-50"></div>

          <AnimatePresence mode="wait">
            {!isSubmitted ? (
              <motion.form 
                key="form"
                variants={containerVariants}
                initial="hidden"
                animate="show"
                exit={{ opacity: 0, x: 50 }}
                onSubmit={handleSubmit} 
                className="flex flex-col gap-6"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Name Input */}
                  <motion.div variants={itemVariants} className="flex flex-col gap-2">
                    <label className="text-xs text-gray-400 uppercase tracking-widest font-bold">Full Name</label>
                    <input 
                      type="text" required name="name" value={formState.name} onChange={handleChange}
                      className="w-full bg-[#111] border border-white/10 px-4 py-3 text-white focus:outline-none focus:border-[#39FF14] focus:shadow-[0_0_15px_rgba(57,255,20,0.2)] transition-all rounded-sm"
                      placeholder="John Doe"
                    />
                  </motion.div>

                  {/* Email Input */}
                  <motion.div variants={itemVariants} className="flex flex-col gap-2">
                    <label className="text-xs text-gray-400 uppercase tracking-widest font-bold">Email Address</label>
                    <input 
                      type="email" required name="email" value={formState.email} onChange={handleChange}
                      className="w-full bg-[#111] border border-white/10 px-4 py-3 text-white focus:outline-none focus:border-[#B026FF] focus:shadow-[0_0_15px_rgba(176,38,255,0.2)] transition-all rounded-sm"
                      placeholder="john@example.com"
                    />
                  </motion.div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Event Type Select */}
                  <motion.div variants={itemVariants} className="flex flex-col gap-2">
                    <label className="text-xs text-gray-400 uppercase tracking-widest font-bold">Event Type</label>
                    <select 
                      required name="eventType" value={formState.eventType} onChange={handleChange}
                      className="w-full bg-[#111] border border-white/10 px-4 py-3 text-white focus:outline-none focus:border-[#39FF14] focus:shadow-[0_0_15px_rgba(57,255,20,0.2)] transition-all rounded-sm appearance-none"
                    >
                      <option value="" disabled>Select Event</option>
                      <option value="Club Night">Club Night</option>
                      <option value="Festival">Festival</option>
                      <option value="Private Party">Private Party</option>
                      <option value="Corporate">Corporate Event</option>
                    </select>
                  </motion.div>

                  {/* Date Input */}
                  <motion.div variants={itemVariants} className="flex flex-col gap-2">
                    <label className="text-xs text-gray-400 uppercase tracking-widest font-bold">Event Date</label>
                    <input 
                      type="date" required name="date" value={formState.date} onChange={handleChange}
                      className="w-full bg-[#111] border border-white/10 px-4 py-3 text-white focus:outline-none focus:border-[#B026FF] focus:shadow-[0_0_15px_rgba(176,38,255,0.2)] transition-all rounded-sm [color-scheme:dark]"
                    />
                  </motion.div>
                </div>

                {/* Message Input */}
                <motion.div variants={itemVariants} className="flex flex-col gap-2">
                  <label className="text-xs text-gray-400 uppercase tracking-widest font-bold">Additional Details</label>
                  <textarea 
                    required name="message" rows={4} value={formState.message} onChange={handleChange}
                    className="w-full bg-[#111] border border-white/10 px-4 py-3 text-white focus:outline-none focus:border-[#39FF14] focus:shadow-[0_0_15px_rgba(57,255,20,0.2)] transition-all rounded-sm resize-none"
                    placeholder="Tell us about the venue, expected crowd, and vibe..."
                  ></textarea>
                </motion.div>

                {/* Submit Button */}
                <motion.div variants={itemVariants} className="mt-4">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    disabled={isSubmitting}
                    className="w-full py-4 bg-transparent border-2 border-[#39FF14] text-[#39FF14] font-bold tracking-[0.2em] uppercase transition-all hover:bg-[#39FF14] hover:text-black hover:shadow-[0_0_20px_rgba(57,255,20,0.5)] flex justify-center items-center rounded-sm"
                  >
                    {isSubmitting ? (
                      <motion.div 
                        animate={{ rotate: 360 }} 
                        transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                        className="w-6 h-6 border-2 border-current border-t-transparent rounded-full"
                      />
                    ) : (
                      "Send Request"
                    )}
                  </motion.button>
                </motion.div>

              </motion.form>
            ) : (
              /* Success Message Animation */
              <motion.div 
                key="success"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full min-h-[400px] flex flex-col items-center justify-center text-center"
              >
                <motion.div 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
                  className="w-24 h-24 rounded-full border-4 border-[#39FF14] flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(57,255,20,0.4)] text-[#39FF14] text-4xl"
                >
                  ✓
                </motion.div>
                <h3 className="text-3xl font-black text-white uppercase tracking-wider mb-2">Request Sent</h3>
                <p className="text-gray-400 mb-8 max-w-xs">
                  {/* මෙහි We've වෙනුවට We&apos;ve යොදා ඇත */}
                  We&apos;ve received your inquiry. Our management team will contact you shortly.
                </p>
                <button 
                  onClick={() => setIsSubmitted(false)}
                  className="text-xs text-white border-b border-white/30 pb-1 hover:text-[#39FF14] hover:border-[#39FF14] transition-colors uppercase tracking-widest"
                >
                  Make Another Request
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
        
      </div>
    </div>
  );
}