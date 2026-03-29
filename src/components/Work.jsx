import { useEffect, useRef, useState } from 'react';

const categories = ['All', 'Branding', 'Social Media', 'Packaging', 'Illustration'];

const projects = [
  {
    title: 'Brand Identity — Coffee House',
    category: 'Branding',
    color: 'from-amber-400 to-orange-500',
    icon: '☕',
  },
  {
    title: 'Social Media Campaign — Tech Startup',
    category: 'Social Media',
    color: 'from-blue-400 to-indigo-500',
    icon: '📱',
  },
  {
    title: 'Product Packaging — Organic Skincare',
    category: 'Packaging',
    color: 'from-emerald-400 to-teal-500',
    icon: '🧴',
  },
  {
    title: 'Logo Design — Fitness Studio',
    category: 'Branding',
    color: 'from-red-400 to-pink-500',
    icon: '💪',
  },
  {
    title: 'Editorial Illustration — Magazine',
    category: 'Illustration',
    color: 'from-violet-400 to-purple-500',
    icon: '🎨',
  },
  {
    title: 'Instagram Templates — Fashion Brand',
    category: 'Social Media',
    color: 'from-pink-400 to-rose-500',
    icon: '👗',
  },
];

const Work = () => {
  const sectionRef = useRef(null);
  const [activeCategory, setActiveCategory] = useState('All');
  const [hoveredProject, setHoveredProject] = useState(null);

  const filteredProjects = activeCategory === 'All'
    ? projects
    : projects.filter(p => p.category === activeCategory);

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
    <section ref={sectionRef} className="py-6 px-4 sm:px-6 max-w-6xl mx-auto" id="work">
      {/* Category Filter */}
      <div className="animate-fade-up flex flex-wrap gap-2 mb-8">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 cursor-pointer ${
              activeCategory === cat
                ? 'bg-primary text-white shadow-md shadow-primary/30'
                : 'bg-white text-text-secondary hover:bg-gray-50 shadow-sm'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Project Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map((project, i) => (
          <div
            key={project.title}
            className="animate-fade-up group cursor-pointer"
            style={{ transitionDelay: `${i * 0.1}s` }}
            onMouseEnter={() => setHoveredProject(i)}
            onMouseLeave={() => setHoveredProject(null)}
          >
            <div className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-2">
              {/* Project Image / Gradient Placeholder */}
              <div className={`aspect-[4/3] bg-gradient-to-br ${project.color} relative overflow-hidden`}>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className={`text-6xl transition-transform duration-500 ${hoveredProject === i ? 'scale-125 rotate-12' : ''}`}>
                    {project.icon}
                  </span>
                </div>
                {/* Overlay on hover */}
                <div className={`absolute inset-0 bg-black/40 flex items-center justify-center transition-opacity duration-300 ${hoveredProject === i ? 'opacity-100' : 'opacity-0'}`}>
                  <div className="flex gap-3">
                    <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/40 transition-colors">
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                    </div>
                    <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/40 transition-colors">
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
              {/* Project Info */}
              <div className="p-5">
                <span className="text-xs font-medium text-primary bg-accent px-3 py-1 rounded-full">
                  {project.category}
                </span>
                <h4 className="text-sm font-bold mt-3 text-text-primary group-hover:text-primary transition-colors">
                  {project.title}
                </h4>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* See More */}
      <div className="animate-fade-up flex justify-center mt-10">
        <button className="px-8 py-3 bg-primary text-white rounded-full font-medium text-sm hover:bg-primary-dark hover:shadow-lg hover:shadow-primary/30 transition-all duration-300 cursor-pointer active:scale-95">
          View All Projects
        </button>
      </div>
    </section>
  );
};

export default Work;
