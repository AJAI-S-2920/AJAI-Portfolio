
import { useState, useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  X,
  BriefcaseBusiness,
  Award,
  GraduationCap,
} from "lucide-react";

const experiences = [
  {
    company: "NLC India Limited",
    role: "Web Development Intern",
    period: "22 June 2026 – 10 July 2026",
    type: "Internship Training",
    description:
      "Completed internship training at NLC India Limited, Learning & Development Centre, Neyveli. Gained practical exposure to modern web development technologies and tools.",
    tags: ["Web Development", "React", "HTML", "CSS", "Python", "Firebase"],
  },
  {
    company: "Future Interns",
    role: "Cyber Security Intern",
    period: "1 Month",
    type: "Internship",
    description:
      "Developed a Flask-based secure file-sharing system using AES encryption to protect files and improve secure data exchange.",
    tags: ["Cyber Security", "Python", "Flask", "AES Encryption"],
  },
];

const certificates = [
  {
    title: "Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate",
    issuer: "Oracle University",
    date: "29 August 2025",
    category: "AI & Cloud",
    image: "/certificates/oracle-ai-foundations-2025.jpg",
  },
  {
    title: "Oracle Cloud Infrastructure 2025 Certified Generative AI Professional",
    issuer: "Oracle University",
    date: "31 October 2025",
    category: "Generative AI",
    image: "/certificates/oracle-generative-ai-professional.jpg",
  },
  {
    title: "Agentic AI Certified Foundations Associate",
    issuer: "Oracle University",
    date: "29 June 2026",
    category: "Agentic AI",
    image: "/certificates/oracle-agentic-ai-foundations.jpg",
  },
  {
    title: "Oracle Cloud Infrastructure Certified AI Foundations Associate",
    issuer: "Oracle University",
    date: "2 August 2026",
    category: "AI & Cloud",
    image: "/certificates/oracle-ai-foundations-2026.jpg",
  },
  {
    title: "Internship 6.0 (B 13): Smart Speech Improvement Platform",
    issuer: "Infosys Springboard",
    date: "1 June 2026",
    category: "Internship",
    image: "/certificates/infosys-internship.jpg",
  },
  {
    title: "Certificate of Training – Internship",
    issuer: "NLC India Limited",
    date: "22 June – 10 July 2026",
    category: "Internship",
    image: "/certificates/nlc-internship.jpg",
  },
  {
    title: "New Gen Literacy – Coding using Python",
    issuer: "Livewire",
    date: "20 May – 9 July 2024",
    category: "Programming",
    image: "/certificates/livewire-python.jpg",
  },
  {
    title: "National Conference – NCIETCA 2025",
    issuer: "VELS Institute of Science, Technology and Advanced Studies",
    date: "31 October 2025",
    category: "Conference",
    image: "/certificates/vels-conference.jpg",
  },
];

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="mb-12">
      <p className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-emerald-700">
        {eyebrow}
      </p>
      <h2 className="text-3xl font-bold tracking-tight text-slate-900 md:text-5xl">
        {title}
      </h2>
      <p className="mt-4 max-w-2xl text-base leading-7 text-slate-500">
        {description}
      </p>
    </div>
  );
}

export default function JourneySection() {
  const [selectedCertificate, setSelectedCertificate] = useState(null);
  const [paused, setPaused] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const trackRef = useRef(null);

  const moveGallery = (direction) => {
    const track = trackRef.current;
    if (!track) return;

    const card = track.querySelector(".certificate-card");
    if (!card) return;

    const gap = 24;
    const distance = card.getBoundingClientRect().width + gap;

    track.scrollBy({
      left: direction * distance,
      behavior: "smooth",
    });

    setActiveIndex((current) =>
      (current + direction + certificates.length) % certificates.length
    );
  };

  useEffect(() => {
    if (paused) return;

    const timer = setInterval(() => {
      const track = trackRef.current;
      if (!track) return;

      const card = track.querySelector(".certificate-card");
      if (!card) return;

      const distance = card.getBoundingClientRect().width + 24;

      if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 10) {
        track.scrollTo({ left: 0, behavior: "smooth" });
        setActiveIndex(0);
      } else {
        track.scrollBy({ left: distance, behavior: "smooth" });
        setActiveIndex((current) => (current + 1) % certificates.length);
      }
    }, 5000);

    return () => clearInterval(timer);
  }, [paused]);

  return (
    <section id="work" className="overflow-hidden bg-[#FAFAF8] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Professional Journey"
          title="Work Experience"
          description="Practical experiences that helped me build technical knowledge and real-world development skills."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {experiences.map((item, index) => (
            <motion.div
              key={item.company}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="mb-6 flex items-start justify-between">
                <div className="rounded-2xl bg-slate-100 p-3 text-slate-800">
                  <BriefcaseBusiness size={23} />
                </div>
                <span className="rounded-full bg-emerald-50 px-4 py-2 text-xs font-semibold text-emerald-800">
                  {item.type}
                </span>
              </div>

              <h3 className="text-2xl font-bold text-slate-900">{item.company}</h3>
              <p className="mt-2 font-semibold text-emerald-700">{item.role}</p>
              <p className="mt-2 text-sm text-slate-400">{item.period}</p>
              <p className="mt-5 leading-7 text-slate-600">{item.description}</p>

              <div className="mt-6 flex flex-wrap gap-2">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-28">
          <SectionHeading
            eyebrow="Learning Milestone"
            title="My Certificates"
            description="Learning milestones and professional development experiences that contribute to my technical journey."
          />

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col gap-6 rounded-3xl border border-slate-200 bg-white p-7 shadow-sm md:flex-row md:items-center md:p-9"
          >
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-800">
              <GraduationCap size={30} />
            </div>
            <div className="flex-1">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-700">
                Workshop
              </p>
              <h3 className="mt-2 text-xl font-bold text-slate-900 md:text-2xl">
                Interview Preparation Workshop
              </h3>
              <p className="mt-2 font-medium text-slate-500">
                GeeksforGeeks · R.M.K. Engineering College
              </p>
              <p className="mt-3 max-w-3xl leading-7 text-slate-600">
                Participated in an interview preparation workshop at R.M.K.
                Engineering College, focusing on placement preparation and
                technical interview skills.
              </p>
            </div>
            <Award className="hidden shrink-0 text-emerald-700 md:block" size={34} />
          </motion.div>
        </div>

        <div className="mt-28">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-emerald-700">
                Learning & Recognition
              </p>
              <h2 className="text-3xl font-bold tracking-tight text-slate-900 md:text-5xl">
                My Achievements
              </h2>
              <p className="mt-4 max-w-2xl text-slate-500">
                Certifications and milestones from my continuous learning journey.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <span className="mr-2 text-sm font-semibold text-slate-500">
                {String(activeIndex + 1).padStart(2, "0")} / 08
              </span>
              <button
                onClick={() => moveGallery(-1)}
                className="rounded-full border border-slate-300 bg-white p-3 text-slate-800 transition hover:border-emerald-700 hover:bg-emerald-700 hover:text-white"
                aria-label="Previous certificate"
              >
                <ArrowLeft size={19} />
              </button>
              <button
                onClick={() => moveGallery(1)}
                className="rounded-full border border-slate-300 bg-white p-3 text-slate-800 transition hover:border-emerald-700 hover:bg-emerald-700 hover:text-white"
                aria-label="Next certificate"
              >
                <ArrowRight size={19} />
              </button>
            </div>
          </div>

          <div
            ref={trackRef}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onTouchStart={() => setPaused(true)}
            onTouchEnd={() => setPaused(false)}
            className="flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth py-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {certificates.map((certificate, index) => (
              <button
                key={certificate.title}
                onClick={() => setSelectedCertificate(certificate)}
                className="certificate-card group relative w-[290px] shrink-0 snap-start overflow-hidden rounded-[24px] border border-[#D6C08A]/50 bg-gradient-to-br from-[#064E3B] via-[#047857] to-[#022C22] p-3 text-left shadow-[0_15px_45px_rgba(6,78,59,0.18)] transition duration-500 hover:-translate-y-2 hover:border-[#E5C77B] hover:shadow-[0_25px_65px_rgba(6,78,59,0.3)] md:w-[360px]"
              >
                <div className="relative flex h-[220px] items-center justify-center overflow-hidden rounded-[17px] border border-white/40 bg-white p-3 md:h-[250px]">
                  <img
                    src={certificate.image}
                    alt={certificate.title}
                    className="h-full w-full object-contain transition duration-500 group-hover:scale-[1.04]"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition duration-300 group-hover:bg-black/10">
                    <span className="translate-y-3 rounded-full bg-white px-4 py-2 text-xs font-bold text-emerald-900 opacity-0 shadow-lg transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                      View Certificate <ArrowUpRight className="ml-1 inline" size={14} />
                    </span>
                  </div>
                </div>

                <div className="px-3 pb-3 pt-5">
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#E5C77B]">
                    {certificate.category}
                  </p>
                  <h3 className="mt-2 line-clamp-2 min-h-[48px] text-lg font-bold leading-6 text-white">
                    {certificate.title}
                  </h3>
                  <p className="mt-3 text-sm font-medium text-emerald-100/90">
                    {certificate.issuer}
                  </p>
                  <p className="mt-2 text-xs text-emerald-100/65">
                    {certificate.date}
                  </p>
                </div>
              </button>
            ))}
          </div>
          <p className="mt-3 text-center text-xs text-slate-400">
            Use the arrows or swipe to explore · Hover to pause automatic movement
          </p>
        </div>
      </div>

      <AnimatePresence>
        {selectedCertificate && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCertificate(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(event) => event.stopPropagation()}
              className="relative w-full max-w-4xl rounded-3xl bg-white p-4 shadow-2xl md:p-7"
            >
              <button
                onClick={() => setSelectedCertificate(null)}
                className="absolute right-4 top-4 z-10 rounded-full bg-slate-900 p-2 text-white transition hover:bg-emerald-700"
                aria-label="Close certificate preview"
              >
                <X size={20} />
              </button>
              <img
                src={selectedCertificate.image}
                alt={selectedCertificate.title}
                className="max-h-[70vh] w-full rounded-xl bg-slate-50 object-contain"
              />
              <h3 className="mt-5 pr-10 text-xl font-bold text-slate-900">
                {selectedCertificate.title}
              </h3>
              <p className="mt-2 text-sm text-slate-500">
                {selectedCertificate.issuer} · {selectedCertificate.date}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
