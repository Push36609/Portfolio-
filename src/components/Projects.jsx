import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Smartphone, Globe } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

const Projects = () => {
  const projects = [
    {
      title: 'SmartExpense',
      type: 'Mobile Application',
      tech: ['React Native', 'Expo', 'Node.js', 'MongoDB'],
      desc: 'AI-powered expense tracker with natural language parsing and interactive financial charts.',
      link: '#',
      icon: <Smartphone className="text-indigo-400" />,
    },
    {
      title: 'FoodGram',
      type: 'Food Delivery App',
      tech: ['React Native', 'Expo Router', 'NativeWind', 'Appwrite'],
      desc: 'Feature-rich food delivery platform with real-time cart and dynamic restaurant menus.',
      link: '#',
      icon: <Smartphone className="text-blue-400" />,
    },
    {
      title: 'HealthAI',
      type: 'JNU Health Lab Website',
      tech: ['React.js', 'Node.js', 'Tailwind CSS'],
      desc: 'Healthcare innovation platform for JNU Health Lab, focusing on AI-based medical research.',
      link: 'https://healthai.org.in',
      icon: <Globe className="text-pink-400" />,
    },
    {
      title: 'CareerCoffee',
      type: 'Career Guidance Web App',
      tech: ['React.js', 'Node.js', 'MySQL', 'Tailwind CSS'],
      desc: 'A full-stack career guidance platform helping users explore career paths and resources.',
      link: 'https://careercoffee.in',
      icon: <Globe className="text-cyan-400" />,
    },
    {
      title: 'ITHUBZONE',
      type: 'E-commerce Platform',
      tech: ['React.js', 'Node.js', 'MySQL', 'Tailwind CSS'],
      desc: 'Comprehensive platform for electronic hardware products and installation services.',
      link: 'https://ithubzone.in',
      icon: <Globe className="text-green-400" />,
    },
    {
      title: 'FlavorBites',
      type: 'Food Exploration Web App',
      tech: ['React.js', 'Tailwind CSS', 'API Integration'],
      desc: 'A modern recipe and food discovery platform with an intuitive interface.',
      link: 'https://flavorbites.in',
      icon: <Globe className="text-orange-400" />,
    },
    {
      title: 'Examirror',
      type: 'Learning Management System',
      tech: ['React.js', 'JavaScript', 'Node.js'],
      desc: 'Educational platform for online learning and assessment management.',
      link: 'https://examirror.in',
      icon: <Globe className="text-indigo-400" />,
    },
    {
      title: 'AIC JNU',
      type: 'Incubation Centre Website',
      tech: ['React.js', 'Responsive Design'],
      desc: 'Official platform for the JNU Incubation Centre, fostering innovation and startups.',
      link: 'https://aicjnufi.org',
      icon: <Globe className="text-emerald-400" />,
    },
  ];


  return (
    <section id="projects" className="relative">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-black mb-6 text-[#e2e8f0]">Featured <span className="text-gradient">Projects</span></h2>
        <p className="text-[#94a3b8] max-w-2xl mx-auto text-lg leading-relaxed">
          A selection of my recent works across mobile and web platforms, 
          focusing on user experience and technical excellence.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="group glass rounded-[40px] p-8 glass-hover relative overflow-hidden"
          >
            <div className="flex justify-between items-start mb-8">
              <div className="p-4 bg-[#3b82f6]/10 rounded-3xl group-hover:bg-[#3b82f6]/20 transition-colors">
                {project.icon}
              </div>
              <div className="flex gap-3">
                <a href="https://github.com/Push36609" className="p-3 glass rounded-2xl text-[#94a3b8] hover:text-[#3b82f6] transition-all hover:scale-110">
                  <FaGithub size={20} />
                </a>
                <a href={project.link} className="p-3 glass rounded-2xl text-[#94a3b8] hover:text-[#3b82f6] transition-all hover:scale-110">
                  <ExternalLink size={20} />
                </a>
              </div>
            </div>

            <div className="mb-6">
              <h3 className="text-2xl font-black text-[#e2e8f0] mb-2 group-hover:text-[#3b82f6] transition-colors">{project.title}</h3>
              <p className="text-[#06b6d4] font-black text-xs mb-4 uppercase tracking-widest">{project.type}</p>
              <p className="text-[#94a3b8] leading-relaxed text-sm mb-6">
                {project.desc}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {project.tech.map((tag, tIdx) => (
                <span key={tIdx} className="px-3 py-1.5 bg-[#0f172a]/50 text-[#94a3b8] text-[10px] rounded-xl font-bold border border-white/5 group-hover:border-[#3b82f6]/30 group-hover:text-[#e2e8f0] transition-all">
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>


  );
};

export default Projects;
