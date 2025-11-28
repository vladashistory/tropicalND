import { useState } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { resumeData } from '../data/resume';
import { Code, Server, Cloud, Database, TestTube } from 'lucide-react';

export function Skills() {
  const { ref, isVisible } = useScrollAnimation();
  const [activeCategory, setActiveCategory] = useState<string>('frontend');

  const categories = [
    { id: 'frontend', label: 'Frontend', icon: Code, skills: resumeData.skills.frontend },
    { id: 'backend', label: 'Backend & APIs', icon: Server, skills: resumeData.skills.backend },
    { id: 'cloud', label: 'Cloud & DevOps', icon: Cloud, skills: resumeData.skills.cloud },
    { id: 'databases', label: 'Databases', icon: Database, skills: resumeData.skills.databases },
    { id: 'testing', label: 'Testing', icon: TestTube, skills: resumeData.skills.testing }
  ];

  const activeSkills = categories.find(cat => cat.id === activeCategory)?.skills || [];

  return (
    <section id="skills" className="py-20 bg-white dark:bg-slate-900">
      <div className="container mx-auto px-6">
        <div
          ref={ref}
          className={`max-w-6xl mx-auto transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-slate-900 dark:text-white">
            Skills & Technologies
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-500 to-blue-500 mx-auto mb-12"></div>

          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                    activeCategory === category.id
                      ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-lg scale-105'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  <Icon size={20} />
                  <span>{category.label}</span>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {activeSkills.map((skill, index) => (
              <div
                key={skill}
                className={`group relative p-4 bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-700 rounded-lg text-center font-semibold text-slate-900 dark:text-white hover:shadow-xl hover:scale-105 transition-all duration-500 overflow-hidden ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${index * 50}ms` }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-500 opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
                <span className="relative z-10">{skill}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
