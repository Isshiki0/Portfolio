export function Skills() {
  const skillCategories = [
    {
      category: 'Programming Languages',
      skills: ['JavaScript', 'TypeScript', 'Python', 'Java', 'C++', 'SQL']
    },
    {
      category: 'Web Technologies',
      skills: ['React', 'Node.js', 'HTML/CSS', 'REST APIs', 'Git']
    },
    {
      category: 'Tools & Platforms',
      skills: ['VS Code', 'GitHub', 'Docker', 'PostgreSQL', 'AWS Basics']
    },
    {
      category: 'Soft Skills',
      skills: ['Problem Solving', 'Team Collaboration', 'Communication', 'Time Management']
    }
  ];

  return (
    <section className="mb-10">
      <h2 className="text-slate-800 mb-4 pb-2 border-b border-gray-200">Skills</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {skillCategories.map((category, index) => (
          <div key={index}>
            <h3 className="text-slate-700 mb-2">{category.category}</h3>
            <div className="flex flex-wrap gap-2">
              {category.skills.map((skill, idx) => (
                <span 
                  key={idx}
                  className="px-3 py-1 bg-slate-100 text-slate-700 rounded text-sm"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
