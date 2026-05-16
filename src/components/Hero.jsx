import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex flex-col justify-center rounded-2xl shadow-lg shadow-blue-400/20 relative overflow-hidden">
      {/* Background Blobs */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-blue-500 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute bottom-1/4 -right-20 w-[500px] h-[500px] bg-sky-500/10 rounded-full blur-[150px] animate-pulse" />


      <div className="z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-[#1E293B]/50 backdrop-blur-md border border-white/5 mb-8">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#3b82f6] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#3b82f6]"></span>
            </span>
            <span className="text-white font-bold tracking-widest uppercase text-[10px]">
              Available for new opportunities
            </span>
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-black mb-8 leading-[1.1] tracking-tight text-[#e2e8f0]">
            Hi, I'm <span className="text-gradient">Pushpendra</span>
            <br />
            Full Stack Developer
          </h1>


          <p className="text-[#94a3b8] text-lg md:text-xl max-w-2xl mb-10 leading-relaxed">
            I build scalable web and mobile applications with a focus on clean code,
            performance, and exceptional user experiences. Currently crafting digital
            solutions at <span className="text-[#06b6d4] font-bold">Examirror</span>.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4">
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-[#3b82f6] rounded-2xl font-bold text-white flex items-center gap-2 shadow-lg shadow-blue-500/10 transition-all hover:bg-[#2563eb]"
            >
              View My Work <ArrowRight size={20} />
            </motion.a>

          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <div className="w-[1px] h-12 bg-gradient-to-b from-purple-500 to-transparent" />
        <span className="text-xs text-gray-500 uppercase tracking-widest">Scroll</span>
      </motion.div>
    </section>
  );
};

export default Hero;
