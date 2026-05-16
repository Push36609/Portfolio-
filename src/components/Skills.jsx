import React from 'react';
import { motion } from 'framer-motion';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Programming',
      skills: ['JavaScript (ES6+)', 'TypeScript', 'Node.js', 'Express.js'],
    },
    {
      title: 'Frontend',
      skills: ['React.js', 'React Native', 'Tailwind CSS', 'HTML5/CSS3', 'Responsive Design'],
    },
    {
      title: 'Backend & DB',
      skills: ['MongoDB', 'MySQL', 'REST APIs', 'JWT', 'WebSocket'],
    },
    {
      title: 'Tools & Others',
      skills: ['Git/GitHub', 'Postman', 'Vercel', 'Netlify', 'AWS', 'Postman', 'Docker (Learning)'],
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
    },
  };

  return (
    <section id="skills" className="relative">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-black mb-6 text-[#e2e8f0]">Technical <span className="text-gradient">Proficiency</span></h2>
        <p className="text-[#94a3b8] max-w-2xl mx-auto text-lg leading-relaxed">
          A comprehensive toolkit of technologies I use to bring ideas to life across web and mobile platforms.
        </p>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {skillCategories.map((category, idx) => (
          <motion.div
            key={idx}
            variants={itemVariants}
            className="glass p-8 rounded-3xl glass-hover relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-24 h-24 bg-[#3b82f6]/5 rounded-full -mr-8 -mt-8 group-hover:bg-[#3b82f6]/10 transition-colors" />
            <h3 className="text-xl font-black mb-6 text-[#3b82f6] tracking-wider uppercase">{category.title}</h3>
            <div className="flex flex-wrap gap-2 relative z-10">
              {category.skills.map((skill, sIdx) => (
                <span
                  key={sIdx}
                  className="px-4 py-2 bg-[#0f172a]/50 rounded-xl text-sm text-[#94a3b8] border border-white/5 hover:border-[#3b82f6]/30 hover:text-[#e2e8f0] transition-all duration-300 font-bold"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>




  );
};

export default Skills;
