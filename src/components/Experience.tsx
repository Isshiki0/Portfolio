export function Experience() {
  const experiences = [
    {
      title: 'Software Development Intern',
      company: 'Tech Solutions Inc.',
      period: 'June 2024 - August 2024',
      responsibilities: [
        'Developed and maintained web applications using React and Node.js',
        'Collaborated with cross-functional teams to implement new features',
        'Participated in code reviews and agile development processes',
        'Improved application performance by optimizing database queries'
      ]
    },
    {
      title: 'Research Assistant',
      company: 'University of Technology',
      period: 'January 2024 - May 2024',
      responsibilities: [
        'Assisted in machine learning research projects',
        'Conducted data analysis and visualization using Python',
        'Contributed to research papers and presentations',
        'Maintained documentation and research databases'
      ]
    }
  ];

  return (
    <section className="mb-10">
      <h2 className="text-slate-800 mb-4 pb-2 border-b border-gray-200">Experience</h2>
      <div className="space-y-6">
        {experiences.map((exp, index) => (
          <div key={index}>
            <div className="flex justify-between items-start mb-2">
              <div>
                <h3 className="text-slate-800">{exp.title}</h3>
                <p className="text-slate-600">{exp.company}</p>
              </div>
              <span className="text-slate-500 text-sm">{exp.period}</span>
            </div>
            <ul className="list-disc list-inside space-y-1 text-slate-600 text-sm">
              {exp.responsibilities.map((resp, idx) => (
                <li key={idx}>{resp}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
