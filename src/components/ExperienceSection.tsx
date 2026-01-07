import { Briefcase, Calendar, MapPin, Award } from 'lucide-react';
import { useState } from 'react';
import { motion } from 'framer-motion';

export function ExperienceSection() {
  const [expandedCard, setExpandedCard] = useState<number | null>(null);

  const experiences = [
    {
      role: 'Teaching Practicum',
      organization: 'SMK Negeri 1 Tangerang Selatan',
      location: 'South Tangerang, Indonesia',
      period: 'Aug 2021 - Dec 2021',
      type: 'Internship',
      highlights: [
        'Taught basic electronic components, circuits, sensors, and amplifiers',
        'Developed interactive learning materials and lab experiments',
        'Delivered classroom instruction for vocational students'
      ],
      color: 'blue-600'
    },
    {
      role: 'Industrial Internship',
      organization: 'Radio Republik Indonesia (RRI)',
      location: 'Jakarta, Indonesia',
      period: 'Mar 2021 - Apr 2021',
      type: 'Internship',
      highlights: [
        'Assisted broadcasting technical operations and signal maintenance',
        'Supported transmission system stability and operational activities',
        'Performed routine maintenance tasks, extending the lifespan of transmissions'
      ],
      color: 'blue-500'
    },
    {
      role: 'Final Project',
      organization: 'Universitas Negeri Jakarta',
      location: 'Jakarta, Indonesia',
      period: 'Jan 2025 - Aug 2025',
      type: 'Research',
      highlights: [
        'Designed and developed an educational mobile simulation game for Electronics Circuit Application subject',
        'Implemented electronics system simulations and learning feedback features to improve student engagement',
        'Translated national vocational curriculum into interactive learning modules and assessment mechanics'
      ],
      color: 'slate-600'
    }
  ];

  return (
    <section id="experience" className="py-20 px-6 bg-white/50 relative">
      <div className="max-w-6xl mx-auto relative">
      {/* Timeline decoration */}
      <div className="absolute left-1/2 top-20 bottom-20 w-0.5 bg-gradient-to-b from-blue-200 via-blue-400 to-blue-200 hidden xl:block"></div>
      
        <div className="text-center mb-16">
          <h2 className="text-slate-900 mb-4">Experience & Journey</h2>
          <motion.div 
            className="w-20 h-1 bg-blue-600 mx-auto mb-6"
            initial={{ width: 0 }}
            whileInView={{ width: 80 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          ></motion.div>
          <p className="text-slate-600 max-w-2xl mx-auto text-lg">
            Hands-on experience in electronics engineering and education
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {experiences.map((exp, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.5 }}
              onClick={() => setExpandedCard(expandedCard === index ? null : index)}
              className={`bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-slate-100 group cursor-pointer ${
                expandedCard === index ? 'ring-2 ring-blue-500' : 'hover:-translate-y-1'
              }`}
            >
              <div className={`h-2 ${
                exp.color === 'blue-600' ? 'bg-blue-600' :
                exp.color === 'blue-500' ? 'bg-blue-500' :
                'bg-slate-600'
              }`}></div>
              
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <span className={`inline-block px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-xs mb-3 transition-colors ${
                      expandedCard === index ? 'bg-blue-600 text-white' : ''
                    }`}>
                      {exp.type}
                    </span>
                    <h3 className="text-slate-900 mb-1">{exp.role}</h3>
                    <p className="text-slate-700">{exp.organization}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-slate-500 text-sm mb-2">
                  <MapPin className="w-4 h-4" />
                  <span>{exp.location}</span>
                </div>

                <div className="flex items-center gap-2 text-slate-500 text-sm mb-4">
                  <Calendar className="w-4 h-4" />
                  <span>{exp.period}</span>
                </div>

                <div className={`border-t border-slate-100 pt-4 transition-all duration-300 ${
                  expandedCard === index ? 'opacity-100' : 'opacity-70'
                }`}>
                  <ul className="space-y-2">
                    {exp.highlights.map((highlight, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-slate-600 text-sm">
                        <Award className="w-4 h-4 mt-0.5 flex-shrink-0 text-blue-500" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}