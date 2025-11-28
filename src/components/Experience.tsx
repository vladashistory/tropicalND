import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { resumeData } from '../data/resume';
import { Briefcase, MapPin, Calendar } from 'lucide-react';

export function Experience() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="experience" className="py-20 bg-slate-50 dark:bg-slate-800">
      <div className="container mx-auto px-6">
        <div
          ref={ref}
          className={`max-w-5xl mx-auto transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-slate-900 dark:text-white">
            Experience
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-500 to-blue-500 mx-auto mb-12"></div>

          <div className="relative">
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyan-500 via-blue-500 to-cyan-500"></div>

            {resumeData.experience.map((job, index) => (
              <div
                key={index}
                className={`relative mb-12 ${
                  index % 2 === 0 ? 'md:mr-auto md:pr-12' : 'md:ml-auto md:pl-12'
                } md:w-1/2 transition-all duration-700 ${
                  isVisible ? 'opacity-100 translate-x-0' : `opacity-0 ${index % 2 === 0 ? '-translate-x-10' : 'translate-x-10'}`
                }`}
                style={{ transitionDelay: `${index * 200}ms` }}
              >
                <div className="ml-16 md:ml-0 group">
                  <div className="absolute left-8 md:left-auto md:right-[-41px] md:group-odd:right-auto md:group-odd:left-[-41px] w-4 h-4 bg-cyan-500 rounded-full ring-4 ring-white dark:ring-slate-800 group-hover:scale-150 transition-transform duration-300"></div>

                  <div className="bg-white dark:bg-slate-900 rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105">
                    <div className="flex items-start gap-3 mb-3">
                      <Briefcase className="w-6 h-6 text-cyan-500 flex-shrink-0 mt-1" />
                      <div>
                        <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                          {job.title}
                        </h3>
                        <p className="text-lg font-semibold text-cyan-600 dark:text-cyan-400">
                          {job.company}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-4 mb-4 text-sm text-slate-600 dark:text-slate-400">
                      <div className="flex items-center gap-1">
                        <Calendar size={16} />
                        <span>{job.period}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin size={16} />
                        <span>{job.location}</span>
                      </div>
                    </div>

                    <ul className="space-y-2">
                      {job.highlights.map((highlight, hIndex) => (
                        <li
                          key={hIndex}
                          className="text-slate-700 dark:text-slate-300 text-sm flex items-start gap-2"
                        >
                          <span className="text-cyan-500 mt-1">•</span>
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
