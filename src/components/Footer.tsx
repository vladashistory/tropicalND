import { Github, Linkedin, Mail, Phone, Heart, ArrowUp } from 'lucide-react';
import { resumeData } from '../data/resume';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-slate-900 dark:bg-slate-950 text-white py-12">
      <button
        onClick={scrollToTop}
        className="absolute -top-6 left-1/2 -translate-x-1/2 p-3 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full hover:scale-110 transition-transform duration-300 shadow-lg"
        aria-label="Scroll to top"
      >
        <ArrowUp size={24} />
      </button>

      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold mb-4">{resumeData.name}</h3>
            <p className="text-slate-400 mb-6">{resumeData.title}</p>

            <div className="flex justify-center gap-4 mb-6">
              <a
                href={`mailto:${resumeData.email}`}
                className="p-3 bg-slate-800 hover:bg-cyan-500 rounded-lg transition-colors duration-300"
                aria-label="Email"
              >
                <Mail size={20} />
              </a>
              <a
                href={resumeData.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-slate-800 hover:bg-blue-600 rounded-lg transition-colors duration-300"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
              <a
                href={`tel:${resumeData.phone}`}
                className="p-3 bg-slate-800 hover:bg-green-600 rounded-lg transition-colors duration-300"
                aria-label="Phone"
              >
                <Phone size={20} />
              </a>
            </div>
          </div>

          <div className="border-t border-slate-800 pt-8 text-center">
            <p className="text-slate-400 flex items-center justify-center gap-2">
              Built with <Heart size={16} className="text-red-500 animate-pulse" /> by {resumeData.name}
            </p>
            <p className="text-slate-500 text-sm mt-2">
              &copy; {new Date().getFullYear()} All rights reserved
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
