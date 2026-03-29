import { useEffect, useRef } from 'react';

const About = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('visible');
        });
      },
      { threshold: 0.1 }
    );
    const el = sectionRef.current?.querySelectorAll('.animate-fade-up');
    el?.forEach((e) => observer.observe(e));
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-6 px-4 sm:px-6 max-w-6xl mx-auto" id="about">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Profile Card */}
        <div className="animate-fade-up bg-surface-dark rounded-3xl overflow-hidden relative group cursor-pointer">
          <div className="aspect-[4/5] sm:aspect-[3/4] relative overflow-hidden">
            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-surface-dark via-surface-dark/50 to-transparent z-10" />
            {/* Profile image placeholder */}
            <div className="absolute inset-0 bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center">
              <svg className="w-24 h-24 text-gray-600" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
              </svg>
            </div>

            {/* Text overlay */}
            <div className="absolute bottom-0 left-0 right-0 z-20 p-6 sm:p-8">
              <p className="text-gray-400 text-sm mb-1">Hello,</p>
              <h2 className="text-white text-3xl sm:text-4xl lg:text-5xl font-black leading-tight">
                My name
                <br />
                is <span className="text-primary-light">Abubakar</span>
              </h2>
            </div>
          </div>

          {/* Bottom info */}
          <div className="p-6 pt-0 relative z-20">
            <p className="text-gray-400 text-xs leading-relaxed">
              I consider myself as a hardworking artist who is constantly seeking new ideas and challenges. I have been a graphic designer since 2020 and I have worked on various projects.
            </p>
          </div>

          {/* Hover glow */}
          <div className="absolute inset-0 rounded-3xl ring-1 ring-transparent group-hover:ring-primary/30 transition-all duration-500" />
        </div>

        {/* Right Column */}
        <div className="flex flex-col gap-6">
          {/* Introduction Card */}
          <div className="animate-fade-up bg-white rounded-3xl p-6 sm:p-8 shadow-sm hover:shadow-lg transition-shadow duration-300" style={{ transitionDelay: '0.15s' }}>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-2 h-2 rounded-full bg-primary" />
              <h3 className="text-lg font-bold text-text-primary">Introduction</h3>
            </div>
            <h4 className="text-xl sm:text-2xl font-bold mb-3 text-text-primary">
              A Graphic Designer based in Yogyakarta
            </h4>
            <p className="text-text-secondary text-sm leading-relaxed">
              While my academic background boasts a degree in Civil Engineering, I've always had strong passion in graphic design. I love crafting designs that are not only visually pleasing but also functional, solving problems through creativity and innovation.
            </p>
          </div>

          {/* Contact Section */}
          <Contact />
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  const contacts = [
    {
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
        </svg>
      ),
      label: 'Email',
      value: 'qorrysd@gmail.com',
      href: 'mailto:qorrysd@gmail.com',
      bg: 'bg-blue-50',
      iconColor: 'text-blue-600',
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
        </svg>
      ),
      label: 'LinkedIn',
      value: 'linkedin.com/in/portfolio',
      href: 'https://linkedin.com',
      bg: 'bg-sky-50',
      iconColor: 'text-sky-600',
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M22 7h-7v-2h7v2zm1.726 10c-.442 1.297-2.029 3-5.101 3-3.074 0-5.564-1.729-5.564-5.675 0-3.91 2.325-5.92 5.466-5.92 3.082 0 4.964 1.782 5.375 4.426.078.506.109 1.188.095 2.14h-8.027c.13 3.211 3.483 3.312 4.588 2.029h3.168zm-7.686-4h5.025c-.154-1.545-1.085-2.418-2.452-2.418-1.467 0-2.333.964-2.573 2.418zM7.5 14.5c-1.58 0-2.8-1.27-2.8-2.8 0-1.58 1.22-2.8 2.8-2.8s2.8 1.27 2.8 2.8c0 1.58-1.27 2.8-2.8 2.8zm5.6-2.8c0-3.09-2.51-5.6-5.6-5.6S1.9 8.61 1.9 11.7s2.51 5.6 5.6 5.6 5.6-2.51 5.6-5.6z"/>
        </svg>
      ),
      label: 'Behance',
      value: 'behance.net/portfolio',
      href: 'https://behance.net',
      bg: 'bg-indigo-50',
      iconColor: 'text-indigo-600',
    },
  ];

  return (
    <div className="animate-fade-up" style={{ transitionDelay: '0.3s' }}>
      <div className="flex items-center gap-3 mb-4">
        <div className="w-2 h-2 rounded-full bg-primary" />
        <h3 className="text-lg font-bold text-text-primary">Get In Touch</h3>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {contacts.map((contact) => (
          <a
            key={contact.label}
            href={contact.href}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white rounded-2xl p-4 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group flex flex-col items-center text-center gap-3"
          >
            <div className={`w-12 h-12 ${contact.bg} rounded-xl flex items-center justify-center ${contact.iconColor} group-hover:scale-110 transition-transform duration-300`}>
              {contact.icon}
            </div>
            <div>
              <p className="text-xs text-text-secondary font-medium">{contact.label}</p>
              <p className="text-xs text-text-primary mt-0.5 truncate max-w-[140px]">{contact.value}</p>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
};

export default About;
