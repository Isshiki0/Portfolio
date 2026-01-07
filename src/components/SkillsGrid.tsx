import { Cpu, Code, Wrench, Zap, BookOpen, Brain } from 'lucide-react';
import { useState } from 'react';
import { motion } from 'framer-motion';

export function SkillsGrid() {
  const [activeCategory, setActiveCategory] = useState<number | null>(null);

  const skillCategories = [
    {
      category: 'Electronics & Circuit Design',
      icon: Cpu,
      skills: ['Analog Circuits', 'Digital Electronics', 'PCB Design', 'Circuit Analysis'],
      gradient: 'from-blue-600 to-blue-700'
    },
    {
      category: 'Microcontrollers & Programming',
      icon: Code,
      skills: ['Arduino', 'ESP32', 'C/C++', 'Python', 'Embedded Systems'],
      gradient: 'from-blue-500 to-blue-600'
    },
    {
      category: 'Tools & Equipment',
      icon: Wrench,
      skills: ['Oscilloscope', 'Multimeter', 'Soldering', 'Proteus', 'Eagle CAD'],
      gradient: 'from-slate-600 to-slate-700'
    },
    {
      category: 'IoT & Automation',
      icon: Zap,
      skills: ['IoT Systems', 'Sensor Integration', 'Home Automation', 'MQTT Protocol'],
      gradient: 'from-blue-700 to-blue-800'
    },
    {
      category: 'Teaching & Education',
      icon: BookOpen,
      skills: ['Lesson Planning', 'Lab Instruction', 'Student Mentoring', 'Curriculum Development'],
      gradient: 'from-slate-500 to-slate-600'
    },
    {
      category: 'Soft Skills',
      icon: Brain,
      skills: ['Problem Solving', 'Team Collaboration', 'Communication', 'Project Management'],
      gradient: 'from-blue-800 to-slate-800'
    }
  ];

  return (
    <section id="skills" className="py-20 px-6 bg-gradient-to-br from-slate-50 to-blue-50/30 relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-slate-900 mb-4">Skills & Expertise</h2>
          <motion.div 
            className="w-20 h-1 bg-blue-600 mx-auto mb-6"
            initial={{ width: 0 }}
            whileInView={{ width: 80 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          ></motion.div>
          <p className="text-slate-600 max-w-2xl mx-auto text-lg">
            A diverse skill set combining technical expertise with teaching abilities
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
              onMouseEnter={() => setActiveCategory(index)}
              onMouseLeave={() => setActiveCategory(null)}
              className={`bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-300 border border-slate-100 ${
                activeCategory === index ? 'scale-105 border-blue-300' : ''
              }`}
            >
              <div className={`h-1 bg-gradient-to-r ${category.gradient} transition-all duration-300 ${
                activeCategory === index ? 'h-2' : ''
              }`}></div>
              <div className="p-6">
                <div className={`w-12 h-12 bg-gradient-to-br ${category.gradient} rounded-lg flex items-center justify-center mb-4 transition-all duration-300 ${
                  activeCategory === index ? 'scale-110 rotate-6' : ''
                }`}>
                  <category.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-slate-900 mb-4">{category.category}</h3>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, idx) => (
                    <span 
                      key={idx}
                      className={`px-3 py-1.5 bg-slate-50 text-slate-700 rounded-lg text-sm border transition-all duration-200 ${
                        activeCategory === index ? 'border-blue-400 bg-blue-50 scale-105' : 'border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}