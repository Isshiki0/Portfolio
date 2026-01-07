import { Mail, Phone, MapPin, Linkedin, Github } from 'lucide-react';

export function Contact() {
  const contactInfo = [
    { icon: Mail, label: 'Email', value: 'sultanazis78@gmail.com' },
    { icon: Phone, label: 'Phone', value: '+62 85888216314' },
    { icon: MapPin, label: 'Location', value: 'Ciputat, South Tangerang' },
    { icon: Linkedin, label: 'LinkedIn', value: 'linkedin.com/in/alexandramorgan' },
    { icon: Github, label: 'GitHub', value: 'github.com/Isshiki0' }
  ];

  return (
    <section className="border-t border-gray-200 pt-8">
      <h2 className="text-slate-800 mb-4">Contact Information</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {contactInfo.map((item, index) => (
          <div key={index} className="flex items-center gap-3 text-slate-600">
            <item.icon className="w-4 h-4 text-slate-500" />
            <div>
              <span className="text-sm text-slate-500">{item.label}: </span>
              <span className="text-sm">{item.value}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
