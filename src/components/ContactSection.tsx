import { Mail, Phone, Linkedin, Github, Send, MapPin } from 'lucide-react';
import { useState } from 'react';

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
      
      // Reset submitted state after 3 seconds
      setTimeout(() => setSubmitted(false), 3000);
    }, 1000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="contact" className="py-20 px-6 bg-gradient-to-br from-slate-800 to-blue-900 text-white">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-white mb-4">Let's Connect</h2>
          <div className="w-20 h-1 bg-white/50 mx-auto mb-6"></div>
          <p className="text-blue-100 text-lg max-w-2xl mx-auto">
            I'm open to opportunities and collaborations in electronics engineering and education
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
            <h3 className="text-white mb-6">Contact Information</h3>
            <div className="space-y-4">
              <a 
                href="mailto:sultanazis78@gmail.com"
                className="flex items-center gap-4 text-blue-100 hover:text-white transition-all group"
              >
                <div className="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center group-hover:bg-white/20 group-hover:scale-110 transition-all">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-blue-200">Email</div>
                  <div>sultanazis78@gmail.com</div>
                </div>
              </a>

              <a 
                href="tel:+6285888216314"
                className="flex items-center gap-4 text-blue-100 hover:text-white transition-all group"
              >
                <div className="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center group-hover:bg-white/20 group-hover:scale-110 transition-all">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-blue-200">Phone</div>
                  <div>+62 858 8821 6314</div>
                </div>
              </a>

              <a 
                href="https://linkedin.com/in/sultanabdulazis22"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 text-blue-100 hover:text-white transition-all group"
              >
                <div className="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center group-hover:bg-white/20 group-hover:scale-110 transition-all">
                  <Linkedin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-blue-200">LinkedIn</div>
                  <div>linkedin.com/in/sultanabdulazis22</div>
                </div>
              </a>

              <div className="flex items-center gap-4 text-blue-100">
                <div className="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-blue-200">Location</div>
                  <div>South Tangerang, Indonesia</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
            <h3 className="text-white mb-6">Quick Message</h3>
            {submitted ? (
              <div className="flex items-center justify-center h-full">
                <div className="text-center">
                  <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4 animate-bounce">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <p className="text-white">Message sent successfully!</p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <input 
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your Name"
                  required
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-white/50 transition-all hover:bg-white/15"
                />
                <input 
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Your Email"
                  required
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-white/50 transition-all hover:bg-white/15"
                />
                <textarea 
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Your Message"
                  rows={4}
                  required
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-white/50 resize-none transition-all hover:bg-white/15"
                ></textarea>
                <button 
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full px-6 py-3 bg-white text-blue-600 rounded-lg transition-all flex items-center justify-center gap-2 ${
                    isSubmitting 
                      ? 'opacity-70 cursor-not-allowed' 
                      : 'hover:bg-blue-50 hover:scale-105 active:scale-95'
                  }`}
                >
                  <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                  <Send className={`w-4 h-4 ${isSubmitting ? 'animate-pulse' : ''}`} />
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="text-center">
          <p className="text-blue-100 text-sm">
            © 2026 Sultan Abdul Azis | Electronics Engineering Education Graduate
          </p>
        </div>
      </div>
    </section>
  );
}