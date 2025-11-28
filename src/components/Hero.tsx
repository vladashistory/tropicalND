import { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, Phone, MapPin, ArrowDown } from 'lucide-react';
import { resumeData } from '../data/resume';

export function Hero() {
  const [displayedText, setDisplayedText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const fullText = resumeData.title;

  useEffect(() => {
    if (currentIndex < fullText.length) {
      const timeout = setTimeout(() => {
        setDisplayedText(prev => prev + fullText[currentIndex]);
        setCurrentIndex(prev => prev + 1);
      }, 100);
      return () => clearTimeout(timeout);
    }
  }, [currentIndex, fullText]);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnoiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjEpIi8+PC9nPjwvc3ZnPg==')] opacity-20"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="animate-fade-in">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-4">
              {resumeData.name}
            </h1>

            <div className="h-16 mb-6">
              <h2 className="text-2xl md:text-3xl text-cyan-400 font-semibold">
                {displayedText}
                <span className="animate-pulse">|</span>
              </h2>
            </div>

            <p className="text-xl text-slate-300 mb-8">
              {resumeData.subtitle}
            </p>

            <div className="flex flex-wrap justify-center gap-4 mb-12">
              <a
                href={`mailto:${resumeData.email}`}
                className="flex items-center gap-2 px-4 py-2 bg-cyan-500 hover:bg-cyan-600 text-white rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/50"
              >
                <Mail size={20} />
                <span>Email</span>
              </a>

              <a
                href={resumeData.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-blue-600/50"
              >
                <Linkedin size={20} />
                <span>LinkedIn</span>
              </a>

              <a
                href={`tel:${resumeData.phone}`}
                className="flex items-center gap-2 px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg transition-all duration-300 hover:scale-105"
              >
                <Phone size={20} />
                <span>{resumeData.phone}</span>
              </a>
            </div>

            <div className="flex items-center justify-center gap-2 text-slate-400 mb-12">
              <MapPin size={18} />
              <span>{resumeData.location}</span>
            </div>

            <button
              onClick={() => scrollToSection('about')}
              className="animate-bounce mx-auto flex items-center justify-center w-12 h-12 rounded-full bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-400 transition-all duration-300"
            >
              <ArrowDown size={24} />
            </button>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fade-in 1s ease-out;
        }
      `}</style>
    </section>
  );
}
