import { useState, useEffect } from "react";
import { Menu, X, Terminal } from "lucide-react";
import { Github, Linkedin } from "./SocialIcons";
import { portfolioData } from "../portfolioData";
import {
  navigateTo,
  parseProjectSlug,
  scrollToSectionId,
  usePathname,
} from "../utils/navigation";

const NAV_LINKS = [
  { label: "About", id: "about" },
  { label: "Skills", id: "skills" },
  { label: "Projects", id: "projects" },
  { label: "Goals & Learning", id: "goals" },
  { label: "Education", id: "education" },
  { label: "Contact", id: "contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const pathname = usePathname();
  const isProjectPage = parseProjectSlug(pathname) !== null;
  const currentActiveSection = isProjectPage ? "projects" : activeSection;

  const navLinks = NAV_LINKS;

  useEffect(() => {
    const handleScroll = () => {
      // Toggle nav shadow/opacity
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      if (isProjectPage) return;

      // Track active section
      const sections = ["home", ...NAV_LINKS.map((link) => link.id)];
      const scrollPosition = window.scrollY + 200;

      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;
          if (
            scrollPosition >= offsetTop &&
            scrollPosition < offsetTop + offsetHeight
          ) {
            setActiveSection(sectionId);
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isProjectPage]);

  const handleNavClick = (id: string) => {
    setIsOpen(false);
    if (isProjectPage) {
      navigateTo("/", { scrollToId: id });
      return;
    }
    scrollToSectionId(id, "smooth");
  };

  const handleLogoClick = () => {
    setIsOpen(false);
    if (isProjectPage) {
      navigateTo("/");
      return;
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
        scrolled
          ? "bg-white/85 dark:bg-[#030712]/85 backdrop-blur-md border-b border-gray-200/80 dark:border-gray-800/60 shadow-sm dark:shadow-lg dark:shadow-black/10 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={handleLogoClick}
            className="flex items-center space-x-2 group focus:outline-none cursor-pointer"
          >
            <div className="p-2 rounded-lg bg-[white] dark:bg-[#2E8B57]/10 text-[#2E8B57] dark:text-[#2E8B57] border border-indigo-200 dark:border-[#2E8B57]/20 group-hover:border-[#2E8B57]/40 group-hover:bg-indigo-100 dark:group-hover:bg-[#2E8B57]/20 transition-all duration-300">
              <Terminal size={20} className="group-hover:rotate-6 transition-transform" />
            </div>
            <span className="font-mono text-lg font-bold text-gray-900 dark:text-gray-100 group-hover:text-[#2E8B57] dark:group-hover:text-white transition-colors">
              {portfolioData.name.toLowerCase()}
              <span className="text-[#2E8B57] dark:text-[#2E8B57]">.dev()</span>
            </span>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <div className="flex space-x-6">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className={`text-sm font-medium transition-all duration-200 hover:text-[#2E8B57] dark:hover:text-[#2E8B57] cursor-pointer relative py-1 focus:outline-none ${
                    currentActiveSection === link.id
                      ? "text-[#2E8B57] dark:text-[#2E8B57] font-semibold"
                      : "text-gray-600 dark:text-gray-400"
                  }`}
                >
                  {link.label}
                  {currentActiveSection === link.id && (
                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#2E8B57] dark:bg-[#2E8B57] rounded-full animate-fade-in" />
                  )}
                </button>
              ))}
            </div>

            {/* Socials / Action */}
            <div className="flex items-center space-x-4 border-l border-gray-200 dark:border-gray-800 pl-6">
              <a
                href={portfolioData.contact.github}
                target="_blank"
                rel="noreferrer"
                className="text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white transition-colors"
                aria-label="GitHub"
              >
                <Github size={18} />
              </a>
              <a
                href={portfolioData.contact.linkedin}
                target="_blank"
                rel="noreferrer"
                className="text-gray-500 hover:text-[#0077b5] dark:text-gray-400 dark:hover:text-[#0077b5] transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={18} />
              </a>
              <button
                onClick={() => handleNavClick("contact")}
                className="px-4 py-2 rounded-lg bg-[#2E8B57] text-white font-medium text-sm hover:bg-[#2E8B57] transition-all duration-200 border border-[#2E8B57]/20 active:scale-95 cursor-pointer shadow-md shadow-[#2E8B57]/10"
              >
                Contact
              </button>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg text-gray-600 hover:text-gray-900 hover:bg-gray-100 dark:text-gray-400 dark:hover:text-white dark:hover:bg-gray-800/50 transition-colors focus:outline-none cursor-pointer"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden transition-all duration-300 ease-in-out ${
          isOpen
            ? "max-h-screen opacity-100 visible"
            : "max-h-0 opacity-0 invisible overflow-hidden"
        }`}
      >
        <div className="px-4 pt-2 pb-6 space-y-3 bg-white/95 dark:bg-[#030712]/95 border-b border-gray-200 dark:border-gray-800/80 backdrop-blur-lg shadow-lg dark:shadow-none">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNavClick(link.id)}
              className={`block w-full text-left px-3 py-2.5 rounded-lg text-base font-medium transition-colors cursor-pointer ${
                currentActiveSection === link.id
                  ? "bg-[white] text-[#2E8B57] border-l-2 border-[#2E8B57] dark:bg-[#2E8B57]/10 dark:text-[#2E8B57] dark:border-[#2E8B57] pl-2.5"
                  : "text-gray-600 hover:text-gray-900 hover:bg-gray-100 dark:text-gray-400 dark:hover:text-white dark:hover:bg-gray-800/30"
              }`}
            >
              {link.label}
            </button>
          ))}
          <div className="pt-4 border-t border-gray-200 dark:border-gray-800 flex items-center justify-between px-3">
            <div className="flex space-x-4">
              <a
                href={portfolioData.contact.github}
                target="_blank"
                rel="noreferrer"
                className="text-gray-500 hover:text-gray-900 p-2 hover:bg-gray-100 dark:text-gray-400 dark:hover:text-white dark:hover:bg-gray-800/50 rounded-lg transition-colors"
              >
                <Github size={20} />
              </a>
              <a
                href={portfolioData.contact.linkedin}
                target="_blank"
                rel="noreferrer"
                className="text-gray-500 hover:text-[#0077b5] p-2 hover:bg-gray-100 dark:text-gray-400 dark:hover:text-[#0077b5] dark:hover:bg-gray-800/50 rounded-lg transition-colors"
              >
                <Linkedin size={20} />
              </a>
            </div>
            <button
              onClick={() => handleNavClick("contact")}
              className="px-5 py-2 rounded-lg bg-[#2E8B57] text-white font-medium text-sm hover:bg-[#2E8B57] transition-colors cursor-pointer"
            >
              Contact
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
