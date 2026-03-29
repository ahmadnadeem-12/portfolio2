import { useEffect, useRef } from 'react';

const tags = [
  '#Branding', '#Logo', '#Social_Media', '#Poster',
  '#Packaging', '#Illustration', '#3D_Motion_Graphic'
];

const Hero = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 }
    );
    const elements = sectionRef.current?.querySelectorAll('.animate-fade-up');
    elements?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-6 sm:py-10 px-4 sm:px-6 max-w-6xl mx-auto">
      <div className="animate-fade-up rounded-3xl overflow-hidden bg-primary relative min-h-[360px] sm:min-h-[420px] lg:min-h-[480px] flex">
        {/* Left side content */}
        <div className="relative z-10 p-6 sm:p-10 lg:p-14 flex flex-col justify-between w-full lg:w-1/2">
          {/* Arrow icon */}
          <div className="mb-6">
            <svg className="w-12 h-12 sm:w-16 sm:h-16 text-white/80" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H7M17 7v10" />
            </svg>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mt-auto">
            {tags.map((tag, i) => (
              <span
                key={tag}
                className="px-3 py-1.5 sm:px-4 sm:py-2 bg-white/15 backdrop-blur-sm text-white text-xs sm:text-sm font-medium rounded-full border border-white/20 hover:bg-white/25 transition-all duration-300 cursor-default"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Right side - large typography */}
        <div className="hidden lg:flex items-center justify-center w-1/2 relative overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center">
            <h1
              className="text-[120px] xl:text-[150px] font-black text-white/15 leading-none tracking-tighter select-none"
              style={{ transform: 'rotate(-8deg) translateY(-10px)' }}
            >
              PORT
              <br />
              FOLIO
            </h1>
          </div>
          {/* Year */}
          <div className="absolute bottom-6 right-8">
            <span className="text-4xl xl:text-5xl font-black text-white/60 tracking-wider">2024</span>
          </div>
        </div>

        {/* Mobile year */}
        <div className="lg:hidden absolute bottom-4 right-6">
          <span className="text-2xl font-black text-white/40">2024</span>
        </div>
      </div>

      {/* See More Button */}
      <div className="animate-fade-up flex justify-end mt-4" style={{ transitionDelay: '0.2s' }}>
        <button className="flex items-center gap-2 text-sm text-text-secondary hover:text-primary font-medium group transition-colors cursor-pointer">
          See More
          <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </section>
  );
};

export default Hero;
