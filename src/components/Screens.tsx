import { motion } from 'motion/react';
import { ArrowRight, ExternalLink, Github, Mail, Phone, MessageCircle, Copy, Check, Download, Code2, Database, Globe, Youtube, Facebook, Users, GraduationCap, BookOpen, Building2, Heart } from 'lucide-react';
import { useState } from 'react';
import { Project, Skill } from '../types';

// --- HOME SCREEN ---
export const HomeScreen = ({ onNavigate }: { onNavigate: (screen: any) => void }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.1 }}
    transition={{ duration: 0.8 }}
    className="min-h-screen flex flex-col justify-center px-6 md:px-20 pt-32 pb-32"
  >
    <div className="max-w-6xl mx-auto w-full">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end mb-20">
        <div className="lg:col-span-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-3 mb-8"
          >
            <span className="w-12 h-[1px] bg-[var(--accent)]" />
            <span className="text-[var(--accent)] font-mono text-[10px] uppercase tracking-[0.4em]">Software Engineering Student & Educator</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-6xl md:text-9xl font-display font-bold tracking-tight leading-[0.9] mb-10"
          >
            Crafting <span className="font-normal text-[var(--accent)]">purposeful</span> digital experiences.
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-xl md:text-2xl text-[var(--muted)] max-w-2xl mb-12 leading-relaxed"
          >
            I am <span className="text-[var(--ink)] font-medium">Sharif Uddin</span>, a software engineering student dedicated to building high-performance mobile and web applications that solve real-world problems.
          </motion.p>

          <div className="flex flex-wrap gap-6">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onNavigate('projects')}
              className="bg-[var(--accent)] text-white px-10 py-5 rounded-full font-bold flex items-center gap-3 shadow-2xl shadow-[var(--accent-glow)]"
            >
              View Works <ArrowRight size={20} />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onNavigate('contact')}
              className="glass px-10 py-5 rounded-full font-bold flex items-center gap-3"
            >
              Get in Touch
            </motion.button>
          </div>
        </div>

        <div className="lg:col-span-4 hidden lg:block">
          <div className="space-y-4">
            <div className="glass p-6 rounded-[2rem] border-l-4 border-l-[var(--accent)]">
              <p className="text-[10px] font-mono uppercase tracking-widest opacity-40 mb-2">Current Focus</p>
              <p className="font-medium">Flutter & React Ecosystems</p>
            </div>
            <div className="glass p-6 rounded-[2rem] border-l-4 border-l-amber-500">
              <p className="text-[10px] font-mono uppercase tracking-widest opacity-40 mb-2">Community</p>
              <p className="font-medium">Executive Member @ PUSAJ</p>
            </div>
            <div className="glass p-6 rounded-[2rem] border-l-4 border-l-rose-500">
              <p className="text-[10px] font-mono uppercase tracking-widest opacity-40 mb-2">Initiative</p>
              <p className="font-medium">Founder @ Pathon-পাঠন</p>
            </div>
          </div>
        </div>
      </div>

    </div>
  </motion.div>
);

// --- ABOUT SCREEN ---
export const AboutScreen = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.8 }}
      className="px-6 md:px-20 py-32 max-w-7xl mx-auto min-h-screen flex items-center"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 items-start">
        <div className="lg:col-span-7">
          <h2 className="text-5xl md:text-8xl font-display font-bold mb-12">The <span className="text-[var(--accent)] font-normal">Story</span>.</h2>
          <div className="space-y-8 text-xl text-[var(--muted)] leading-relaxed font-light">
            <p>
              I am a Software Engineering student at the <span className="text-[var(--ink)] font-medium">University of Frontier Technology, Bangladesh</span>. My journey is defined by a relentless pursuit of technical excellence and a deep-seated desire to share knowledge.
            </p>
            <p>
              Beyond the code, I am an educator and community leader. Through <span className="text-[var(--ink)] font-medium">Pathon-পাঠন</span>, I bridge the gap between complex concepts and student understanding. My work with <span className="text-[var(--ink)] font-medium">PUSAJ</span> and <span className="text-[var(--ink)] font-medium">Tadabbur</span> reflects my commitment to social welfare and spiritual reflection.
            </p>
            <p>
              I believe that technology is most powerful when it serves a greater purpose—whether it's simplifying a business process or fostering a community of learners.
            </p>
          </div>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="glass p-8 rounded-[2.5rem]">
              <h4 className="text-4xl font-display text-[var(--accent)] mb-2">BSc</h4>
              <p className="text-[10px] font-mono uppercase tracking-widest opacity-50">Software Engineering</p>
            </div>
            <div className="glass p-8 rounded-[2.5rem]">
              <h4 className="text-4xl font-display text-amber-500 mb-2">Exec</h4>
              <p className="text-[10px] font-mono uppercase tracking-widest opacity-50">Community Leader</p>
            </div>
            <div className="glass p-8 rounded-[2.5rem]">
              <h4 className="text-4xl font-display text-rose-500 mb-2">Edu</h4>
              <p className="text-[10px] font-mono uppercase tracking-widest opacity-50">Content Creator</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-12">
          <div className="glass p-10 rounded-[2.5rem] space-y-8">
            <h3 className="text-2xl font-display font-bold mb-6">Personal Details</h3>
            <div className="grid grid-cols-1 gap-6">
              <div>
                <p className="text-[10px] font-mono uppercase tracking-widest opacity-40 mb-1">Full Name</p>
                <p className="text-lg font-medium">Sharif Uddin</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-[10px] font-mono uppercase tracking-widest opacity-40 mb-1">Date of Birth</p>
                  <p className="text-lg font-medium">March 20, 2004</p>
                </div>
                <div>
                  <p className="text-[10px] font-mono uppercase tracking-widest opacity-40 mb-1">Birthplace</p>
                  <p className="text-lg font-medium">Sherpur, BD</p>
                </div>
              </div>
              <div>
                <p className="text-[10px] font-mono uppercase tracking-widest opacity-40 mb-1">Father's Name</p>
                <p className="text-lg font-medium">Md. Abdul Majid</p>
              </div>
              <div>
                <p className="text-[10px] font-mono uppercase tracking-widest opacity-40 mb-1">Mother's Name</p>
                <p className="text-lg font-medium">Mst. Rani Begum</p>
              </div>
            </div>
          </div>

          <motion.button
            whileHover={{ y: -5 }}
            whileTap={{ scale: 0.98 }}
            className="w-full bg-[var(--ink)] text-[var(--bg)] py-6 rounded-[2rem] flex items-center justify-center gap-3 font-bold shadow-2xl"
          >
            <Download size={20} /> Get Full Resume
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

// --- PROJECTS SCREEN ---
export const ProjectsScreen = () => {
  const projects: Project[] = [
    {
      id: '1',
      title: 'Weather App',
      description: 'A real-time weather tracking application with beautiful animations and location-based updates.',
      technologies: ['Flutter', 'OpenWeather API', 'Dart'],
      githubUrl: '#',
      imageUrl: 'https://picsum.photos/seed/weather/800/600',
    },
    {
      id: '2',
      title: 'Supershop Management',
      description: 'A comprehensive management system for retail stores with inventory tracking and sales reporting.',
      technologies: ['Flutter', 'Firebase', 'Cloud Functions'],
      githubUrl: '#',
      imageUrl: 'https://picsum.photos/seed/shop/800/600',
    },
    {
      id: '3',
      title: 'Iron Will Motivation',
      description: 'A daily motivation app featuring curated quotes, habit tracking, and push notifications.',
      technologies: ['Flutter', 'MySQL', 'Local Notifications'],
      githubUrl: '#',
      imageUrl: 'https://picsum.photos/seed/motivation/800/600',
    },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.8 }}
      className="px-6 md:px-20 py-32 max-w-7xl mx-auto"
    >
      <div className="mb-20">
        <h2 className="text-5xl md:text-8xl font-display font-bold mb-6 tracking-tight">Selected <span className="text-[var(--accent)] font-normal">Works</span>.</h2>
        <p className="text-xl text-[var(--muted)] max-w-xl font-light">A curated collection of digital solutions, educational platforms, and community initiatives.</p>
      </div>
      
      {/* Main Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-32">
        {projects.map((project, index) => (
          <motion.div 
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="glass rounded-[2.5rem] overflow-hidden group hover:border-[var(--accent)]/30 transition-all duration-500 flex flex-col"
          >
            <div className="aspect-[4/3] overflow-hidden relative">
              <img 
                src={project.imageUrl} 
                alt={project.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg)]/80 to-transparent opacity-60" />
              <div className="absolute top-6 right-6">
                <div className="glass p-3 rounded-2xl text-white/50 group-hover:text-[var(--accent)] transition-colors">
                  <ExternalLink size={18} />
                </div>
              </div>
            </div>
            <div className="p-10 flex flex-col flex-1">
              <div className="flex flex-wrap gap-2 mb-4">
                {project.technologies.slice(0, 2).map(tech => (
                  <span key={tech} className="text-[9px] font-mono uppercase tracking-widest bg-white/5 px-2 py-1 rounded-full opacity-50">
                    {tech}
                  </span>
                ))}
              </div>
              <h3 className="text-2xl font-bold mb-4 group-hover:text-[var(--accent)] transition-colors">{project.title}</h3>
              <p className="text-[var(--muted)] text-sm mb-8 leading-relaxed font-light">
                {project.description}
              </p>
              <div className="mt-auto flex gap-3">
                <button className="flex-1 bg-[var(--ink)] text-[var(--bg)] py-4 rounded-2xl font-bold text-xs uppercase tracking-widest hover:opacity-90 transition-opacity">
                  View Details
                </button>
                <button className="glass px-5 rounded-2xl hover:text-[var(--accent)] transition-colors">
                  <Github size={18} />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Bento Section: Initiatives & Community */}
      <div className="space-y-32">
        {/* Educational Section */}
        <section>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3 mb-6">
                <GraduationCap className="text-[var(--accent)]" size={24} />
                <span className="text-[var(--accent)] font-mono text-[10px] uppercase tracking-[0.3em]">Educational Initiative</span>
              </div>
              <h2 className="text-4xl md:text-6xl font-display font-bold mb-4">Pathon-<span className="text-[var(--accent)] font-normal">পাঠন</span>.</h2>
              <p className="text-lg text-[var(--muted)] font-light">Bridging the gap between complex academic concepts and student understanding through multi-platform content.</p>
            </div>
            <a href="https://www.youtube.com/@pathon24" target="_blank" rel="noreferrer" className="glass px-8 py-4 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-[var(--accent)] hover:text-white transition-all">Explore Platform</a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <InitiativeCard 
              icon={<Facebook size={24} />}
              title="Educational Page"
              description="Academic resources and learning materials shared daily."
              link="https://facebook.com/profile.php?id=61559497376009"
              color="blue"
              label="Social Media"
            />
            <InitiativeCard 
              icon={<Users size={24} />}
              title="Learning Community"
              description="A collaborative space for students to support each other."
              link="https://facebook.com/groups/1490179974905397"
              color="indigo"
              label="Community"
            />
            <InitiativeCard 
              icon={<Youtube size={24} />}
              title="YouTube Channel"
              description="In-depth video tutorials and academic walkthroughs."
              link="https://www.youtube.com/@pathon24"
              color="red"
              label="Video Platform"
            />
          </div>
        </section>

        {/* Islamic & Social Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <section className="glass p-12 rounded-[3rem] border-l-8 border-l-emerald-500">
            <div className="flex items-center gap-3 mb-8">
              <BookOpen className="text-emerald-500" size={24} />
              <span className="text-emerald-500 font-mono text-[10px] uppercase tracking-[0.3em]">Islamic Initiative</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">Tadabbur.</h2>
            <p className="text-[var(--muted)] text-lg mb-10 font-light leading-relaxed">
              Sharing reflection-based Islamic educational content and awareness knowledge for students and the general public.
            </p>
            <a 
              href="https://www.facebook.com/profile.php?id=61588483830456" 
              target="_blank" 
              rel="noreferrer"
              className="inline-flex items-center gap-3 bg-emerald-500 text-white px-8 py-4 rounded-2xl font-bold text-xs uppercase tracking-widest hover:bg-emerald-600 transition-colors"
            >
              Visit Platform <ExternalLink size={14} />
            </a>
          </section>

          <section className="glass p-12 rounded-[3rem] border-l-8 border-l-rose-500">
            <div className="flex items-center gap-3 mb-8">
              <Heart className="text-rose-500" size={24} />
              <span className="text-rose-500 font-mono text-[10px] uppercase tracking-[0.3em]">Social Work</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-2">PUSAJ.</h2>
            <p className="text-rose-500 text-[10px] font-mono uppercase tracking-[0.2em] mb-6">Executive Committee Member</p>
            <p className="text-[var(--muted)] text-lg mb-10 font-light leading-relaxed">
              Supporting students from public universities of Jhenaigati through academic collaboration and community initiatives.
            </p>
            <a 
              href="https://www.facebook.com/people/Public-University-Students-Association-of-Jhenaigati/100064290332623/" 
              target="_blank" 
              rel="noreferrer"
              className="inline-flex items-center gap-3 bg-rose-500 text-white px-8 py-4 rounded-2xl font-bold text-xs uppercase tracking-widest hover:bg-rose-600 transition-colors"
            >
              Association Page <ExternalLink size={14} />
            </a>
          </section>
        </div>
      </div>
    </motion.div>
  );
};

const InitiativeCard = ({ icon, title, description, link, color, label }: any) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="glass p-10 rounded-[2.5rem] flex flex-col h-full group"
  >
    <div className={`w-14 h-14 rounded-2xl bg-${color}-500/10 flex items-center justify-center text-${color}-500 mb-8 group-hover:scale-110 transition-transform`}>
      {icon}
    </div>
    <span className="text-[9px] font-mono uppercase tracking-widest opacity-30 mb-2">{label}</span>
    <h3 className="text-xl font-bold mb-4">{title}</h3>
    <p className="text-[var(--muted)] text-sm mb-8 font-light leading-relaxed">{description}</p>
    <a 
      href={link} 
      target="_blank" 
      rel="noreferrer"
      className="mt-auto text-[var(--accent)] text-[10px] font-mono uppercase tracking-widest flex items-center gap-2 hover:gap-4 transition-all"
    >
      Visit <ArrowRight size={14} />
    </a>
  </motion.div>
);

// --- CONTACT SCREEN ---
export const ContactScreen = () => {
  const [copied, setCopied] = useState<string | null>(null);

  const copyToClipboard = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    setCopied(type);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.8 }}
      className="min-h-screen flex flex-col justify-center px-6 md:px-20 py-32 max-w-7xl mx-auto"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">
        <div className="lg:col-span-7">
          <h2 className="text-6xl md:text-9xl font-display font-bold mb-12 tracking-tight leading-[0.9]">Let's <span className="text-[var(--accent)] font-normal">collaborate</span>.</h2>
          <p className="text-2xl text-[var(--muted)] leading-relaxed font-light mb-16 max-w-xl">
            Whether you have a project in mind, want to discuss an educational initiative, or just want to say hi—I'm always open to meaningful conversations.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <ContactItem 
              icon={<Mail size={20} />} 
              label="Email" 
              value="mdsharifuddin293@gmail.com" 
              onCopy={() => copyToClipboard('mdsharifuddin293@gmail.com', 'email')}
              isCopied={copied === 'email'}
            />
            <ContactItem 
              icon={<Phone size={20} />} 
              label="Phone" 
              value="+880 1992 309545" 
              onCopy={() => copyToClipboard('+8801992309545', 'phone')}
              isCopied={copied === 'phone'}
            />
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="glass p-10 rounded-[3rem] flex flex-col items-center text-center group">
            <div className="w-20 h-20 rounded-3xl bg-[var(--accent)]/10 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
              <MessageCircle size={32} className="text-[var(--accent)]" />
            </div>
            <h3 className="text-2xl font-bold mb-3">WhatsApp</h3>
            <p className="text-[var(--muted)] text-sm mb-10 font-light">Direct line for quick chats and urgent inquiries.</p>
            <a 
              href="https://wa.me/8801992309545" 
              target="_blank" 
              rel="noreferrer"
              className="w-full py-5 bg-[var(--accent)] text-white rounded-2xl font-bold uppercase tracking-widest text-[10px] hover:opacity-90 transition-opacity shadow-2xl shadow-[var(--accent-glow)]"
            >
              Send Message
            </a>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <SocialLink 
              icon={<Facebook size={20} />}
              label="Facebook"
              href="https://www.facebook.com/sharifuddin95"
            />
            <SocialLink 
              icon={<Youtube size={20} />}
              label="YouTube"
              href="https://www.youtube.com/@sharifuddin24"
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const SocialLink = ({ icon, label, href }: any) => (
  <a 
    href={href}
    target="_blank"
    rel="noreferrer"
    className="glass p-8 rounded-[2rem] flex flex-col items-center justify-center gap-4 group hover:border-[var(--accent)]/30 transition-all"
  >
    <div className="text-[var(--muted)] group-hover:text-[var(--accent)] transition-colors">
      {icon}
    </div>
    <span className="text-[10px] font-mono uppercase tracking-widest opacity-40">{label}</span>
  </a>
);

function ContactItem({ icon, label, value, onCopy, isCopied }: { icon: any, label: string, value: string, onCopy: () => void, isCopied: boolean }) {
  return (
    <div className="glass p-5 rounded-2xl flex items-center justify-between group">
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-[var(--accent)]">
          {icon}
        </div>
        <div>
          <p className="text-[10px] font-bold uppercase tracking-widest opacity-40">{label}</p>
          <p className="font-medium">{value}</p>
        </div>
      </div>
      <button 
        onClick={onCopy}
        className="p-2 hover:bg-white/5 rounded-lg transition-colors"
      >
        {isCopied ? <Check size={18} className="text-green-500" /> : <Copy size={18} className="opacity-20 group-hover:opacity-100 transition-opacity" />}
      </button>
    </div>
  );
}
