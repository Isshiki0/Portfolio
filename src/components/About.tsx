import { BookOpen, Heart, Users, Target } from 'lucide-react';
import { useState } from 'react';

export function About() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const highlights = [
    {
      icon: BookOpen,
      title: 'Education-Focused',
      description: 'Electronics Engineering Education from UNJ'
    },
    {
      icon: Heart,
      title: 'Technology Enthusiast',
      description: 'Passionate about electronics and innovation'
    },
    {
      icon: Users,
      title: 'Team Player',
      description: 'Strong collaboration and communication skills'
    },
    {
      icon: Target,
      title: 'Goal-Oriented',
      description: 'Committed to continuous growth and learning'
    }
  ];

  return (
    <section id="about" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-slate-900 mb-4">About Me</h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto mb-6"></div>
          <p className="text-slate-600 max-w-3xl mx-auto text-lg">
            Recent graduate from Universitas Negeri Jakarta with a strong foundation in 
            electronics engineering, problem-solving, and technical innovation
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((item, index) => (
            <div 
              key={index}
              onMouseEnter={() => setHoveredCard(index)}
              onMouseLeave={() => setHoveredCard(null)}
              className={`bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-slate-100 cursor-pointer ${
                hoveredCard === index ? 'transform -translate-y-2' : ''
              }`}
            >
              <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 transition-all duration-300 ${
                hoveredCard === index ? 'bg-blue-600 scale-110' : 'bg-blue-50'
              }`}>
                <item.icon className={`w-6 h-6 transition-colors duration-300 ${
                  hoveredCard === index ? 'text-white' : 'text-blue-600'
                }`} />
              </div>
              <h3 className="text-slate-900 mb-2">{item.title}</h3>
              <p className="text-slate-600 text-sm">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}