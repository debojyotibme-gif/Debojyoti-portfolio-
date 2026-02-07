
import React, { useState, useEffect, useRef } from 'react';
import { 
  Briefcase, 
  ExternalLink,
  Linkedin,
  Mail,
  MapPin,
  Monitor,
  Cpu,
  Code,
  Globe,
  Trophy,
  Database,
  Shield,
  Layout,
  Layers,
  Smartphone,
  Server,
  Github,
  PenTool,
  Atom,
  Binary,
  GitBranch,
  CheckCircle,
  Loader2,
  Menu,
  X,
  Zap
} from 'lucide-react';
import { EXPERIENCE, PROJECTS, CLIENT_PROJECTS, SOCIAL_LINKS } from './constants';
import { initEmailJS, sendEmail } from './utils/email';

declare global {
  interface Window {
    emailjs: any;
  }
}

const DSLogo = ({ className = "w-10 h-10" }) => (
  <svg viewBox="0 0 100 100" className={className}>
    <defs>
      <linearGradient id="ds-grad-smooth" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#C084FC" />
        <stop offset="50%" stopColor="#9333EA" />
        <stop offset="100%" stopColor="#7E22CE" />
      </linearGradient>
      <filter id="smooth-glow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="3" result="blur" />
        <feComposite in="SourceGraphic" in2="blur" operator="over" />
      </filter>
    </defs>
    <path 
      d="M25,25 C25,25 85,15 85,50 C85,85 25,75 25,75 L25,25 Z" 
      fill="none" 
      stroke="url(#ds-grad-smooth)" 
      strokeWidth="8" 
      strokeLinecap="round"
      strokeLinejoin="round"
      filter="url(#smooth-glow)"
    />
    <path 
      d="M45,40 C60,40 60,60 45,60" 
      fill="none" 
      stroke="white" 
      strokeWidth="6" 
      strokeLinecap="round"
      opacity="0.9"
    />
    <circle cx="35" cy="50" r="5" fill="white" />
  </svg>
);

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeTab, setActiveTab] = useState('Home');
  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    initEmailJS();

    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      const sections = ['home', 'about', 'experience', 'clientwork', 'projects', 'lab', 'contact'];
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 150 && rect.bottom >= 150) {
            setActiveTab(section === 'clientwork' ? 'Client Work' : section.charAt(0).toUpperCase() + section.slice(1));
          }
        }
      }
    };
    
    window.addEventListener('scroll', handleScroll);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('.reveal-on-scroll').forEach((el) => observer.observe(el));

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;

    setFormStatus('sending');

    try {
      await sendEmail(formRef.current);
      setFormStatus('success');
      formRef.current.reset();
      setTimeout(() => setFormStatus('idle'), 6000);
    } catch (error) {
      console.error('EmailJS Error:', error);
      setFormStatus('error');
      setTimeout(() => setFormStatus('idle'), 5000);
    }
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 100,
        behavior: 'smooth'
      });
      setMobileMenuOpen(false);
    }
  };

  const skillsLayer1 = [
    { icon: Monitor, label: "React", duration: "12s" },
    { icon: Code, label: "JS", duration: "15s" },
    { icon: Globe, label: "Next.js", duration: "18s" },
    { icon: Layout, label: "Tailwind", duration: "20s" }
  ];
  
  const skillsLayer2 = [
    { icon: Cpu, label: "Biomedical", duration: "25s" },
    { icon: Layers, label: "Clinical", duration: "28s" },
    { icon: Zap, label: "IoT", duration: "32s" },
    { icon: Shield, label: "Security", duration: "22s" },
    { icon: Database, label: "SQL", duration: "30s" },
    { icon: Server, label: "Node.js", duration: "26s" }
  ];

  const skillsLayer3 = [
    { icon: Binary, label: "C++", duration: "40s" },
    { icon: GitBranch, label: "Git", duration: "35s" },
    { icon: Atom, label: "Rust", duration: "45s" },
    { icon: Smartphone, label: "Mobile", duration: "38s" },
    { icon: PenTool, label: "Design", duration: "42s" },
    { icon: Github, label: "Open Source", duration: "30s" }
  ];

  const navItems = [
    { name: 'Home', id: 'home' },
    { name: 'About', id: 'about' },
    { name: 'Experience', id: 'experience' },
    { name: 'Client Work', id: 'clientwork' },
    { name: 'Projects', id: 'projects' },
    { name: 'Lab', id: 'lab' },
    { name: 'Contact', id: 'contact' }
  ];

  return (
    <div className="min-h-screen selection:bg-purple-600 selection:text-white overflow-x-hidden">
      
      {/* Background Gradients (Static assets, animated BG handled in index.html) */}
      <div className="fixed inset-0 -z-50 overflow-hidden pointer-events-none">
        <div className="absolute top-[10%] left-[15%] w-[600px] h-[600px] figma-glow-bg opacity-20 blur-[100px] animate-blob"></div>
        <div className="absolute top-[40%] right-[5%] w-[700px] h-[700px] figma-glow-bg opacity-30 blur-[120px] animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-[5%] left-[5%] w-[500px] h-[500px] figma-glow-bg opacity-15 blur-[100px] animate-blob animation-delay-4000"></div>
        <div className="absolute top-[70%] left-[50%] w-[400px] h-[400px] figma-glow-bg opacity-10 blur-[100px] animate-blob"></div>
      </div>

      {/* Header */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled ? 'py-3 bg-[#1A0B2E]/95 backdrop-blur-md shadow-2xl' : 'py-6 lg:py-8 bg-transparent'}`}>
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 flex justify-between items-center">
          <div className="flex items-center gap-3 group cursor-pointer" onClick={() => scrollToSection('home')}>
             <DSLogo className="w-8 h-8 lg:w-10 lg:h-10 group-hover:scale-110 transition-transform" />
             <span className="font-outfit font-black tracking-tighter text-lg lg:text-xl text-white group-hover:text-purple-400 transition-colors">DEBOJYOTI<span className="text-[#763CAC]">.</span>SAHA</span>
          </div>
          
          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8 xl:gap-12 text-[15px] xl:text-[17px] font-semibold font-jakarta">
            {navItems.map((tab) => (
              <button 
                key={tab.name}
                onClick={() => scrollToSection(tab.id)}
                className={`nav-link relative py-1 transition-colors whitespace-nowrap ${activeTab === tab.name ? 'text-white after:w-full' : 'text-zinc-400 hover:text-white'}`}
              >
                {tab.name}
              </button>
            ))}
          </div>

          {/* Mobile Menu Toggle */}
          <button className="lg:hidden text-white p-2" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        <div className={`lg:hidden fixed inset-0 bg-[#1A0B2E] z-40 transition-transform duration-500 flex flex-col items-center justify-center gap-8 ${mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
           {navItems.map((tab) => (
              <button 
                key={tab.name}
                onClick={() => scrollToSection(tab.id)}
                className={`text-2xl font-bold font-preahvihear transition-colors ${activeTab === tab.name ? 'text-white underline decoration-[#763CAC]' : 'text-zinc-400'}`}
              >
                {tab.name}
              </button>
            ))}
            <div className="mt-12 flex gap-8">
              <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin className="text-zinc-400 hover:text-white" size={28} /></a>
              <a href={`mailto:${SOCIAL_LINKS.email}`}><Mail className="text-zinc-400 hover:text-white" size={28} /></a>
              <a href={SOCIAL_LINKS.github} target="_blank" rel="noopener noreferrer"><Github className="text-zinc-400 hover:text-white" size={28} /></a>
            </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen pt-28 lg:pt-40 flex items-center justify-center px-6 lg:px-12">
        <div className="max-w-[1440px] w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          <div className="relative order-2 lg:order-1 flex justify-center lg:justify-start reveal-on-scroll mt-8 lg:mt-32">
             <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-[480px] lg:h-[480px] flex items-center justify-center">
                <div className="absolute inset-0 hero-avatar-glow scale-110 blur-3xl opacity-60"></div>
                <div className="relative w-full h-full rounded-full overflow-hidden flex items-center justify-center shadow-2xl group border-2 lg:border-4 border-white/10">
                    <img 
                      src="https://lh3.googleusercontent.com/d/1yvWMRCP10DCtSTcT14EMi8Rtuhp37vpK" 
                      alt="Debojyoti Saha" 
                      className="w-full h-full object-cover object-top transition-transform duration-1000 group-hover:scale-110"
                      onError={(e) => {
                         const target = e.target as HTMLImageElement;
                         target.src = "https://images.unsplash.com/photo-1519085185758-29178f07c00a?q=80&w=800&auto=format&fit=crop";
                      }}
                    />
                </div>
                {/* Name Badge */}
                <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-[#1A0B2E]/90 backdrop-blur-md px-6 lg:px-10 py-3 lg:py-4 rounded-full border border-white/20 shadow-2xl z-20 transition-all hover:-translate-y-1">
                   <div className="relative font-preahvihear text-[15px] lg:text-[20px] tracking-tight whitespace-nowrap overflow-hidden">
                     Hello! I Am <span className="text-[#A362FF] font-black mx-1 relative inline-block px-1">
                       Debojyoti Saha
                     </span>
                   </div>
                </div>
             </div>
          </div>

          <div className="order-1 lg:order-2 reveal-on-scroll mt-8 lg:mt-0">
            <div className="flex flex-col gap-4 lg:gap-6 mb-8 lg:mb-12">
              <span className="font-preahvihear text-sm lg:text-[17px] underline decoration-white/30 underline-offset-[10px] tracking-widest text-white/60 uppercase">Professional Excellence</span>
              <h1 className="font-preahvihear text-4xl lg:text-[63px] leading-[1.1] tracking-tight break-words overflow-hidden">
                Architecting <br />
                <span className="text-white italic relative inline-block">
                  Precision...
                  <svg className="absolute -bottom-2 left-0 w-full h-2 text-[#763CAC]" viewBox="0 0 100 10" preserveAspectRatio="none">
                     <path d="M0 5 Q 25 0 50 5 T 100 5" fill="none" stroke="currentColor" strokeWidth="3" />
                  </svg>
                </span>
              </h1>
            </div>
            <div className="space-y-4 lg:space-y-6">
              <h2 className="font-preahvihear text-2xl lg:text-[52px] leading-tight break-words">
                Senior Biomedical Engineer <br className="hidden md:block" /> & Software Developer.
                <span className="cursor-blink">|</span>
              </h2>
              <p className="font-preahvihear text-lg lg:text-[22px] text-white opacity-60 leading-relaxed max-w-lg tracking-[0.02em] break-words">
                Bridging clinical technology with innovative <span className="text-white font-bold border-b border-[#763CAC]">web solutions</span> at AM Medical Centre.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 lg:py-40 px-6 lg:px-12 reveal-on-scroll">
        <div className="max-w-[1440px] mx-auto">
          <p className="font-preahvihear text-lg lg:text-[24px] leading-relaxed lg:leading-[52px] text-white/90 max-w-5xl tracking-widest break-words overflow-hidden">
            Innovator in healthcare technology. I combine deep biomedical expertise with full-stack development to create tools that improve clinical precision and patient outcomes. From IoT fluid monitoring to secure medical portals, I bridge the gap between medicine and the digital future.
          </p>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 lg:py-40 px-6 lg:px-12 reveal-on-scroll">
        <div className="max-w-[1440px] mx-auto">
          <div className="mb-12 lg:mb-24 flex items-center gap-6 lg:gap-8">
             <h2 className="font-preahvihear text-2xl lg:text-[40px] tracking-[0.02em] whitespace-nowrap uppercase">Work Experience</h2>
             <div className="h-[1px] flex-1 bg-gradient-to-r from-white/10 to-transparent"></div>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            {EXPERIENCE.map((exp, idx) => {
              const gradients = ['figma-exp-1', 'figma-exp-2', 'figma-exp-3'];
              return (
                <div key={idx} className={`group relative p-8 lg:p-12 ${gradients[idx % 3]} rounded-[15px] border border-white/5 transition-transform duration-500 hover:scale-[1.01]`}>
                  <div className="flex flex-col gap-8 lg:gap-10">
                     <div className="flex items-center gap-4 lg:gap-6">
                        <div className="w-14 h-14 lg:w-20 lg:h-20 rounded-2xl bg-[#2C1250] border border-[#693B93] flex items-center justify-center text-white shadow-xl flex-shrink-0">
                          <Briefcase size={28} />
                        </div>
                        <div className="overflow-hidden">
                          <h3 className="font-poppins text-lg lg:text-[26px] font-semibold text-white tracking-tight leading-tight break-words">{exp.company}</h3>
                          <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-[0.2em] mt-2">
                            {exp.type} • {exp.totalDuration}
                          </p>
                        </div>
                     </div>
                     <div className="space-y-8 lg:space-y-10">
                        {exp.roles.map((role, rIdx) => (
                          <div key={rIdx} className="relative pl-6 lg:pl-8 border-l border-white/10">
                             <div className="absolute left-[-5px] top-1.5 w-2.5 h-2.5 rounded-full bg-[#693B93] shadow-[0_0_10px_#693B93]"></div>
                             <h4 className="font-poppins text-md lg:text-lg font-semibold text-white mb-2 leading-tight break-words">{role.title}</h4>
                             <p className="text-xs text-zinc-500 mb-4 lg:mb-6 font-medium tracking-wide">{role.period}</p>
                             {role.points && (
                               <ul className="space-y-3">
                                 {role.points.slice(0, 3).map((pt, pIdx) => (
                                   <li key={pIdx} className="font-poppins text-[11px] text-zinc-400 flex gap-2 leading-relaxed opacity-80 break-words overflow-hidden">
                                     <span className="text-[#693B93] font-bold">»</span> {pt}
                                   </li>
                                 ))}
                               </ul>
                             )}
                          </div>
                        ))}
                     </div>
                     <div className="pt-6 lg:pt-8 flex justify-between items-center border-t border-white/5">
                        <button className="flex items-center justify-center px-4 lg:px-8 py-2 bg-[#2C1250] border border-[#693B93] rounded-[10px] text-[9px] lg:text-[10px] font-bold text-white uppercase tracking-[0.1em] hover:bg-white hover:text-black transition-all">
                          LEARN MORE
                        </button>
                        <div className="text-[9px] lg:text-[10px] font-bold text-zinc-500 flex items-center gap-2 tracking-widest uppercase">
                          <MapPin size={12} /> {exp.location ? exp.location.split(',')[0] : 'REMOTE'}
                        </div>
                     </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Client Portfolio Section */}
      <section id="clientwork" className="py-20 lg:py-40 px-6 lg:px-12 reveal-on-scroll relative overflow-hidden">
        <div className="max-w-[1440px] mx-auto">
          <div className="mb-16 flex flex-col gap-4">
             <span className="font-poppins text-[#9857D3] font-semibold text-xs lg:text-[16px] tracking-[0.3em] uppercase block">Digital Solutions</span>
             <h2 className="font-poppins text-white font-semibold text-3xl lg:text-[36px] tracking-[0.02em] uppercase">Client Success Stories</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
             {CLIENT_PROJECTS.map((cp, idx) => (
                <a key={idx} href={cp.url} target="_blank" rel="noopener noreferrer" className="group relative block rounded-3xl overflow-hidden figma-glass border border-white/10 hover:border-purple-500/50 transition-all duration-700 shadow-2xl">
                   <div className="aspect-video overflow-hidden relative">
                      <img src={cp.image} alt={cp.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                      <div className="absolute inset-0 bg-[#1A0B2E]/60 group-hover:bg-[#1A0B2E]/20 transition-all duration-500"></div>
                      <div className="absolute bottom-4 left-4 z-10">
                         <span className="text-[#A362FF] text-[10px] font-black uppercase tracking-[0.2em] px-4 py-1.5 bg-[#1A0B2E]/90 rounded-full border border-white/10 backdrop-blur-md">{cp.category}</span>
                      </div>
                   </div>
                   <div className="p-8 lg:p-10 relative z-10">
                      <div className="flex justify-between items-center mb-4">
                        <h3 className="text-2xl lg:text-3xl font-bold text-white font-poppins">{cp.title}</h3>
                        <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-full bg-white/5 flex items-center justify-center text-white group-hover:bg-[#763CAC] transition-colors flex-shrink-0">
                           <ExternalLink size={20} />
                        </div>
                      </div>
                      <p className="text-zinc-400 text-sm lg:text-md leading-relaxed mb-8 font-poppins opacity-80 break-words overflow-hidden">{cp.description}</p>
                      <div className="text-[10px] font-black text-white uppercase tracking-[0.3em] flex items-center gap-3 group-hover:gap-5 transition-all">
                         Launch Site <span className="h-[1px] w-8 bg-white/20 group-hover:w-16 transition-all bg-[#763CAC]"></span>
                      </div>
                   </div>
                </a>
             ))}
          </div>
        </div>
      </section>

      {/* Lab Section (Responsive adjustments) */}
      <section id="lab" className="py-20 lg:py-40 px-6 lg:px-12 reveal-on-scroll overflow-hidden">
        <div className="max-w-[1440px] mx-auto text-center">
           <div className="mb-16 lg:mb-40">
              <span className="font-poppins text-[#9857D3] font-semibold text-[13px] lg:text-[16px] tracking-[0.5em] uppercase mb-4 lg:mb-6 block">The Tech Lab</span>
              <h2 className="font-preahvihear text-2xl lg:text-[32px] leading-relaxed max-w-4xl mx-auto tracking-[0.05em] px-4 break-words overflow-hidden uppercase">
                Multi-Dimensional Skills & <br className="hidden md:block" /> <span className="text-[#A362FF] font-bold">Coding Systems</span>
              </h2>
           </div>

           <div className="relative h-[400px] md:h-[600px] lg:h-[800px] w-full flex items-center justify-center scale-[0.55] sm:scale-[0.7] md:scale-85 lg:scale-100 transition-transform duration-700">
              <div className="absolute inset-0 figma-glow-bg opacity-30 blur-[150px] scale-150"></div>
              
              {/* Orbital Paths */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                 <div className="w-[320px] h-[320px] border border-white/10 rounded-full"></div>
                 <div className="absolute w-[560px] h-[560px] border border-white/10 rounded-full"></div>
                 <div className="absolute w-[760px] h-[760px] border border-white/5 rounded-full"></div>
              </div>

              {/* Central Core */}
              <div className="relative z-30 w-56 h-56 rounded-full figma-glass flex items-center justify-center shadow-[0_0_150px_rgba(118,60,172,0.7)] floating group">
                 <div className="flex flex-col items-center px-4 text-center">
                   <DSLogo className="w-24 h-24 group-hover:scale-110 transition-all duration-700 mb-2" />
                   <span className="font-black tracking-[0.2em] text-[10px] text-white/70 uppercase">DEBOJYOTI SAHA</span>
                 </div>
              </div>

              {/* Inner Orbit (Layer 1) */}
              {skillsLayer1.map((skill, i) => (
                <div key={`l1-${i}`} className="orbit-item" style={{ animation: `orbit-inner ${skill.duration} linear infinite`, animationDelay: `-${i * 3}s` }}>
                   <div className="flex flex-col items-center gap-2 group cursor-pointer">
                      <div className="w-10 h-10 rounded-full bg-[#1A0B2E] border border-white/20 flex items-center justify-center text-white group-hover:scale-125 transition-all">
                        <skill.icon size={16} />
                      </div>
                      <span className="text-[7px] font-bold text-white opacity-0 group-hover:opacity-100 transition-opacity uppercase">{skill.label}</span>
                   </div>
                </div>
              ))}

              {/* Outer Orbit (Layer 2) */}
              {skillsLayer2.map((skill, i) => (
                <div key={`l2-${i}`} className="orbit-item" style={{ animation: `orbit-outer ${skill.duration} linear infinite`, animationDelay: `-${i * 4}s` }}>
                   <div className="flex flex-col items-center gap-2 group cursor-pointer">
                      <div className="w-14 h-14 rounded-full bg-[#1A0B2E] border border-purple-500/30 flex items-center justify-center text-purple-400 group-hover:bg-purple-600 group-hover:text-white transition-all">
                        <skill.icon size={22} />
                      </div>
                      <span className="text-[8px] font-bold text-white opacity-0 group-hover:opacity-100 transition-opacity uppercase">{skill.label}</span>
                   </div>
                </div>
              ))}

              {/* Far Orbit (Layer 3) */}
              {skillsLayer3.map((skill, i) => (
                <div key={`l3-${i}`} className="orbit-item" style={{ animation: `orbit-far ${skill.duration} linear infinite`, animationDelay: `-${i * 5}s` }}>
                   <div className="flex flex-col items-center gap-2 group cursor-pointer">
                      <div className="w-12 h-12 rounded-full bg-[#1A0B2E] border border-white/10 flex items-center justify-center text-zinc-500 group-hover:text-white group-hover:border-white transition-all">
                        <skill.icon size={18} />
                      </div>
                      <span className="text-[8px] font-bold text-white opacity-0 group-hover:opacity-100 transition-opacity uppercase">{skill.label}</span>
                   </div>
                </div>
              ))}
           </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 lg:py-40 px-6 lg:px-12 reveal-on-scroll">
        <div className="max-w-[1440px] mx-auto">
          <div className="mb-16 lg:mb-32">
             <span className="font-poppins text-[#9857D3] font-semibold text-xs lg:text-[16px] tracking-[0.3em] uppercase mb-4 block">Personal Lab Portfolio</span>
             <h2 className="font-poppins text-white font-semibold text-3xl lg:text-[36px] tracking-[0.02em] uppercase">Selected Case Studies</h2>
          </div>

          <div className="space-y-24 lg:space-y-64">
            {PROJECTS.map((project, idx) => {
              const isEven = idx % 2 === 0;
              const projectImages = [
                "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=800",
                "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800",
                "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&q=80&w=800",
              ];
              
              return (
                <div key={idx} className={`flex flex-col lg:flex-row items-center gap-8 lg:gap-20 ${!isEven ? 'lg:flex-row-reverse' : ''}`}>
                   <div className="relative flex-none w-full lg:w-[582px] h-[240px] lg:h-[341px] group overflow-hidden rounded-[15px] bg-[#2B0B3A] shadow-2xl border border-white/5 transition-all duration-700 hover:scale-[1.02]">
                      <div className="absolute inset-0 bg-gradient-to-br from-[#2B215A]/80 to-transparent z-10 opacity-40"></div>
                      <img 
                        src={projectImages[idx % projectImages.length]} 
                        alt={project.title} 
                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110"
                      />
                      <div className="absolute top-6 lg:top-8 left-6 lg:left-8 z-20">
                         <div className="w-10 h-10 lg:w-14 lg:h-14 figma-glass flex items-center justify-center text-white border border-[#693B93]">
                            <Trophy size={18} />
                         </div>
                      </div>
                   </div>

                   <div className={`flex-none w-full lg:w-[669px] relative z-20 ${isEven ? 'lg:-ml-20' : 'lg:-mr-20'}`}>
                      <div className="figma-glass p-8 lg:p-14 transition-all duration-700 hover:shadow-[0_40px_100px_-20px_rgba(118,60,172,0.4)]">
                        <span className="text-[#9857D3] font-poppins font-bold text-[10px] lg:text-sm tracking-widest mb-2 block uppercase">Medical Tech Case Study</span>
                        <h3 className="font-poppins text-xl lg:text-[34px] font-semibold text-[#CCD6F6] mb-6 lg:mb-8 leading-tight tracking-[0.02em] break-words overflow-hidden">{project.title}</h3>
                        <p className="font-poppins text-sm lg:text-[18px] font-medium text-[#CCD6F6] leading-relaxed mb-8 lg:mb-10 opacity-80 break-words overflow-hidden">
                          {project.description}
                        </p>
                        <div className="flex flex-wrap gap-2 lg:gap-4 mb-8 lg:mb-12">
                           {project.tags.map((tag, t) => (
                             <span key={t} className="px-3 py-1 lg:px-5 lg:py-2 rounded-xl bg-[#2C1250] border border-[#693B93]/40 text-[8px] lg:text-[9px] font-black uppercase tracking-widest text-zinc-300">
                               {tag}
                             </span>
                           ))}
                        </div>
                        <div className="flex items-center gap-6 lg:gap-10">
                           <button className="flex items-center gap-3 lg:gap-4 text-[9px] lg:text-[10px] font-black uppercase tracking-[0.3em] text-white hover:text-[#763CAC] transition-all">
                             EXPLORE DETAILS <ExternalLink size={16} />
                           </button>
                        </div>
                      </div>
                   </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 lg:py-40 px-6 lg:px-12 relative reveal-on-scroll">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-[#763CAC]/30 to-transparent"></div>
        <div className="max-w-[1440px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-32">
            <div>
              <h2 className="font-preahvihear text-xl lg:text-[25px] tracking-[0.02em] uppercase mb-8 lg:mb-16">Get In Touch</h2>
              <p className="font-preahvihear text-md lg:text-[16px] leading-relaxed text-white opacity-70 mb-12 lg:mb-20 max-w-lg tracking-[0.02em] break-words overflow-hidden">
                Seeking professional clinical tech or digital development partnerships. Let's create something meaningful together. <span className="text-white font-bold italic underline decoration-[#763CAC] underline-offset-8">Reach out.</span>
              </p>
              <div className="mb-12 lg:mb-20">
                 <a href={`mailto:${SOCIAL_LINKS.email}`} className="font-preahvihear text-xl lg:text-4xl text-zinc-100 hover:text-[#763CAC] transition-all duration-500 overflow-hidden relative inline-block group break-all">
                    <span className="block translate-y-0 lg:group-hover:-translate-y-full transition-transform duration-500">{SOCIAL_LINKS.email}</span>
                    <span className="hidden lg:block absolute top-full left-0 text-[#763CAC] group-hover:-translate-y-full transition-transform duration-500">Send an Email →</span>
                 </a>
              </div>
              <div className="flex items-center gap-6 lg:gap-8">
                <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="w-12 h-12 lg:w-14 lg:h-14 figma-glass flex items-center justify-center text-zinc-400 hover:text-white hover:scale-110 transition-all shadow-xl"><Linkedin size={24} /></a>
                <a href={SOCIAL_LINKS.github} target="_blank" rel="noopener noreferrer" className="w-12 h-12 lg:w-14 lg:h-14 figma-glass flex items-center justify-center text-zinc-400 hover:text-white hover:scale-110 transition-all shadow-xl"><Github size={24} /></a>
                <a href={`mailto:${SOCIAL_LINKS.email}`} className="w-12 h-12 lg:w-14 lg:h-14 figma-glass flex items-center justify-center text-zinc-400 hover:text-white hover:scale-110 transition-all shadow-xl"><Mail size={24} /></a>
              </div>
            </div>
            <div className="bg-[#1A0B2E]/40 p-8 lg:p-16 rounded-[25px] border border-white/5 shadow-2xl backdrop-blur-xl relative overflow-hidden">
              {formStatus === 'success' ? (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#1A0B2E]/90 z-30 animate-in fade-in zoom-in duration-300 px-8">
                  <CheckCircle size={64} className="text-green-500 mb-6 animate-bounce" />
                  <h3 className="text-xl lg:text-2xl font-bold text-white mb-2 font-poppins text-center">Dispatch Successful!</h3>
                  <p className="text-zinc-400 font-poppins text-center text-sm lg:text-md">I've received your message and will respond shortly.</p>
                </div>
              ) : (
                <form ref={formRef} className="space-y-6 lg:space-y-10" onSubmit={handleFormSubmit}>
                  <div className="space-y-2 lg:space-y-4">
                    <label className="text-[10px] lg:text-[11px] font-bold uppercase tracking-[0.2em] text-zinc-500 block">Name</label>
                    <input name="from_name" type="text" required className="w-full bg-white/5 border border-white/10 rounded-xl p-4 lg:p-5 text-white outline-none focus:border-[#763CAC]/50 transition-all placeholder:text-zinc-800" placeholder="e.g. Debojyoti Saha" />
                  </div>
                  <div className="space-y-2 lg:space-y-4">
                    <label className="text-[10px] lg:text-[11px] font-bold uppercase tracking-[0.2em] text-zinc-500 block">Work Email</label>
                    <input name="from_email" type="email" required className="w-full bg-white/5 border border-white/10 rounded-xl p-4 lg:p-5 text-white outline-none focus:border-[#763CAC]/50 transition-all placeholder:text-zinc-800" placeholder="debojyoti.bme@gmail.com" />
                  </div>
                  <div className="space-y-2 lg:space-y-4">
                    <label className="text-[10px] lg:text-[11px] font-bold uppercase tracking-[0.2em] text-zinc-500 block">Message Body</label>
                    <textarea name="message" required className="w-full bg-white/5 border border-white/10 rounded-xl p-4 lg:p-5 text-white outline-none focus:border-[#763CAC]/50 transition-all min-h-[140px] lg:min-h-[160px] placeholder:text-zinc-800" placeholder="Collaboration ideas or inquiries..."></textarea>
                  </div>
                  <button 
                    type="submit" 
                    disabled={formStatus === 'sending'}
                    className="w-full py-4 lg:py-5 bg-white text-black font-black uppercase tracking-[0.3em] lg:tracking-[0.4em] text-[10px] lg:text-xs rounded-xl hover:bg-[#763CAC] hover:text-white hover:scale-[1.02] transition-all shadow-2xl flex items-center justify-center gap-3 disabled:opacity-70"
                  >
                    {formStatus === 'sending' ? (
                      <>
                        <Loader2 className="animate-spin" size={18} />
                        PROCESSING...
                      </>
                    ) : (
                      'SEND DISPATCH'
                    )}
                  </button>
                  {formStatus === 'error' && (
                    <p className="text-red-500 text-[10px] font-bold uppercase tracking-widest text-center">Dispatch failed. Please retry.</p>
                  )}
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 lg:py-24 px-6 lg:px-12 border-t border-white/5 bg-[#1A0B2E]/60">
        <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row justify-between items-center gap-12 lg:gap-16">
          <div className="flex flex-col items-center md:items-start gap-4 lg:gap-6">
            <div className="flex items-center gap-4 group">
              <DSLogo className="w-8 h-8 lg:w-10 lg:h-10 group-hover:rotate-12 transition-transform" />
              <div className="text-2xl lg:text-3xl font-black italic tracking-tighter text-white uppercase">DEBOJYOTI<span className="text-[#763CAC]">.</span>SAHA</div>
            </div>
            <p className="text-zinc-600 text-[9px] lg:text-[10px] font-bold uppercase tracking-[0.3em] text-center md:text-left opacity-70 leading-relaxed">
              Senior Biomedical Engineer & <br className="hidden md:block" /> Software Architect
            </p>
          </div>
          <div className="flex flex-col items-center md:items-end gap-10 lg:gap-12 text-[9px] lg:text-[10px] font-bold text-zinc-500 uppercase tracking-[0.3em] lg:tracking-[0.4em]">
             <div className="flex flex-wrap justify-center gap-6 lg:gap-10 px-4">
                {navItems.map((item) => (
                  <a key={item.id} onClick={() => scrollToSection(item.id)} className="hover:text-white transition-colors cursor-pointer whitespace-nowrap">{item.name}</a>
                ))}
             </div>
             <div className="opacity-50 flex flex-col lg:flex-row items-center gap-4 text-center">
               <div className="flex items-center gap-2">
                 <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                 Debojyoti Saha © 2026
               </div>
               <span className="hidden lg:inline text-zinc-700">|</span>
               <span className="break-words">Built with Precision in Kolkata, India</span>
             </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
