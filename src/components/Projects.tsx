import { useState } from "react";
import { ArrowUpRight, ExternalLink, Code } from "lucide-react";
import { Github } from "./SocialIcons";
import { portfolioData } from "../portfolioData";
import type { ProjectItem } from "../portfolioData";
import { getProjectPath } from "../data/projectDetails";
import { navigateTo } from "../utils/navigation";

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const categories = ["All", "Full Stack", "Frontend", "Systems"];

  const filteredProjects =
    activeCategory === "All"
      ? portfolioData.projects
      : portfolioData.projects.filter(
          (project) => project.category === activeCategory
        );

  return (
    <section id="projects" className="py-20 bg-gray-50/50 dark:bg-[#070b19]/40 relative border-t border-gray-200/80 dark:border-gray-900/50">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-purple-500/5 blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-xs font-mono font-bold tracking-widest text-[#2E8B57] dark:text-[#2E8B57] uppercase">My Work</h2>
          <p className="text-3xl sm:text-4xl font-extrabold mt-3 text-gray-900 dark:text-white">Academic & Personal Projects</p>
          <div className="w-12 h-1 bg-[#2E8B57] dark:bg-[#2E8B57] rounded-full mx-auto mt-4" />
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-mono font-medium transition-all duration-200 border cursor-pointer focus:outline-none ${
                activeCategory === category
                  ? "bg-[#2E8B57] text-white border-[#2E8B57] shadow-md shadow-[#2E8B57]/15"
                  : "bg-white dark:bg-gray-900/40 text-gray-600 dark:text-gray-400 border-gray-200 dark:border-gray-800 hover:border-gray-300 dark:hover:border-gray-700 hover:text-gray-900 dark:hover:text-white shadow-sm dark:shadow-none"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project: ProjectItem) => {
            const projectPath = getProjectPath(project);

            const handleOpenDetails = () => {
              navigateTo(projectPath);
            };

            return (
            <article
              key={project.id}
              onClick={handleOpenDetails}
              onKeyDown={(e) => {
                if (e.target !== e.currentTarget) return;
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  handleOpenDetails();
                }
              }}
              role="link"
              tabIndex={0}
              aria-label={`View details for ${project.title}`}
              className="glass-panel rounded-2xl overflow-hidden flex flex-col h-full hover:-translate-y-1.5 transition-all duration-300 shadow-xl group cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#2E8B57]/60"
            >
              {/* Card Header visual representation */}
              <div className="relative h-48 bg-gray-100/90 dark:bg-[#090d16] border-b border-gray-200 dark:border-gray-900 flex items-center justify-center p-6 overflow-hidden">
                {/* Visual design inside card header instead of static images */}
                <div className="absolute inset-0 bg-grid-pattern opacity-40 dark:opacity-10" />
                
                {/* Tech logo representation */}
                <div className="w-16 h-16 rounded-2xl bg-white dark:bg-gray-950/80 border border-gray-200 dark:border-gray-800 flex items-center justify-center text-[#2E8B57] dark:text-[#2E8B57] shadow-md dark:shadow-lg group-hover:scale-105 transition-transform duration-300 z-10">
                  <Code size={30} />
                </div>

                {/* Category tag */}
                <span className="absolute top-4 left-4 px-2.5 py-1 rounded-md bg-white/90 dark:bg-gray-950/90 border border-gray-200 dark:border-gray-800 text-[10px] font-mono text-[#2E8B57] dark:text-[#2E8B57] shadow-sm dark:shadow-none">
                  {project.category}
                </span>

                {project.featured && (
                  <span className="absolute top-4 right-4 px-2.5 py-1 rounded-md bg-amber-50 dark:bg-yellow-500/10 border border-amber-300 dark:border-yellow-500/30 text-[10px] font-mono text-amber-700 dark:text-yellow-300 font-semibold uppercase">
                    Featured
                  </span>
                )}

                {/* Subtle hover cue */}
                <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white/90 dark:bg-gray-950/90 border border-[#2E8B57]/30 text-[10px] font-mono text-[#2E8B57] opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200">
                  View Details
                  <ArrowUpRight size={12} />
                </span>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-grow flex flex-col justify-between text-left">
                <div className="space-y-3">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100 group-hover:text-[#2E8B57] dark:group-hover:text-[#2E8B57] transition-colors duration-200">
                    <a
                      href={projectPath}
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        handleOpenDetails();
                      }}
                      className="focus:outline-none"
                    >
                      {project.title}
                    </a>
                  </h3>
                  
                  <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                    {project.description}
                  </p>
                </div>

                {/* Tech and Links */}
                <div className="mt-6 space-y-4">
                  {/* Tech badges */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded bg-gray-100 dark:bg-gray-950 border border-gray-200 dark:border-gray-900 text-[11px] font-mono text-gray-600 dark:text-gray-400"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Divider */}
                  <div className="border-t border-gray-200 dark:border-gray-900 pt-4 flex items-center justify-between">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center text-xs font-mono text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white transition-colors"
                    >
                      <Github size={14} className="mr-1.5" />
                      <span>Repository</span>
                    </a>

                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center text-xs font-mono text-[#2E8B57] hover:text-[#2E8B57] dark:text-[#2E8B57] dark:hover:text-indigo-300 transition-colors"
                    >
                      <span>Live Demo</span>
                      <ExternalLink size={14} className="ml-1.5" />
                    </a>
                  </div>
                </div>
              </div>
            </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
