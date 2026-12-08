
import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

const projects = [
  {
    id: 1,
    number: "01",
    title: "SovereignAI",
    subtitle: "Sovereign Agentic AI Workbench",
    category: "AI / ML",
    description:
      "An on-premise agentic AI workbench designed for secure industrial workflows, intelligent document processing and private AI operations.",
    technologies: ["Python", "Generative AI", "RAG", "LLMs"],
    image: "/projects/sovereignai.png",
    status: "In Development",
    github: null,
  },
  {
    id: 2,
    number: "02",
    title: "ANI AI",
    subtitle: "Personal AI Assistant",
    category: "AI / ML",
    description:
      "An intelligent AI assistant experience designed to make interactions with AI more accessible through a modern conversational interface.",
    technologies: ["React", "Python", "Flask", "LLMs"],
    image: "/projects/ani-ai.png",
    status: "In Development",
    github: null,
  },
  {
    id: 3,
    number: "03",
    title: "STAR ROCK",
    subtitle: "College Technical Club Platform",
    category: "Web Development",
    description:
      "A digital platform concept for a college technical club, bringing together events, activities, student engagement and intelligent features.",
    technologies: ["React", "Android", "AI"],
    image: "/projects/star-rock.png",
    status: "In Development",
    github: null,
  },
  {
    id: 4,
    number: "04",
    title: "Smart Complaint",
    subtitle: "Complaint Management System",
    category: "Web Development",
    description:
      "A web-based complaint management system built to organize complaints, generate unique complaint IDs and provide a structured management workflow.",
    technologies: ["React", "Firebase", "JavaScript", "CSS"],
    image: "/projects/smart-complaint.png",
    status: "Repository Available",
    github:
      "https://github.com/AJAI-S-2920/CHUBSE-Smart-Complaint-Management-System",
  },
];

const wrapIndex = (index) =>
  (index + projects.length) % projects.length;

export default function ProjectsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [imageErrors, setImageErrors] = useState({});

  const activeProject = projects[activeIndex];

  const nextProject = useCallback(() => {
    setActiveIndex((current) => wrapIndex(current + 1));
  }, []);

  const previousProject = useCallback(() => {
    setActiveIndex((current) => wrapIndex(current - 1));
  }, []);

  useEffect(() => {
    if (paused) return;

    const interval = setInterval(() => {
      nextProject();
    }, 1500);

    return () => clearInterval(interval);
  }, [paused, nextProject, activeIndex]);

  const getRelativePosition = (index) => {
    let difference = index - activeIndex;

    if (difference > projects.length / 2) {
      difference -= projects.length;
    }

    if (difference < -projects.length / 2) {
      difference += projects.length;
    }

    return difference;
  };

  const markImageError = (id) => {
    setImageErrors((previous) => ({
      ...previous,
      [id]: true,
    }));
  };

  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-[#101114] px-5 py-24 text-white sm:px-8 sm:py-32"
    >
      {/* Background atmosphere */}
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-orange-500/[0.07] blur-[130px]" />

      <div className="pointer-events-none absolute right-0 top-0 h-80 w-80 rounded-full bg-blue-500/[0.05] blur-[110px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-xs font-bold uppercase tracking-[0.4em] text-orange-400">
            AJAI S / SELECTED WORK
          </p>

          <div className="mt-6 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <h2 className="text-5xl font-black leading-[1.05] tracking-tight sm:text-7xl">
                Ideas into
                <br />
                <span className="text-orange-400">Reality.</span>
              </h2>

              <p className="mt-6 max-w-lg text-sm leading-8 text-gray-400 sm:text-base">
                A visual journey through my experiments, engineering
                projects and explorations in artificial intelligence.
              </p>
            </div>

            <div className="flex items-center gap-3 text-xs font-bold tracking-[0.2em] text-gray-500">
              <span className="h-px w-10 bg-orange-500" />
              FOUR PROJECTS
            </div>
          </div>
        </motion.div>

        {/* Gallery */}
        <div
          className="relative mt-16"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
              setPaused(false);
            }
          }}
        >
          {/* Side previews and central image */}
          <div className="relative flex h-[260px] items-center justify-center sm:h-[390px] lg:h-[490px]">

            {projects.map((project, index) => {
              const position = getRelativePosition(index);
              const isActive = position === 0;

              // Keep neighboring previews subtle.
              const visible = Math.abs(position) <= 1;

              return (
                <motion.div
                  key={project.id}
                  initial={false}
                  animate={{
                    x:
                      position === 0
                        ? "0%"
                        : position === -1
                          ? "-77%"
                          : position === 1
                            ? "77%"
                            : position < 0
                              ? "-150%"
                              : "150%",
                    scale: isActive ? 1 : 0.76,
                    opacity: isActive ? 1 : visible ? 0.42 : 0,
                    zIndex: isActive ? 20 : 10,
                  }}
                  transition={{
                    duration: 0.8,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`absolute w-[88%] sm:w-[76%] lg:w-[72%] ${
                    !visible ? "pointer-events-none" : ""
                  }`}
                  style={{
                    filter: isActive ? "none" : "blur(1px)",
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    disabled={isActive}
                    aria-label={`View ${project.title}`}
                    className={`relative block w-full overflow-hidden rounded-2xl border bg-[#202126] text-left shadow-2xl transition-colors sm:rounded-[26px] ${
                      isActive
                        ? "border-white/20 shadow-black/50"
                        : "border-white/10"
                    }`}
                  >
                    {/* Browser header */}
                    <div className="flex h-8 items-center gap-2 border-b border-white/10 bg-[#1b1c20] px-3 sm:h-11 sm:px-5">
                      <span className="h-2 w-2 rounded-full bg-red-400 sm:h-2.5 sm:w-2.5" />
                      <span className="h-2 w-2 rounded-full bg-yellow-400 sm:h-2.5 sm:w-2.5" />
                      <span className="h-2 w-2 rounded-full bg-green-400 sm:h-2.5 sm:w-2.5" />

                      <div className="ml-3 flex-1 rounded-md bg-white/[0.06] px-3 py-1 text-[8px] text-gray-500 sm:text-[10px]">
                        ajai.dev / {project.title}
                      </div>
                    </div>

                    {/* Actual project screenshot */}
                    <div className="relative aspect-[16/9] overflow-hidden bg-[#25262a]">
                      {!imageErrors[project.id] ? (
                        <img
                          src={project.image}
                          alt={`${project.title} project preview`}
                          loading="lazy"
                          onError={() => markImageError(project.id)}
                          className="h-full w-full object-contain"
                        />
                      ) : (
                        <div className="flex h-full flex-col items-center justify-center text-gray-500">
                          <span className="text-6xl font-black opacity-20">
                            {project.number}
                          </span>
                          <span className="mt-3 text-xs tracking-widest">
                            {project.title.toUpperCase()}
                          </span>
                        </div>
                      )}

                      {!isActive && (
                        <div className="absolute inset-0 bg-black/20" />
                      )}
                    </div>
                  </button>
                </motion.div>
              );
            })}
          </div>

          {/* Featured project information */}
          <div className="relative mx-auto mt-10 max-w-4xl text-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeProject.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4 }}
              >
                <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-orange-400">
                  {activeProject.category} / {activeProject.number}
                </p>

                <h3 className="mt-4 text-4xl font-black tracking-tight sm:text-6xl">
                  {activeProject.title}
                  <span className="text-orange-400">.</span>
                </h3>

                <p className="mt-3 text-sm font-semibold text-gray-400">
                  {activeProject.subtitle}
                </p>

                <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-gray-400">
                  {activeProject.description}
                </p>

                <div className="mt-6 flex flex-wrap justify-center gap-2">
                  {activeProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-[10px] font-semibold text-gray-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-7">
                  {activeProject.github ? (
                    <a
                      href={activeProject.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-3 rounded-full bg-orange-500 px-7 py-4 text-xs font-bold text-white transition hover:-translate-y-1 hover:bg-orange-600"
                    >
                      Explore Repository
                      <span className="text-base">↗</span>
                    </a>
                  ) : (
                    <span className="inline-flex rounded-full border border-white/10 px-6 py-3 text-xs font-semibold text-gray-400">
                      {activeProject.status}
                    </span>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation */}
          <div className="mt-12 flex flex-col items-center justify-center gap-7 sm:flex-row">

            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={previousProject}
                aria-label="Previous project"
                className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15 text-xl text-white transition hover:border-orange-400 hover:bg-orange-500"
              >
                ←
              </button>

              <button
                type="button"
                onClick={nextProject}
                aria-label="Next project"
                className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15 text-xl text-white transition hover:border-orange-400 hover:bg-orange-500"
              >
                →
              </button>
            </div>

            {/* Project indicators */}
            <div className="flex items-center gap-3">
              {projects.map((project, index) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Go to project ${project.number}`}
                  aria-current={activeIndex === index ? "true" : undefined}
                  className={`h-1.5 rounded-full transition-all duration-500 ${
                    activeIndex === index
                      ? "w-12 bg-orange-500"
                      : "w-5 bg-white/20 hover:bg-white/50"
                  }`}
                />
              ))}
            </div>

            <span className="text-xs font-bold tracking-[0.2em] text-gray-500">
              {activeProject.number} / 04
            </span>
          </div>

          {/* Auto-play indicator */}
          <p className="mt-6 text-center text-[9px] font-semibold uppercase tracking-[0.25em] text-gray-600">
            {paused ? "AUTOPLAY PAUSED" : "AUTOMATIC PRESENTATION"}
          </p>
        </div>

        {/* Bottom CTA */}
        <div className="mt-28 border-t border-white/10 pt-12 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-orange-400">
            HAVE AN IDEA?
          </p>

          <h3 className="mt-5 text-3xl font-black sm:text-5xl">
            Let's build what's next.
          </h3>

          <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-gray-400">
            Open to meaningful collaborations, innovative ideas and
            opportunities in AI and software engineering.
          </p>

          <a
            href="#contact"
            className="mt-8 inline-flex rounded-full bg-white px-8 py-4 text-sm font-bold text-black transition hover:-translate-y-1 hover:bg-orange-400"
          >
            Let's Connect ↗
          </a>
        </div>
      </div>
    </section>
  );
}
