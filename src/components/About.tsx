import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { resumeData } from '../data/resume';
import { Code2, Rocket, Users, Award } from 'lucide-react';

export function About() {
  const { ref, isVisible } = useScrollAnimation();

  const stats = [
    { icon: Code2, label: 'Years Experience', value: '10+' },
    { icon: Rocket, label: 'Projects Completed', value: '50+' },
    { icon: Users, label: 'Companies Worked', value: '4' },
    { icon: Award, label: 'Technologies', value: '30+' }
  ];

  return (
    <section id="about" className="py-20 bg-white dark:bg-slate-900">
      <div className="container mx-auto px-6">
        <div
          ref={ref}
          className={`max-w-5xl mx-auto transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-slate-900 dark:text-white">
            About Me
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-500 to-blue-500 mx-auto mb-12"></div>

          <p className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed mb-12 text-center max-w-3xl mx-auto">
            {resumeData.summary}
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div
                  key={index}
                  className={`text-center p-6 rounded-xl bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-700 hover:shadow-xl transition-all duration-500 hover:scale-105 ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                  }`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <Icon className="w-8 h-8 mx-auto mb-3 text-cyan-500" />
                  <div className="text-3xl font-bold text-slate-900 dark:text-white mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">
                    {stat.label}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
