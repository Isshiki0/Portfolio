export function Strengths() {
  const values = [
    {
      title: 'Continuous Learning',
      description: 'Committed to staying current with industry trends and emerging technologies'
    },
    {
      title: 'Attention to Detail',
      description: 'Thorough approach to code quality, testing, and documentation'
    },
    {
      title: 'Collaborative Mindset',
      description: 'Strong team player who values diverse perspectives and open communication'
    },
    {
      title: 'Adaptability',
      description: 'Quick to learn new tools and adapt to changing project requirements'
    }
  ];

  return (
    <section className="mb-10">
      <h2 className="text-slate-800 mb-4 pb-2 border-b border-gray-200">Strengths & Work Values</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {values.map((value, index) => (
          <div key={index} className="p-4 border border-gray-200 rounded">
            <h3 className="text-slate-800 mb-1">{value.title}</h3>
            <p className="text-slate-600 text-sm">{value.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
