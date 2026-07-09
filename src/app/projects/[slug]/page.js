import React from 'react';
import { portfolioData } from '../../../lib/data';
import Link from 'next/link';
import { ArrowLeft, Github, ExternalLink, CheckCircle2 } from 'lucide-react';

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

        <div className="rounded-3xl overflow-hidden border border-gray-800 shadow-2xl mb-16 bg-[#111827]">
          <img 
            src={project.image} 
            alt={project.title} 
            className="w-full h-auto object-cover"
          />
        </div>

        <div className="grid md:grid-cols-3 gap-12">
          <div className="md:col-span-2">
            <h2 className="text-2xl font-black text-white mb-6 tracking-tight">Project Overview</h2>
            <p className="text-gray-400 leading-relaxed font-medium text-lg whitespace-pre-wrap">
              {project.detailedDesc}
            </p>
          </div>
          
          <div>
            <h2 className="text-2xl font-black text-white mb-6 tracking-tight">Key Features</h2>
            <ul className="space-y-4">
              {project.features.map((feature, i) => (
                <li key={i} className="flex items-start gap-3 text-gray-400 font-medium">
                  <CheckCircle2 size={20} className="text-[#3B82F6] shrink-0 mt-0.5" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </main>
      
      <footer className="py-12 px-6 border-t border-gray-800 text-center">
        <p className="text-gray-700 text-[10px] font-black uppercase tracking-[0.2em]">© 2026 Abhinav Shandilya</p>
      </footer>
    </div>
  );
}
