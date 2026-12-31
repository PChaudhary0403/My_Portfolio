import { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Code2,
  Compass,
  ExternalLink,
  Flag,
  Layers,
  Lightbulb,
  Maximize2,
  Rocket,
  Sparkles,
  Wrench,
} from "lucide-react";
import { Github } from "./SocialIcons";
import ImageLightbox from "./ImageLightbox";
import {
  getAdjacentProjects,
  getProjectDetailByIdentifier,
  getProjectPath,
  type ProjectScreenshot,
} from "../data/projectDetails";
import { navigateTo, scrollToSectionId } from "../utils/navigation";
import { portfolioData } from "../portfolioData";

interface ProjectDetailsPageProps {
  slug: string;
}

const SECTION_LINKS = [
  { id: "introduction", label: "Introduction" },
  { id: "the-idea", label: "The Idea" },
  { id: "overview", label: "Overview" },
  { id: "technical-implementation", label: "Technical Implementation" },
  { id: "challenges-solutions", label: "Challenges & Solutions" },
  { id: "conclusion", label: "Conclusion" },
];

export default function ProjectDetailsPage({ slug }: ProjectDetailsPageProps) {
  const resolved = useMemo(() => getProjectDetailByIdentifier(slug), [slug]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [activeSection, setActiveSection] = useState<string>("introduction");

  useEffect(() => {
    if (resolved) {
      document.title = `${resolved.project.title} | ${portfolioData.name} ${portfolioData.lastName}`;
    } else {
      document.title = `Project Not Found | ${portfolioData.name} ${portfolioData.lastName}`;
    }
    return () => {
      document.title = `${portfolioData.name} ${portfolioData.lastName} | Software Developer Portfolio`;
    };
  }, [resolved]);

  useEffect(() => {
    if (!resolved) return;

    const handleScroll = () => {
      const scrollPos = window.scrollY + 180;
      for (const item of SECTION_LINKS) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        const top = el.offsetTop;
        const bottom = top + el.offsetHeight;
        if (scrollPos >= top && scrollPos < bottom) {
          setActiveSection(item.id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [resolved]);

  const handleBackHome = () => {
    navigateTo("/", { scrollToId: "projects" });
  };

  if (!resolved) {
    return (
      <section className="min-h-[80vh] pt-32 pb-20 flex items-center justify-center bg-grid-pattern relative">
        <div className="max-w-lg mx-auto px-4 text-center">
          <div className="glass-panel rounded-2xl p-8 sm:p-10 space-y-5">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-amber-50 dark:bg-yellow-500/10 border border-amber-300 dark:border-yellow-500/30 text-amber-700 dark:text-yellow-300 text-xs font-mono font-semibold uppercase">
              404 • Not Found
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white">
              Project Not Found
            </h1>
            <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 leading-relaxed">
              We couldn't locate a project matching <code className="font-mono text-[#2E8B57]">{slug}</code>. It may have been renamed or removed.
            </p>
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                type="button"
                onClick={handleBackHome}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#2E8B57] hover:bg-[#267448] text-white text-sm font-medium transition-colors cursor-pointer"
              >
                <ArrowLeft size={16} />
                <span>Back to Projects</span>
              </button>
              <button
                type="button"
                onClick={() => navigateTo("/")}
                className="w-full sm:w-auto inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 text-gray-700 dark:text-gray-300 hover:border-[#2E8B57]/40 text-sm font-medium transition-colors cursor-pointer"
              >
                Go to Homepage
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  const { project, detail } = resolved;
  const techStack = detail.displayTechnologies ?? project.technologies;
  const allImages: ProjectScreenshot[] = [detail.thumbnail, ...detail.gallery];
  const { previous, next } = getAdjacentProjects(project.id);

  return (
    <div className="pt-24 sm:pt-28 pb-20 relative bg-grid-pattern">
      {/* Subtle Ambient Glows matching existing theme */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
        <div className="absolute -top-24 right-1/4 w-96 h-96 rounded-full bg-[#2E8B57]/10 blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-1/4 left-10 w-80 h-80 rounded-full bg-[#D4AF37]/8 blur-3xl animate-pulse-slow" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top Navigation & Breadcrumb */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <button
            type="button"
            onClick={handleBackHome}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/90 dark:bg-gray-900/70 border border-gray-200 dark:border-gray-800 text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-[#2E8B57] dark:hover:text-[#A7D7B8] hover:border-[#2E8B57]/40 shadow-sm dark:shadow-none transition-all duration-200 cursor-pointer group"
          >
            <ArrowLeft
              size={16}
              className="group-hover:-translate-x-0.5 transition-transform"
            />
            <span>Back to Projects</span>
          </button>

          <nav aria-label="Breadcrumb" className="hidden sm:flex items-center gap-2 text-xs font-mono text-gray-500 dark:text-gray-400">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                navigateTo("/");
              }}
              className="hover:text-[#2E8B57] transition-colors"
            >
              Home
            </a>
            <ChevronRight size={13} />
            <a
              href="/#projects"
              onClick={(e) => {
                e.preventDefault();
                handleBackHome();
              }}
              className="hover:text-[#2E8B57] transition-colors"
            >
              Projects
            </a>
            <ChevronRight size={13} />
            <span className="text-gray-900 dark:text-gray-200 truncate max-w-[220px]">
              {project.title.split(" - ")[0]}
            </span>
          </nav>
        </div>

        {/* Project Hero Header */}
        <header className="mb-10 sm:mb-12 space-y-6">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#2E8B57]/10 border border-[#2E8B57]/30 text-[#2E8B57] dark:text-[#A7D7B8] text-xs font-mono font-semibold">
              {project.category}
            </span>
            {project.featured && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 dark:bg-yellow-500/10 border border-amber-300 dark:border-yellow-500/30 text-amber-700 dark:text-yellow-300 text-xs font-mono font-semibold uppercase">
                <Sparkles size={12} />
                Featured
              </span>
            )}
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-gray-100 dark:bg-gray-900/70 border border-gray-200 dark:border-gray-800 text-gray-600 dark:text-gray-400 text-xs font-mono">
              {detail.status}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-4 text-left">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-gray-900 dark:text-white leading-tight">
                {project.title}
              </h1>
              <p className="text-base sm:text-lg text-gray-600 dark:text-gray-400 leading-relaxed max-w-3xl">
                {detail.tagline}
              </p>
            </div>

            {/* Action Links */}
            <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#2E8B57] hover:bg-[#267448] text-white font-medium text-sm transition-all duration-200 shadow-lg shadow-[#2E8B57]/20 active:scale-[0.98]"
                >
                  <span>Live Demo</span>
                  <ExternalLink size={15} />
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white dark:bg-gray-900 hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-800 dark:text-gray-200 border border-gray-200 dark:border-gray-800 hover:border-[#2E8B57]/40 font-medium text-sm transition-all duration-200 shadow-sm dark:shadow-none active:scale-[0.98]"
                >
                  <Github size={16} />
                  <span>Source Code</span>
                </a>
              )}
            </div>
          </div>

          {/* Metadata Summary Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 pt-2">
            {[
              { label: "Role", value: detail.role },
              { label: "Category", value: project.category },
              { label: "Type", value: detail.timeline },
              { label: "Technologies", value: `${techStack.length} Core Tools` },
            ].map((meta) => (
              <div
                key={meta.label}
                className="glass-panel rounded-xl px-4 py-3 text-left"
              >
                <div className="text-[11px] font-mono uppercase tracking-wider text-gray-500 dark:text-gray-400">
                  {meta.label}
                </div>
                <div className="text-sm font-semibold text-gray-900 dark:text-gray-100 mt-1">
                  {meta.value}
                </div>
              </div>
            ))}
          </div>
        </header>

        {/* A. Project Visual Gallery */}
        <section aria-label="Project visual gallery" className="mb-14 space-y-5">
          {/* Prominent Banner Image */}
          <button
            type="button"
            onClick={() => setLightboxIndex(0)}
            className="group relative block w-full rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-800 bg-[#070d14] shadow-xl hover:border-[#2E8B57]/50 transition-all duration-300 cursor-zoom-in focus:outline-none focus:ring-2 focus:ring-[#2E8B57]"
            aria-label={`View larger banner: ${detail.thumbnail.label}`}
          >
            <img
              src={detail.thumbnail.src}
              alt={detail.thumbnail.alt}
              className="w-full aspect-[16/9] object-cover group-hover:scale-[1.015] transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-4 sm:p-6">
              <span className="text-xs sm:text-sm font-medium text-white text-left">
                {detail.thumbnail.caption}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-black/70 border border-white/20 text-white text-xs font-mono shrink-0 ml-4">
                <Maximize2 size={13} />
                Enlarge
              </span>
            </div>
          </button>

          {/* Screenshot Gallery Grid */}
          {detail.gallery.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-xs font-mono font-bold uppercase tracking-widest text-[#2E8B57]">
                  Screenshot Gallery
                </h2>
                <span className="text-xs font-mono text-gray-500 dark:text-gray-400">
                  Click any visual to view larger
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                {detail.gallery.map((shot, idx) => (
                  <button
                    key={shot.src}
                    type="button"
                    onClick={() => setLightboxIndex(idx + 1)}
                    className="group glass-panel rounded-2xl overflow-hidden text-left flex flex-col hover:-translate-y-1 transition-all duration-300 cursor-zoom-in focus:outline-none focus:ring-2 focus:ring-[#2E8B57]"
                    aria-label={`Open screenshot: ${shot.label}`}
                  >
                    <div className="relative overflow-hidden bg-[#070d14] border-b border-gray-200 dark:border-gray-800/80">
                      <img
                        src={shot.src}
                        alt={shot.alt}
                        className="w-full aspect-[16/9] object-cover group-hover:scale-[1.03] transition-transform duration-500"
                      />
                      <span className="absolute top-3 right-3 p-1.5 rounded-lg bg-black/65 border border-white/15 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                        <Maximize2 size={14} />
                      </span>
                    </div>
                    <div className="p-4 space-y-1">
                      <div className="text-sm font-bold text-gray-900 dark:text-gray-100 group-hover:text-[#2E8B57] transition-colors">
                        {shot.label}
                      </div>
                      <p className="text-xs text-gray-600 dark:text-gray-400 line-clamp-2 leading-relaxed">
                        {shot.caption}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* B. Structured Project Information */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Sticky Desktop Contents Sidebar */}
          <aside className="hidden lg:block lg:col-span-3 sticky top-28">
            <div className="glass-panel rounded-2xl p-5 space-y-4">
              <div className="text-xs font-mono font-bold uppercase tracking-widest text-[#2E8B57]">
                On This Page
              </div>
              <nav aria-label="Project sections" className="space-y-1">
                {SECTION_LINKS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => scrollToSectionId(item.id)}
                    className={`block w-full text-left px-3 py-2 rounded-lg text-sm transition-all duration-200 cursor-pointer ${
                      activeSection === item.id
                        ? "bg-[#2E8B57]/12 text-[#2E8B57] dark:text-[#A7D7B8] font-semibold border-l-2 border-[#2E8B57]"
                        : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800/40"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </nav>

              <div className="pt-4 border-t border-gray-200 dark:border-gray-800 space-y-2.5">
                <div className="text-[11px] font-mono uppercase tracking-wider text-gray-500">
                  Stack Summary
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded bg-gray-100 dark:bg-gray-950 border border-gray-200 dark:border-gray-800 text-[11px] font-mono text-gray-700 dark:text-gray-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* Main Case-Study Sections */}
          <div className="lg:col-span-9 space-y-8 text-left">
            {/* 1. Introduction */}
            <section
              id="introduction"
              className="glass-panel rounded-2xl p-6 sm:p-8 scroll-mt-24 space-y-4"
            >
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-[#2E8B57]/10 border border-[#2E8B57]/25 text-[#2E8B57]">
                  <Compass size={20} />
                </div>
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-widest text-[#2E8B57] font-semibold block">
                    01
                  </span>
                  <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
                    Introduction
                  </h2>
                </div>
              </div>
              <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed">
                {detail.introduction}
              </p>
            </section>

            {/* 2. The Idea */}
            <section
              id="the-idea"
              className="glass-panel rounded-2xl p-6 sm:p-8 scroll-mt-24 space-y-6"
            >
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-[#D4AF37]/12 border border-[#D4AF37]/30 text-[#B8952D] dark:text-[#E5C76B]">
                  <Lightbulb size={20} />
                </div>
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-widest text-[#2E8B57] font-semibold block">
                    02
                  </span>
                  <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
                    The Idea
                  </h2>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-xl p-5 bg-gray-50/80 dark:bg-gray-950/50 border border-gray-200 dark:border-gray-800/80 space-y-2">
                  <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                    The Problem
                  </h3>
                  <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                    {detail.theIdea.problem}
                  </p>
                </div>

                <div className="rounded-xl p-5 bg-gray-50/80 dark:bg-gray-950/50 border border-gray-200 dark:border-gray-800/80 space-y-2">
                  <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                    Why It Was Built
                  </h3>
                  <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                    {detail.theIdea.whyBuilt}
                  </p>
                </div>
              </div>

              <div className="space-y-3 pt-2 border-t border-gray-200 dark:border-gray-800/80">
                <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                  Primary Objectives
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {detail.theIdea.objectives.map((objective) => (
                    <li
                      key={objective}
                      className="flex items-start gap-2.5 text-sm text-gray-700 dark:text-gray-300 leading-relaxed"
                    >
                      <CheckCircle2
                        size={16}
                        className="text-[#2E8B57] shrink-0 mt-0.5"
                      />
                      <span>{objective}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* 3. Overview */}
            <section
              id="overview"
              className="glass-panel rounded-2xl p-6 sm:p-8 scroll-mt-24 space-y-6"
            >
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-[#2E8B57]/10 border border-[#2E8B57]/25 text-[#2E8B57]">
                  <Layers size={20} />
                </div>
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-widest text-[#2E8B57] font-semibold block">
                    03
                  </span>
                  <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
                    Overview
                  </h2>
                </div>
              </div>

              <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed">
                {detail.overview.summary}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {detail.overview.highlights.map((highlight) => (
                  <div
                    key={highlight}
                    className="flex items-start gap-3 p-4 rounded-xl bg-[#2E8B57]/5 dark:bg-[#2E8B57]/10 border border-[#2E8B57]/20"
                  >
                    <Sparkles
                      size={16}
                      className="text-[#2E8B57] shrink-0 mt-0.5"
                    />
                    <span className="text-sm font-medium text-gray-800 dark:text-gray-200 leading-snug">
                      {highlight}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            {/* 4. Technical Implementation */}
            <section
              id="technical-implementation"
              className="glass-panel rounded-2xl p-6 sm:p-8 scroll-mt-24 space-y-6"
            >
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-[#2E8B57]/10 border border-[#2E8B57]/25 text-[#2E8B57]">
                  <Code2 size={20} />
                </div>
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-widest text-[#2E8B57] font-semibold block">
                    04
                  </span>
                  <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
                    Technical Implementation
                  </h2>
                </div>
              </div>

              <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed">
                {detail.technicalImplementation.summary}
              </p>

              {/* Architecture Breakdown */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {detail.technicalImplementation.architecture.map((arch) => (
                  <div
                    key={arch.layer}
                    className="rounded-xl p-4 bg-gray-50/80 dark:bg-gray-950/60 border border-gray-200 dark:border-gray-800/80 space-y-2"
                  >
                    <h3 className="text-sm font-bold text-gray-900 dark:text-gray-100">
                      {arch.layer}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                      {arch.summary}
                    </p>
                  </div>
                ))}
              </div>

              {/* Technologies */}
              <div className="space-y-3 pt-2 border-t border-gray-200 dark:border-gray-800/80">
                <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                  Technologies Used
                </h3>
                <div className="flex flex-wrap gap-2">
                  {techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-full bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-800 text-xs font-mono text-gray-700 dark:text-gray-300 hover:border-[#2E8B57]/40 transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Key Features & Approach */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2 border-t border-gray-200 dark:border-gray-800/80">
                <div className="space-y-3">
                  <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                    Important Features
                  </h3>
                  <ul className="space-y-2">
                    {detail.technicalImplementation.keyFeatures.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-sm text-gray-700 dark:text-gray-300"
                      >
                        <span className="text-[#2E8B57] font-mono mt-0.5">▸</span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-3">
                  <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                    Development Approach
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                    {detail.technicalImplementation.developmentApproach}
                  </p>
                </div>
              </div>
            </section>

            {/* 5. Challenges & Solutions */}
            <section
              id="challenges-solutions"
              className="glass-panel rounded-2xl p-6 sm:p-8 scroll-mt-24 space-y-6"
            >
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-[#D4AF37]/12 border border-[#D4AF37]/30 text-[#B8952D] dark:text-[#E5C76B]">
                  <Wrench size={20} />
                </div>
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-widest text-[#2E8B57] font-semibold block">
                    05
                  </span>
                  <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
                    Challenges & Solutions
                  </h2>
                </div>
              </div>

              <div className="space-y-4">
                {detail.challengesAndSolutions.map((item, idx) => (
                  <div
                    key={item.challenge}
                    className="rounded-xl overflow-hidden border border-gray-200 dark:border-gray-800/80 grid grid-cols-1 md:grid-cols-2"
                  >
                    <div className="p-5 bg-gray-50/80 dark:bg-gray-950/60 space-y-2 md:border-r border-b md:border-b-0 border-gray-200 dark:border-gray-800/80">
                      <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-amber-700 dark:text-[#E5C76B]">
                        Challenge 0{idx + 1}
                      </span>
                      <p className="text-sm text-gray-800 dark:text-gray-200 leading-relaxed font-medium">
                        {item.challenge}
                      </p>
                    </div>
                    <div className="p-5 bg-white/70 dark:bg-gray-900/40 space-y-2">
                      <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#2E8B57] dark:text-[#A7D7B8]">
                        Solution
                      </span>
                      <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                        {item.solution}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 6. Conclusion */}
            <section
              id="conclusion"
              className="glass-panel rounded-2xl p-6 sm:p-8 scroll-mt-24 space-y-6"
            >
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-[#2E8B57]/10 border border-[#2E8B57]/25 text-[#2E8B57]">
                  <Flag size={20} />
                </div>
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-widest text-[#2E8B57] font-semibold block">
                    06
                  </span>
                  <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
                    Conclusion
                  </h2>
                </div>
              </div>

              <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed">
                {detail.conclusion.outcome}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2 border-t border-gray-200 dark:border-gray-800/80">
                <div className="space-y-3">
                  <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-[#2E8B57] flex items-center gap-1.5">
                    <CheckCircle2 size={14} />
                    <span>Achievements</span>
                  </h3>
                  <ul className="space-y-2.5">
                    {detail.conclusion.achievements.map((ach) => (
                      <li
                        key={ach}
                        className="flex items-start gap-2.5 text-sm text-gray-700 dark:text-gray-300"
                      >
                        <span className="text-[#2E8B57] font-mono mt-0.5">•</span>
                        <span>{ach}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-3">
                  <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-[#B8952D] dark:text-[#E5C76B] flex items-center gap-1.5">
                    <Rocket size={14} />
                    <span>Future Improvements</span>
                  </h3>
                  <ul className="space-y-2.5">
                    {detail.conclusion.futureImprovements.map((imp) => (
                      <li
                        key={imp}
                        className="flex items-start gap-2.5 text-sm text-gray-700 dark:text-gray-300"
                      >
                        <span className="text-[#D4AF37] font-mono mt-0.5">→</span>
                        <span>{imp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>
          </div>
        </div>

        {/* Previous / Next Project Navigation */}
        <section
          aria-label="More projects"
          className="mt-16 pt-10 border-t border-gray-200 dark:border-gray-800/80 space-y-6"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            {previous && (
              <a
                href={getProjectPath(previous)}
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo(getProjectPath(previous));
                }}
                className="glass-panel rounded-2xl p-5 sm:p-6 flex items-center gap-4 text-left group hover:-translate-y-0.5 transition-all duration-200"
              >
                <div className="p-2.5 rounded-xl bg-gray-100 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 text-gray-600 dark:text-gray-400 group-hover:text-[#2E8B57] group-hover:border-[#2E8B57]/40 transition-colors shrink-0">
                  <ArrowLeft size={18} />
                </div>
                <div className="min-w-0">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-gray-500 block">
                    Previous Project
                  </span>
                  <span className="text-sm sm:text-base font-bold text-gray-900 dark:text-gray-100 group-hover:text-[#2E8B57] transition-colors truncate block mt-0.5">
                    {previous.title}
                  </span>
                </div>
              </a>
            )}

            {next && (
              <a
                href={getProjectPath(next)}
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo(getProjectPath(next));
                }}
                className="glass-panel rounded-2xl p-5 sm:p-6 flex items-center justify-end gap-4 text-right group hover:-translate-y-0.5 transition-all duration-200"
              >
                <div className="min-w-0">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-gray-500 block">
                    Next Project
                  </span>
                  <span className="text-sm sm:text-base font-bold text-gray-900 dark:text-gray-100 group-hover:text-[#2E8B57] transition-colors truncate block mt-0.5">
                    {next.title}
                  </span>
                </div>
                <div className="p-2.5 rounded-xl bg-gray-100 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 text-gray-600 dark:text-gray-400 group-hover:text-[#2E8B57] group-hover:border-[#2E8B57]/40 transition-colors shrink-0">
                  <ArrowRight size={18} />
                </div>
              </a>
            )}
          </div>

          <div className="flex justify-center pt-2">
            <button
              type="button"
              onClick={handleBackHome}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white dark:bg-gray-900/70 border border-gray-200 dark:border-gray-800 text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-[#2E8B57] hover:border-[#2E8B57]/40 shadow-sm dark:shadow-none transition-all cursor-pointer"
            >
              <ArrowLeft size={16} />
              <span>Return to Homepage</span>
            </button>
          </div>
        </section>
      </div>

      {/* Fullscreen Lightbox */}
      <ImageLightbox
        images={allImages}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(newIndex) => setLightboxIndex(newIndex)}
      />
    </div>
  );
}
