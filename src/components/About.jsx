import React from 'react';
import { motion } from 'framer-motion';
import { User, Code2, Globe, Rocket } from 'lucide-react';
import laptop from '../assets/laptop.jpeg';

const About = () => {
  const highlights = [
    { icon: <Code2 className="text-indigo-400" />, title: 'Full Stack', desc: 'React, Node.js, Express' },
    { icon: <Globe className="text-sky-400" />, title: 'Mobile Dev', desc: 'React Native & Expo' },
    { icon: <Rocket className="text-violet-400" />, title: 'Scalability', desc: 'Efficient API & DB Design' },
    { icon: <User className="text-emerald-400" />, title: 'Collaborative', desc: 'Team Player & Fast Learner' },
  ];

  return (
    <section id="about" className="relative">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-5xl font-black mb-8 text-[#e2e8f0]">
            About <span className="text-gradient">Me</span>
          </h2>
          <p className="text-[#94a3b8] leading-relaxed mb-6 text-lg">
            I am a dedicated Full Stack & React Native Developer with hands-on experience in building scalable web and mobile applications.
            My journey includes developing user-focused platforms at prestigious institutions like Jawaharlal Nehru University (JNU)
            and innovative startups like Examirror.
          </p>
          <p className="text-[#94a3b8]/80 leading-relaxed mb-10">
            I specialize in the MERN stack and cross-platform mobile development, always striving to deliver high-performance
            applications with clean architecture and intuitive UI/UX. I am passionate about learning new technologies
            and solving complex problems through code.
          </p>

          <div className="grid grid-cols-2 gap-4">
            {highlights.map((item, index) => (
              <div key={index} className="p-4 glass rounded-2xl flex items-start gap-4 glass-hover">
                <div className="p-2 bg-[#3b82f6]/10 rounded-lg">{item.icon}</div>
                <div>
                  <h3 className="font-bold text-[#e2e8f0] text-sm">{item.title}</h3>
                  <p className="text-xs text-[#94a3b8]">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative group"
        >
          <div className="absolute -inset-1 bg-gradient-to-r from-[#3b82f6] to-[#06b6d4] rounded-3xl blur opacity-10 group-hover:opacity-20 transition duration-1000"></div>
          <div className="relative glass rounded-3xl p-8 aspect-square flex flex-col justify-center items-center text-center overflow-hidden">
            <div className="w-56 h-56 bg-gradient-to-br from-[#3b82f6]/5 to-[#06b6d4]/5 rounded-full flex items-center justify-center mb-6 relative">
              <div className="absolute inset-0 bg-[#3b82f6]/5 animate-pulse rounded-full" />
              <img src={laptop} alt="profile" className="w-full h-full object-cover rounded-full" />
            </div>
            <h3 className="text-2xl font-black mb-2 text-[#e2e8f0]">BCA Graduate</h3>
            <p className="text-[#94a3b8]">Guru Gobind Singh Indraprastha University</p>
            <div className="mt-8 flex gap-3">
              <span className="px-4 py-1.5 bg-[#3b82f6]/10 text-[#3b82f6] text-xs rounded-full border border-blue-500/20 font-bold uppercase tracking-wider">TypeScript</span>
              <span className="px-4 py-1.5 bg-cyan-500/10 text-cyan-400 text-xs rounded-full border border-cyan-500/20 font-bold uppercase tracking-wider">React Native</span>
            </div>
          </div>
        </motion.div>




      </div>
    </section>
  );
};

export default About;
