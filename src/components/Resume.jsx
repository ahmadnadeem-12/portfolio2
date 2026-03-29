import { useEffect, useRef, useState } from 'react';

const experienceData = [
  {
    period: '2022-Present',
    type: 'Freelance',
    title: 'Graphic Designer',
    desc: 'Logo, Brand Identity, Social Media, etc.',
    color: 'bg-green-500',
  },
  {
    period: '2022-Present',
    type: 'Etsy',
    title: 'Seller',
    desc: 'Watercolor Illustrations & Merch Design Templates',
    color: 'bg-orange-500',
  },
  {
    period: '2021-2022',
    type: 'PT. Kanaan Global Indonesia',
    title: 'Junior Staff Of Industrial Engineering Team',
    desc: '',
    color: 'bg-red-500',
  },
];

const expertiseData = [
  'Logo Design', 'Brand Identity', 'Packaging',
  'Poster & Editorial', 'Social Media Post', '3D & Motion Graphic'
];

const educationData = [
  {
    period: '2022',
    institution: 'Skola Expert',
    title: 'UI/UX Bootcamp Course',
    color: 'bg-primary',
  },
  {
    period: '2017-2021',
    institution: 'Universitas Sebelas Maret',
    title: 'Civil Engineering',
    subtitle: 'GPA 3.70/4.00',
    color: 'bg-primary',
  },
  {
    period: '2015-2017',
    institution: 'SMA N 1 Yogyakarta',
    title: 'Science',
    subtitle: 'GPA 83.4/100',
    color: 'bg-primary',
  },
];

const hardSkills = [
  { name: 'Illustrator', abbr: 'Ai', bg: 'bg-orange-500' },
  { name: 'Photoshop', abbr: 'Ps', bg: 'bg-blue-600' },
  { name: 'After Effects', abbr: 'Ae', bg: 'bg-violet-600' },
  { name: 'InDesign', abbr: 'Id', bg: 'bg-pink-600' },
  { name: 'Figma', abbr: 'Fi', bg: 'bg-purple-500' },
  { name: 'Blender', abbr: '3D', bg: 'bg-amber-600' },
];

const softSkills = [
  '#Creativity', '#Teamwork', '#Time_Management',
  '#Flexibility', '#Communication'
];

const Resume = () => {
  const sectionRef = useRef(null);
  const [expandedExp, setExpandedExp] = useState(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('visible');
        });
      },
      { threshold: 0.05 }
    );
    const el = sectionRef.current?.querySelectorAll('.animate-fade-up');
    el?.forEach((e) => observer.observe(e));
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-6 px-4 sm:px-6 max-w-6xl mx-auto" id="resume">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Experience Column */}
        <div className="animate-fade-up">
          <div className="bg-white rounded-3xl p-6 shadow-sm hover:shadow-lg transition-shadow duration-300">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold">Experience</h3>
              <button className="text-text-secondary hover:text-primary transition-colors">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
            </div>
            <div className="space-y-5">
              {experienceData.map((exp, i) => (
                <div
                  key={i}
                  className="relative group cursor-pointer"
                  onClick={() => setExpandedExp(expandedExp === i ? null : i)}
                >
                  {/* Timeline */}
                  <div className="flex gap-4">
                    <div className="relative flex flex-col items-center">
                      <div className="timeline-dot" />
                      {i < experienceData.length - 1 && <div className="timeline-line" />}
                    </div>
                    <div className="pb-6 flex-1">
                      <span className={`inline-block px-3 py-1 ${exp.color} text-white text-[10px] font-bold rounded-full mb-2`}>
                        {exp.period}
                      </span>
                      <p className="text-xs text-text-secondary mb-0.5">{exp.type}</p>
                      <h4 className="text-sm font-bold text-text-primary">{exp.title}</h4>
                      <div className={`overflow-hidden transition-all duration-300 ${expandedExp === i ? 'max-h-20 mt-2' : 'max-h-0'}`}>
                        <p className="text-xs text-text-secondary">{exp.desc}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            {/* Timeline labels */}
            <div className="flex justify-between text-[10px] text-text-secondary mt-2 px-2">
              <span>Start</span>
              <span>Present</span>
            </div>
          </div>
        </div>

        {/* Expertise / Skills Column */}
        <div className="animate-fade-up" style={{ transitionDelay: '0.15s' }}>
          <div className="bg-white rounded-3xl p-6 shadow-sm hover:shadow-lg transition-shadow duration-300 mb-6">
            <h3 className="text-xl font-bold mb-4">Expertise</h3>
            <p className="text-sm text-text-secondary leading-relaxed">
              {expertiseData.join(', ')}
            </p>
          </div>

          {/* Hard Skills */}
          <div className="bg-white rounded-3xl p-6 shadow-sm hover:shadow-lg transition-shadow duration-300 mb-6">
            <h3 className="text-lg font-bold mb-4">Hard Skills</h3>
            <div className="flex flex-wrap gap-2">
              {hardSkills.map((skill) => (
                <div
                  key={skill.name}
                  className={`${skill.bg} w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold text-sm hover:scale-110 hover:rotate-3 transition-all duration-300 cursor-pointer shadow-lg`}
                  title={skill.name}
                >
                  {skill.abbr}
                </div>
              ))}
            </div>
          </div>

          {/* Soft Skills */}
          <div className="bg-surface-dark rounded-3xl p-6">
            <h3 className="text-lg font-bold text-white mb-4">Soft Skills</h3>
            <div className="flex flex-wrap gap-2">
              {softSkills.map((skill) => (
                <span
                  key={skill}
                  className="px-4 py-2 bg-white/10 text-white/90 text-xs font-medium rounded-full border border-white/10 hover:bg-primary hover:border-primary transition-all duration-300 cursor-default"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Education Column */}
        <div className="animate-fade-up" style={{ transitionDelay: '0.3s' }}>
          <div className="bg-white rounded-3xl p-6 shadow-sm hover:shadow-lg transition-shadow duration-300">
            <h3 className="text-xl font-bold mb-6">Education</h3>
            <div className="space-y-5">
              {educationData.map((edu, i) => (
                <div key={i} className="relative">
                  <div className="flex gap-4">
                    <div className="relative flex flex-col items-center">
                      <div className="timeline-dot" />
                      {i < educationData.length - 1 && <div className="timeline-line" />}
                    </div>
                    <div className="pb-6 flex-1">
                      <span className={`inline-block px-3 py-1 ${edu.color} text-white text-[10px] font-bold rounded-full mb-2`}>
                        {edu.period}
                      </span>
                      <p className="text-xs text-text-secondary mb-0.5">{edu.institution}</p>
                      <h4 className="text-sm font-bold text-text-primary">{edu.title}</h4>
                      {edu.subtitle && (
                        <p className="text-xs text-text-secondary mt-1">{edu.subtitle}</p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Resume;
