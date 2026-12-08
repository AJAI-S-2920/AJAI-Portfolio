
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import AIAssistant from "./AIAssistant";
import JourneySection from "./JourneySection";
import ContactSection from "./ContactSection";
import ProjectsSection from "./ProjectsSection";
import AboutSection from "./AboutSection";
import HeroSection from "./HeroSection";

const navItems = [
  { name: "Home", id: "home" },
  { name: "About", id: "about" },
  { name: "Skills", id: "skills" },
  { name: "Projects", id: "projects" },
  { name: "Work", id: "work" },
  { name: "Certificates", id: "certificates" },
  { name: "Contact", id: "contact" },
];

const skillGroups = [
  {
    title: "Programming Languages",
    color: "bg-orange-50",
    skills: ["Python", "Java", "SQL", "JavaScript"],
  },
  {
    title: "Frontend Development",
    color: "bg-blue-50",
    skills: ["HTML", "CSS", "React.js", "Tailwind CSS"],
  },
  {
    title: "AI & Machine Learning",
    color: "bg-purple-50",
    skills: [
      "Artificial Intelligence",
      "Machine Learning",
      "Generative AI",
      "LLMs",
    ],
  },
  {
    title: "Tools & Technologies",
    color: "bg-green-50",
    skills: ["Git", "GitHub", "Firebase", "Jupyter Notebook"],
  },
];

function SkillsSection() {
  return (
    <section id="skills" className="bg-[#fafafa] px-6 py-28 sm:py-36">
      <div className="mx-auto max-w-6xl">
        <p className="text-sm font-bold uppercase tracking-[0.3em] text-emerald-600">
          My Expertise
        </p>

        <h2 className="mt-4 text-5xl font-black tracking-tight sm:text-6xl">
          Technical <span className="text-emerald-600">Arsenal.</span>
        </h2>

        <p className="mt-5 max-w-xl leading-7 text-gray-500">
          Technologies and tools I work with while building software
          applications and exploring intelligent solutions.
        </p>

        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {skillGroups.map((group, index) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.12 }}
              className={`${group.color} rounded-[30px] p-8 transition hover:-translate-y-2 hover:shadow-xl`}
            >
              <h3 className="text-xl font-bold">{group.title}</h3>

              <div className="mt-7 flex flex-wrap gap-3">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-white/80 bg-white px-4 py-3 text-sm font-semibold shadow-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function App() {
  const [activeSection, setActiveSection] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const currentPosition = window.scrollY + 180;
      let currentSection = "home";

      navItems.forEach((item) => {
        const section = document.getElementById(item.id);

        if (section && section.offsetTop <= currentPosition) {
          currentSection = item.id;
        }
      });

      setActiveSection(currentSection);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavigation = (id) => {
    const section = document.getElementById(id);

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }

    setActiveSection(id);
    setMenuOpen(false);
  };

  return (
    <main className="min-h-screen overflow-hidden bg-[#fafafa] text-[#20232a]">

      {/* PREMIUM NAVIGATION */}
      <nav className="fixed left-1/2 top-4 z-50 w-[94%] max-w-7xl -translate-x-1/2">
        <div className="flex items-center justify-between rounded-full border border-white/10 bg-[#071B16]/90 px-4 py-3 shadow-[0_12px_50px_rgba(0,0,0,0.18)] backdrop-blur-2xl sm:px-6">

          {/* CUSTOM AJAI S BRAND LOGO */}
          <button
            onClick={() => handleNavigation("home")}
            aria-label="Go to homepage"
            className="group flex items-center gap-3"
          >
            {/* AJ MONOGRAM */}
            <span className="relative flex h-12 w-12 shrink-0 items-center justify-center">
              <span className="absolute inset-0 rotate-45 rounded-2xl border border-[#E5C77B]/60 transition-all duration-700 group-hover:rotate-[135deg] group-hover:border-[#F5E6B5]" />

              <span className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl border border-[#E5C77B]/40 bg-gradient-to-br from-[#174D39] via-[#0B2B20] to-[#06140F] shadow-[0_0_25px_rgba(229,199,123,0.12)] transition-all duration-500 group-hover:scale-110 group-hover:shadow-[0_0_30px_rgba(229,199,123,0.3)]">
                <span className="absolute -right-3 -top-3 h-8 w-8 rounded-full bg-[#E5C77B]/20 blur-xl" />

                <span className="relative text-lg font-black tracking-tighter text-[#E5C77B]">
                  AJ
                </span>
              </span>
            </span>

            {/* AJAI S WORDMARK */}
            <span className="flex flex-col items-start leading-none">
              <span className="flex items-center gap-1 text-[17px] font-black tracking-[0.17em] text-white transition-all duration-300 group-hover:tracking-[0.22em]">
                AJAI
                <span className="text-[#E5C77B]">S.</span>
              </span>

              <span className="mt-1.5 flex items-center gap-1.5 text-[8px] font-semibold uppercase tracking-[0.28em] text-white/45 transition-colors group-hover:text-[#E5C77B]/80">
                <span className="h-px w-4 bg-[#E5C77B]/70" />
                AI Developer
                <span className="h-px w-4 bg-[#E5C77B]/70" />
              </span>
            </span>
          </button>

          {/* DESKTOP NAVIGATION */}
          <div className="hidden items-center gap-1 xl:flex">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavigation(item.id)}
                className={`relative rounded-full px-4 py-3 text-[13px] font-semibold transition-all duration-300 ${
                  activeSection === item.id
                    ? "bg-[#E5C77B] text-[#071B16] shadow-lg"
                    : "text-white/70 hover:bg-white/10 hover:text-white"
                }`}
              >
                {item.name}
              </button>
            ))}
          </div>

          {/* RESUME AND MOBILE MENU */}
          <div className="flex items-center gap-3">
            <a
              href="/Ajai_S_Resume.pdf"
              download="Ajai_S_Resume.pdf"
              className="rounded-full bg-[#E5C77B] px-5 py-3 text-xs font-bold text-[#071B16] transition duration-300 hover:-translate-y-1 hover:bg-white sm:px-6 sm:text-sm"
            >
              Resume <span className="ml-1">↗</span>
            </a>

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-xl text-white transition hover:border-[#E5C77B] hover:text-[#E5C77B] xl:hidden"
            >
              {menuOpen ? "✕" : "☰"}
            </button>
          </div>
        </div>

        {/* MOBILE NAVIGATION */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="mt-3 overflow-hidden rounded-[28px] border border-white/10 bg-[#071B16]/95 p-3 shadow-2xl backdrop-blur-2xl xl:hidden"
            >
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => handleNavigation(item.id)}
                    className={`rounded-2xl px-4 py-4 text-sm font-semibold transition ${
                      activeSection === item.id
                        ? "bg-[#E5C77B] text-[#071B16]"
                        : "bg-white/5 text-white/80 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    {item.name}
                  </button>
                ))}
              </div>

              <p className="mt-4 text-center text-[10px] font-semibold uppercase tracking-[0.3em] text-[#E5C77B]/70">
                AJAI S. · Portfolio
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* MAIN SECTIONS */}
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />

      {/* WORK AND CERTIFICATES */}
      <JourneySection />

      <ContactSection />

      {/* FOOTER */}
      <footer className="bg-[#071B16] px-6 py-10 text-center text-sm text-white">
        <p className="font-semibold">
          © 2026 AJAI S. All rights reserved.
        </p>

        <p className="mt-3 text-[#E5C77B]/70">
          Designed & Built with passion.
        </p>
      </footer>

      {/* AI ASSISTANT */}
      <AIAssistant />
    </main>
  );
}

export default App;
