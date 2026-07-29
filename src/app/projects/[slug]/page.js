import React from 'react';
import { portfolioData } from '../../../lib/data';
import Link from 'next/link';
import { ArrowLeft, Github, ExternalLink, Terminal, Briefcase, Database, Trophy } from 'lucide-react';

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const project = portfolioData.projects.find(p => p.slug === slug);

  if (!project) {
    return (
      <div className="min-h-screen bg-[#0B0F19] text-white flex flex-col items-center justify-center">
        <h1 className="text-4xl font-bold mb-4">Project Not Found</h1>
        <Link href="/" className="text-[#3B82F6] hover:underline">Return Home</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0B0F19] text-[#E5E7EB] font-sans selection:bg-[#3B82F6] selection:text-white antialiased">
      {/* Navigation */}
      <nav className="fixed w-full z-50 bg-[#0B0F19]/80 backdrop-blur-xl border-b border-gray-800/50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center">
          <Link href="/" className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors group">
            <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
            <span className="font-semibold tracking-wide text-sm">Back to Portfolio</span>
          </Link>
        </div>
      </nav>

      <main className="pt-32 pb-24 px-6 max-w-4xl mx-auto">
        <div className="mb-12">
          <div className="flex flex-wrap gap-2 mb-6">
            {project.tags.map((tag, i) => (
              <span key={i} className="text-[10px] font-black uppercase tracking-widest text-[#3B82F6] bg-[#3B82F6]/5 border border-[#3B82F6]/20 px-3 py-1.5 rounded-lg">
                {tag}
              </span>
            ))}
          </div>
          <h1 className="text-5xl md:text-6xl font-black mb-6 text-white tracking-tight">{project.title}</h1>
          <p className="text-xl text-gray-400 leading-relaxed font-medium mb-10">
            {project.desc}
          </p>

          <div className="flex flex-wrap gap-4">
            {project.github && (
              <a href={project.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-6 py-3 bg-[#111827] border border-gray-700 hover:border-[#3B82F6] hover:bg-[#3B82F6]/10 rounded-xl font-bold transition-all duration-300 text-white shadow-lg shadow-[#000]/50 hover:-translate-y-1 hover:shadow-[0_0_20px_#3B82F6]">
                <Github size={20} />
                View Repository
              </a>
            )}
            {project.demo && (
              <a href={project.demo} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-6 py-3 bg-[#3B82F6] hover:bg-[#2563EB] text-white rounded-xl font-bold transition-all duration-300 shadow-lg shadow-[#3B82F6]/20 hover:-translate-y-1 hover:shadow-[0_0_30px_#3B82F6]">
                <ExternalLink size={20} />
                Live Demo
              </a>
            )}
          </div>
        </div>

        {/* Hero Image */}
        <div className="rounded-3xl overflow-hidden border border-gray-800 shadow-2xl mb-20 bg-[#111827]">
          <img 
            src={project.image} 
            alt={project.title} 
            className="w-full h-auto object-cover"
          />
        </div>

        {/* Stakeholder Report Sections */}
        <div className="space-y-20">
          
          {/* Business Objective */}
          <section>
            <h2 className="text-3xl font-black text-white mb-6 flex items-center gap-3">
              <Briefcase className="text-[#3B82F6]" size={32} /> 
              Business Objective
            </h2>
            <div className="bg-[#111827] p-8 rounded-3xl border border-gray-800 shadow-xl">
              <p className="text-gray-300 leading-relaxed font-medium text-lg">
                {project.report?.desc || project.detailedDesc}
              </p>
            </div>
          </section>

          {/* Tech Stack */}
          <section>
            <h2 className="text-3xl font-black text-white mb-6 flex items-center gap-3">
              <Database className="text-[#3B82F6]" size={32} /> 
              Tech & Skills
            </h2>
            <div className="flex flex-wrap gap-4">
              {(project.report?.tech || project.tags).map((tech, i) => (
                <span key={i} className="px-6 py-3 bg-[#3B82F6]/10 border border-[#3B82F6]/30 text-[#3B82F6] font-bold rounded-xl text-lg shadow-lg">
                  {tech}
                </span>
              ))}
            </div>
          </section>

          {/* Code & Architecture (Temporarily Disabled) */}
          {false && (
            <section>
              <h2 className="text-3xl font-black text-white mb-6 flex items-center gap-3">
                <Terminal className="text-[#3B82F6]" size={32} /> 
                Engineering & Code
              </h2>
              <div className="bg-[#111827] p-8 rounded-3xl border border-gray-800 shadow-xl">
                <p className="text-gray-300 leading-relaxed font-medium text-lg mb-10">
                  {project.report?.code || "Code implementation details."}
                </p>
                
                {project.report?.schemaImage && (
                  <div className="mb-10">
                    <h3 className="text-xl font-bold text-white mb-4 tracking-tight">Architecture Schema</h3>
                    <div className="rounded-2xl overflow-hidden border border-gray-700 shadow-2xl">
                      <img src={project.report.schemaImage} alt="Schema Diagram" className="w-full h-auto" />
                    </div>
                  </div>
                )}
                
                {project.report?.relationshipImage && (
                  <div>
                    <h3 className="text-xl font-bold text-white mb-4 tracking-tight">Entity Relationships</h3>
                    <div className="rounded-2xl overflow-hidden border border-gray-700 shadow-2xl">
                      <img src={project.report.relationshipImage} alt="Entity Relationship Diagram" className="w-full h-auto" />
                    </div>
                  </div>
                )}
              </div>
            </section>
          )}

          {/* Results */}
          <section>
            <h2 className="text-3xl font-black text-white mb-6 flex items-center gap-3">
              <Trophy className="text-[#3B82F6]" size={32} /> 
              Results & Impact
            </h2>
            <div className="bg-gradient-to-br from-[#3B82F6]/20 to-[#111827] p-8 md:p-10 rounded-3xl border border-[#3B82F6]/30 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#3B82F6]/10 blur-[80px] rounded-full translate-x-1/2 -translate-y-1/2" />
              <p className="text-white leading-relaxed font-bold text-xl relative z-10">
                {project.report?.result || "Final business results and impact."}
              </p>
            </div>
          </section>

        </div>
      </main>
      
      <footer className="py-12 px-6 border-t border-gray-800 text-center">
        <p className="text-gray-700 text-[10px] font-black uppercase tracking-[0.2em]">© 2026 Abhinav Shandilya</p>
      </footer>
    </div>
  );
}
