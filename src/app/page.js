"use client";

import React from 'react';
import { 
  Database, 
  BarChart3, 
  FileSearch, 
  Github, 
  Linkedin, 
  Mail, 
  ExternalLink, 
  ChevronRight,
  Code2,
  LineChart,
  ClipboardCheck,
  Download
} from 'lucide-react';

const Portfolio = () => {
  return (
    <div className="min-h-screen bg-[#0B0F19] text-[#E5E7EB] font-sans selection:bg-[#3B82F6] selection:text-white antialiased">
      {/* Navigation */}
      <nav className="fixed w-full z-50 bg-[#0B0F19]/80 backdrop-blur-xl border-b border-gray-800/50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <span className="text-2xl font-black tracking-tighter text-[#3B82F6]">AS<span className="text-white">.</span></span>
          <div className="hidden md:flex space-x-8 text-sm font-semibold tracking-wide">
            {['About', 'Skills', 'Projects', 'Contact'].map((item) => (
              <a 
                key={item}
                href={`#${item.toLowerCase()}`} 
                className="hover:text-[#3B82F6] transition-colors duration-300 relative group"
              >
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#3B82F6] transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
          </div>
        </div>
      </nav>

      <main>
        {/* Hero Section */}
        <section className="relative pt-40 pb-24 px-6 overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-[#3B82F6]/10 blur-[120px] rounded-full" />
          
          <div className="max-w-6xl mx-auto relative z-10">
            <div className="flex flex-col md:flex-row items-center gap-16">
              <div className="flex-1 text-center md:text-left">
                <div className="inline-block px-3 py-1 mb-6 border border-[#3B82F6]/30 rounded-full bg-[#3B82F6]/5">
                  <span className="text-[#3B82F6] font-bold tracking-widest uppercase text-[10px]">Aspiring Data Analyst</span>
                </div>
                <h1 className="text-6xl md:text-8xl font-black mb-8 text-white leading-[0.9] tracking-tight">
                  Abhinav <br /><span className="text-[#3B82F6]">Shandilya</span>
                </h1>
                <p className="text-lg text-gray-400 mb-10 max-w-xl leading-relaxed">
                  Turning data into insights through SQL, dashboards, and analytics. Building solutions with real-world datasets to solve complex business problems.
                </p>
                <div className="flex flex-wrap justify-center md:justify-start gap-5">
                  <a href="#projects" className="group bg-[#3B82F6] hover:bg-[#2563EB] text-white px-8 py-4 rounded-xl font-bold transition-all duration-300 shadow-xl shadow-[#3B82F6]/20 hover:-translate-y-1 flex items-center gap-2">
                    View Projects
                    <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
                  </a>
                  <a 
                    href="/resume.pdf" 
                    download="Abhinav_Shandilya_Resume.pdf"
                    className="group border border-gray-700 hover:border-[#3B82F6] px-8 py-4 rounded-xl font-bold transition-all duration-300 hover:-translate-y-1 flex items-center gap-2 hover:bg-[#3B82F6]/5"
                  >
                    <Download size={18} className="group-hover:translate-y-0.5 transition-transform" />
                    Download Resume
                  </a>
                </div>
              </div>
              
              <div className="relative group">
                <div className="absolute inset-0 bg-[#3B82F6] rounded-3xl rotate-6 opacity-10 group-hover:rotate-12 transition-transform duration-500" />
                <div className="w-64 h-64 md:w-80 md:h-80 relative bg-[#111827] rounded-3xl overflow-hidden border border-gray-800 shadow-2xl z-10">
                  <img 
                    src="/profile.jpg" 
                    alt="Abhinav Shandilya" 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                    onError={(e) => { e.currentTarget.src = "https://ui-avatars.com/api/?name=Abhinav+Shandilya&background=111827&color=3B82F6&size=400"; }}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-32 px-6 bg-[#111827]/30 border-y border-gray-800/50">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-20 items-center">
              <div>
                <h2 className="text-4xl font-black mb-8 text-white tracking-tight">The <span className="text-[#3B82F6]">Mission.</span></h2>
                <div className="space-y-6 text-gray-400 text-lg leading-relaxed font-medium">
                  <p>
                    I am a recent B.Tech graduate in Electronics and Communication Engineering from SRM University (2025), dedicated to the craft of Data Analytics.
                  </p>
                  <p>
                    I specialize in identifying patterns within raw datasets and translating them into actionable visual stories through SQL and modern BI tools.
                  </p>
                </div>
                
                <div className="mt-12 p-8 bg-[#111827] border border-gray-800 rounded-3xl relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-[#3B82F6]/5 blur-3xl rounded-full" />
                  <h3 className="text-white font-bold mb-3 text-sm tracking-widest uppercase opacity-50">Education</h3>
                  <p className="text-[#3B82F6] text-xl font-black mb-1">B.Tech in ECE</p>
                  <p className="text-gray-400 font-bold">SRM University • 2025</p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6">
                {[
                  { title: "Analytical Thinking", desc: "Breaking down complex datasets into logical business components.", icon: <ClipboardCheck size={20} className="text-[#3B82F6]"/> },
                  { title: "Data Storytelling", desc: "Communicating technical findings to non-technical stakeholders.", icon: <LineChart size={20} className="text-[#3B82F6]"/> },
                  { title: "Dashboard Dev", desc: "Building interactive, real-time monitors for business KPIs.", icon: <BarChart3 size={20} className="text-[#3B82F6]"/> }
                ].map((item, i) => (
                  <div key={i} className="p-8 bg-[#0B0F19] border border-gray-800 rounded-2xl hover:border-[#3B82F6]/50 hover:bg-[#3B82F6]/5 transition-all duration-300 hover:-translate-x-2">
                    <div className="mb-4">{item.icon}</div>
                    <h4 className="text-white font-bold text-lg mb-2">{item.title}</h4>
                    <p className="text-sm text-gray-500 leading-relaxed font-medium">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="py-32 px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-20">
              <h2 className="text-4xl font-black text-white mb-4 tracking-tight">Technical <span className="text-[#3B82F6]">Stack.</span></h2>
              <div className="h-1.5 w-24 bg-[#3B82F6] mx-auto rounded-full" />
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <SkillCard icon={<Database />} title="Databases" skills={["MySQL", "PostgreSQL", "Complex Joins", "Window Functions"]} />
              <SkillCard icon={<BarChart3 />} title="Visualization" skills={["Power BI", "Tableau", "Excel", "Data Storytelling"]} />
              <SkillCard icon={<Code2 />} title="Programming" skills={["Python", "Pandas", "NumPy", "Automation"]} />
              <SkillCard icon={<LineChart />} title="Business" skills={["Churn Analysis", "Attrition Metrics", "Risk Analysis"]} />
              <SkillCard icon={<ClipboardCheck />} title="Workflow" skills={["EDA", "Data Validation", "Cleaning", "Reporting"]} />
              <SkillCard icon={<FileSearch />} title="Tools" skills={["Git/GitHub", "Jupyter", "Excel Solver", "Pivot Tables"]} />
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-32 px-6 bg-[#111827]/30">
          <div className="max-w-6xl mx-auto">
            <div className="mb-16 text-center md:text-left">
              <h2 className="text-4xl font-black text-white mb-4 tracking-tight">Recent <span className="text-[#3B82F6]">Work.</span></h2>
              <p className="text-gray-400 font-medium">Direct applications of analytical logic.</p>
            </div>

            <div className="grid md:grid-cols-2 gap-10">
              <ProjectCard 
                title="Business Performance Analytics"
                desc="Identified revenue variation trends across regions and underperforming product categories using advanced Power BI modeling."
                tags={["SQL", "Power BI", "DAX"]}
                image="/projects/business-analytics.jpg"
                link="https://github.com/AbhinavShandilya13/apex-business-analysis-powerbi"
              />
              <ProjectCard 
                title="HR Workforce Analytics"
                desc="Automated attrition tracking and workforce distribution reporting using Python integration."
                tags={["Python", "Tableau", "Automation"]}
                image="/projects/hr-workforce.jpg"
                link="https://github.com/AbhinavShandilya13/hr-attrition-dashboard"
              />
              <ProjectCard 
                title="Customer Churn Segmentation"
                desc="Detailed behavioral analysis of customer churn risk using SQL window functions and Python visualizations."
                tags={["SQL", "Python", "EDA"]}
                image="/projects/customer-churn.jpg"
                link="https://github.com/AbhinavShandilya13/bank-customer-churn-analysis"
              />
              <ProjectCard 
                title="Pricing Data Validation"
                desc="Complex data cleaning and anomaly detection project focusing on dataset integrity and price optimization."
                tags={["PostgreSQL", "Data Cleaning"]}
                image="/projects/airbnb-validation.jpg"
                link="https://github.com/AbhinavShandilya13/airbnb-data-validation-sql"
              />
            </div>
          </div>
        </section>

        {/* Experience Section */}
        <section className="py-32 px-6">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl font-black text-white mb-16 text-center tracking-tight">Experience<span className="text-[#3B82F6]">.</span></h2>
            <div className="relative border-l-2 border-gray-800 ml-4 pl-10 space-y-16">
              <div className="relative group">
                <div className="absolute -left-[51px] top-1 w-5 h-5 bg-[#3B82F6] rounded-full border-4 border-[#0B0F19] group-hover:scale-125 transition-transform" />
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-6 gap-3">
                  <h3 className="text-2xl font-black text-white group-hover:text-[#3B82F6] transition-colors">Research Intern</h3>
                  <span className="text-xs font-black text-gray-400 bg-gray-900 px-4 py-2 rounded-full border border-gray-800 uppercase tracking-widest whitespace-nowrap">Aug 2024 – Feb 2025</span>
                </div>
                <p className="text-[#3B82F6] font-bold mb-6 text-sm uppercase tracking-wider">Central Building Research Institute (CSIR-CBRI)</p>
                <ul className="space-y-4 text-gray-400 font-medium">
                  {[
                    "Performed data validation, cleaning, and reporting using Python and Excel.",
                    "Automated preprocessing workflows and investigated reporting inconsistencies.",
                    "Prepared decision-ready datasets and collaborated with research teams."
                  ].map((bullet, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <ChevronRight size={18} className="text-[#3B82F6] mt-0.5 shrink-0" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-32 px-6 bg-[#3B82F6]/5">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-5xl font-black text-white mb-8 tracking-tight italic">Let&apos;s talk <span className="text-[#3B82F6]">Data.</span></h2>
            <p className="text-gray-400 mb-16 max-w-lg mx-auto text-lg font-medium leading-relaxed">
              I am open to collaboration, internship opportunities, or discussions about the future of analytics.
            </p>
            
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <ContactLink icon={<Mail size={24} />} label="Email" value="abhinavshandilya13@gmail.com" href="mailto:abhinavshandilya13@gmail.com" />
              <ContactLink icon={<Linkedin size={24} />} label="LinkedIn" value="Connect" href="https://www.linkedin.com/in/abhinav-shandilya/" />
              <ContactLink icon={<Github size={24} />} label="GitHub" value="View Code" href="https://github.com/AbhinavShandilya13" />
            </div>
          </div>
        </section>
      </main>

      <footer className="py-16 px-6 border-t border-gray-800 text-center">
        <p className="text-white font-black text-xl mb-3 tracking-tighter">Abhinav Shandilya</p>
        <p className="text-gray-500 text-sm font-bold tracking-widest uppercase mb-8 opacity-60">Insights • Clarity • Growth</p>
        <p className="text-gray-700 text-[10px] font-black uppercase tracking-[0.2em]">© 2026. All rights reserved.</p>
      </footer>
    </div>
  );
};

const SkillCard = ({ icon, title, skills }) => (
  <div className="p-10 bg-[#111827] border border-gray-800 rounded-3xl hover:border-[#3B82F6]/40 transition-all duration-500 group hover:-translate-y-2 flex flex-col items-center text-center">
    <div className="mb-6 p-4 bg-[#0B0F19] rounded-2xl text-[#3B82F6] group-hover:scale-110 transition-transform duration-500 shadow-xl group-hover:shadow-[#3B82F6]/10">
      {React.cloneElement(icon, { size: 32 })}
    </div>
    <h3 className="text-white font-black mb-6 tracking-tight text-lg">{title}</h3>
    <div className="flex flex-wrap gap-2 justify-center">
      {skills.map((skill, i) => (
        <span key={i} className="text-[10px] font-bold bg-[#0B0F19] text-gray-500 px-3 py-1.5 rounded-lg border border-gray-800 uppercase tracking-widest group-hover:text-gray-300 group-hover:border-gray-700 transition-colors">
          {skill}
        </span>
      ))}
    </div>
  </div>
);

const ProjectCard = ({ title, desc, tags, image, link }) => (
  <div className="group bg-[#0B0F19] border border-gray-800 rounded-[2.5rem] overflow-hidden hover:border-[#3B82F6]/50 transition-all duration-500 flex flex-col h-full hover:-translate-y-3 shadow-2xl hover:shadow-[#3B82F6]/5">
    <div className="h-64 bg-[#111827] relative overflow-hidden">
      <img 
        src={image} 
        alt={title} 
        className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-all duration-700 scale-100 group-hover:scale-110"
        onError={(e) => { e.currentTarget.style.display = 'none'; }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F19] to-transparent opacity-60 group-hover:opacity-20 transition-opacity duration-500" />
      <a 
        href={link} 
        target="_blank" 
        rel="noopener noreferrer" 
        className="absolute top-6 right-6 p-4 bg-[#0B0F19]/90 rounded-2xl text-white hover:text-[#3B82F6] transition-all z-20 shadow-2xl backdrop-blur-md translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100"
      >
        <ExternalLink size={20} />
      </a>
    </div>
    <div className="p-10 flex flex-col flex-grow">
      <h3 className="text-2xl font-black text-white mb-4 group-hover:text-[#3B82F6] transition-colors tracking-tight">{title}</h3>
      <p className="text-gray-400 text-sm mb-8 leading-relaxed font-medium flex-grow">{desc}</p>
      <div className="flex flex-wrap gap-2">
        {tags.map((tag, i) => (
          <span key={i} className="text-[9px] font-black uppercase tracking-widest text-[#3B82F6] bg-[#3B82F6]/5 border border-[#3B82F6]/20 px-4 py-2 rounded-xl">
            {tag}
          </span>
        ))}
      </div>
    </div>
  </div>
);

const ContactLink = ({ icon, label, value, href }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center p-10 bg-[#0B0F19] border border-gray-800 rounded-[2.5rem] hover:border-[#3B82F6] transition-all duration-300 group hover:-translate-y-2 hover:bg-[#3B82F6]/5">
    <div className="mb-6 text-gray-500 group-hover:text-[#3B82F6] group-hover:scale-110 transition-all duration-300 transform">
      {icon}
    </div>
    <span className="text-xs font-black text-gray-500 uppercase tracking-[0.2em] mb-2">{label}</span>
    <span className="text-white text-sm font-black truncate w-full px-2 group-hover:text-[#3B82F6] transition-colors">{value}</span>
  </a>
);

export default Portfolio;