import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      company: 'Jawaharlal Nehru University',
      role: 'Full Stack Developer',
      period: 'Aug 2025 - Jan 2026',
      desc: [
        'Contributing to research-based web applications including HealthAI.',
        'Developed backend APIs using Node.js and Express.js, handling datasets and core application logic.',
        'Built responsive frontend interfaces with React.js and Tailwind CSS for cross-device usability.',
        'Enhanced performance by optimizing API responses and database queries.',
      ],
    },
    {
      company: 'Examirror.in',
      role: 'Full Stack Developer',
      period: 'Feb 2025 - Jul 2025',
      desc: [
        'Contributing to an LMS for digital education.',
        'Developed and enhanced frontend features using React.js, JavaScript, and Tailwind CSS.',
        'Integrated frontend with backend APIs and improved UI/UX for learning modules and dashboards.',
        'Assisted in debugging, testing, and optimizing overall platform performance.',
      ],
    },
  ];

  return (
    <section id="experience" className="relative">
      <div className="flex items-center gap-6 mb-16">
        <div className="p-4 bg-[#3b82f6]/10 rounded-2xl border border-blue-500/10">
          <Briefcase className="text-[#3b82f6]" size={32} />
        </div>
        <h2 className="text-3xl md:text-5xl font-black text-[#e2e8f0]">Work <span className="text-gradient">Experience</span></h2>
      </div>

      <div className="space-y-12">
        {experiences.map((exp, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.2 }}
            className="relative pl-10 md:pl-0"
          >
            {/* Timeline Line */}
            <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-gradient-to-b from-[#3b82f6]/50 to-transparent md:hidden" />
            
            <div className="glass p-8 md:p-10 rounded-[40px] relative overflow-hidden group glass-hover">
              <div className="absolute top-0 right-0 p-12 opacity-5 group-hover:opacity-10 transition-opacity">
                <Briefcase size={160} className="text-[#3b82f6]" />
              </div>
              
              <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-6 mb-10">
                <div>
                  <h3 className="text-2xl md:text-3xl font-black text-[#e2e8f0] mb-2 tracking-tight">{exp.role}</h3>
                  <div className="flex items-center gap-3">
                    <span className="text-[#3b82f6] font-bold text-lg tracking-wider">{exp.company}</span>
                    <span className="w-1 h-1 rounded-full bg-slate-700" />
                    <span className="text-[#94a3b8] font-bold uppercase text-xs tracking-widest">{exp.period}</span>
                  </div>
                </div>
                <div className="px-5 py-2 glass rounded-2xl text-[10px] font-black text-[#3b82f6] border border-blue-500/10 uppercase tracking-widest bg-blue-500/5 shadow-sm">
                  Full Time
                </div>
              </div>
              
              <ul className="space-y-4 max-w-4xl">
                {exp.desc.map((item, iIdx) => (
                  <li key={iIdx} className="flex items-start gap-4 text-[#94a3b8] leading-relaxed text-lg">
                    <span className="mt-2.5 w-2 h-2 rounded-full bg-[#3b82f6] shrink-0 shadow-lg shadow-blue-500/10" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </section>




  );
};

export default Experience;
