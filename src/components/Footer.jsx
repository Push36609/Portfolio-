import logo from '../assets/logo.png';

const Footer = () => {
  return (
    <footer className="py-16 border-t border-white/5 bg-[#0f172a]">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-10">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <img src={logo} alt="Pushpendra Pal" className="w-8 h-8 object-contain rounded-lg shadow-lg shadow-blue-500/10" />
            <span className="text-lg font-black text-[#e2e8f0] tracking-tight">Pushpendra<span className="text-[#3b82f6]">.</span></span>
          </div>

          <p className="text-[#94a3b8] text-sm font-bold uppercase tracking-widest">Pushpendra Pal © {new Date().getFullYear()}</p>
        </div>
        
        <div className="flex gap-10">
          <a href="#home" className="text-xs font-black text-[#94a3b8] hover:text-[#3b82f6] transition-colors uppercase tracking-widest">Home</a>
          <a href="#about" className="text-xs font-black text-[#94a3b8] hover:text-[#3b82f6] transition-colors uppercase tracking-widest">About</a>
          <a href="#projects" className="text-xs font-black text-[#94a3b8] hover:text-[#3b82f6] transition-colors uppercase tracking-widest">Projects</a>
          <a href="#contact" className="text-xs font-black text-[#94a3b8] hover:text-[#3b82f6] transition-colors uppercase tracking-widest">Contact</a>
        </div>

        <div className="text-[#94a3b8] text-[10px] text-center md:text-right font-black uppercase tracking-[0.3em] leading-relaxed">
          Built with React & Framer Motion.
          <br />
          Precision Engineering.
        </div>
      </div>
    </footer>



  );
};

export default Footer;
