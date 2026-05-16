import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, ExternalLink } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

const Contact = () => {
  return (
    <section id="contact" className="relative">
      <div className="grid lg:grid-cols-2 gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-5xl font-black mb-8 text-[#e2e8f0]">Let's <span className="text-gradient">Connect</span></h2>
          <p className="text-[#94a3b8] text-lg mb-12 leading-relaxed">
            Have a project in mind or looking to hire a dedicated developer? 
            I'm always open to discussing new opportunities and challenges.
          </p>

          <div className="space-y-8">
            <div className="flex items-center gap-6 group">
              <div className="p-4 glass rounded-3xl group-hover:bg-[#3b82f6]/10 transition-all duration-300">
                <Mail className="text-[#3b82f6]" size={28} />
              </div>
              <div>
                <p className="text-xs text-[#94a3b8] uppercase tracking-widest font-black mb-1">Email</p>
                <a href="mailto:ppal36609@gmail.com" className="text-xl font-black text-[#e2e8f0] hover:text-[#3b82f6] transition-colors">ppal36609@gmail.com</a>
              </div>
            </div>

            <div className="flex items-center gap-6 group">
              <div className="p-4 glass rounded-3xl group-hover:bg-[#06b6d4]/10 transition-all duration-300">
                <Phone className="text-[#06b6d4]" size={28} />
              </div>
              <div>
                <p className="text-xs text-[#94a3b8] uppercase tracking-widest font-black mb-1">Phone</p>
                <a href="tel:+916394619776" className="text-xl font-black text-[#e2e8f0] hover:text-[#06b6d4] transition-colors">+91 6394619776</a>
              </div>
            </div>

            <div className="flex items-center gap-6 group">
              <div className="p-4 glass rounded-3xl group-hover:bg-[#3b82f6]/10 transition-all duration-300">
                <MapPin className="text-[#3b82f6]" size={28} />
              </div>
              <div>
                <p className="text-xs text-[#94a3b8] uppercase tracking-widest font-black mb-1">Location</p>
                <p className="text-xl font-black text-[#e2e8f0]">New Delhi, India</p>
              </div>
            </div>
          </div>

          <div className="mt-16 flex gap-6">
            <a href="https://github.com/Push36609" target="_blank" rel="noreferrer" className="p-5 glass rounded-3xl text-[#94a3b8] hover:text-[#3b82f6] hover:scale-110 transition-all duration-300">
                <FaGithub size={32} />
            </a>
            <a href="https://linkedin.com/in/pushpendra-pal-b36ab5352" target="_blank" rel="noreferrer" className="p-5 glass rounded-3xl text-[#94a3b8] hover:text-[#06b6d4] hover:scale-110 transition-all duration-300">
                <FaLinkedin size={32} />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="glass p-10 md:p-14 rounded-[50px] relative overflow-hidden shadow-2xl"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#3b82f6]/5 rounded-full -mr-32 -mt-32 blur-3xl" />
          <form className="space-y-8 relative z-10" onSubmit={(e) => e.preventDefault()}>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <label className="text-xs font-black text-[#94a3b8] ml-2 uppercase tracking-widest">Name</label>
                <input type="text" placeholder="Name" className="w-full bg-[#0f172a]/30 border border-white/5 rounded-2xl px-7 py-5 text-[#e2e8f0] focus:outline-none focus:border-[#3b82f6]/50 focus:bg-[#0f172a]/50 transition-all placeholder:text-[#94a3b8]/50 font-bold" />
              </div>
              <div className="space-y-3">
                <label className="text-xs font-black text-[#94a3b8] ml-2 uppercase tracking-widest">Email</label>
                <input type="email" placeholder="Email" className="w-full bg-[#0f172a]/30 border border-white/5 rounded-2xl px-7 py-5 text-[#e2e8f0] focus:outline-none focus:border-[#3b82f6]/50 focus:bg-[#0f172a]/50 transition-all placeholder:text-[#94a3b8]/50 font-bold" />
              </div>
            </div>
            <div className="space-y-3">
              <label className="text-xs font-black text-[#94a3b8] ml-2 uppercase tracking-widest">Message</label>
              <textarea rows="5" placeholder="How can I help you?" className="w-full bg-[#0f172a]/30 border border-white/5 rounded-2xl px-7 py-5 text-[#e2e8f0] focus:outline-none focus:border-[#3b82f6]/50 focus:bg-[#0f172a]/50 transition-all resize-none placeholder:text-[#94a3b8]/50 font-bold"></textarea>
            </div>
            <button className="w-full py-6 bg-[#3b82f6] rounded-2xl font-black text-white flex items-center justify-center gap-4 hover:scale-[1.02] active:scale-[0.98] transition-all shadow-xl shadow-blue-500/10 uppercase tracking-widest text-sm hover:bg-[#2563eb]">
              Send Message <Send size={22} />
            </button>
          </form>
        </motion.div>
      </div>
    </section>




  );
};

export default Contact;
