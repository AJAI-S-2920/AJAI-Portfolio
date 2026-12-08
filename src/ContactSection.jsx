
import { motion } from "framer-motion";

const contacts = [
  {
    name: "LinkedIn",
    detail: "Let's connect professionally",
    link: "https://www.linkedin.com/in/ajai-ajai-s-522w43a32a/",
    icon: "in",
    label: "PROFESSIONAL NETWORK",
  },
  {
    name: "GitHub",
    detail: "Explore my projects and code",
    link: "https://github.com/AJAI-S-2920",
    icon: "⌘",
    label: "CODE & PROJECTS",
  },
  {
    name: "Email",
    detail: "240996.it@rmkec.ac.in",
    link: "mailto:240996.it@rmkec.ac.in",
    icon: "✉",
    label: "DIRECT CONTACT",
  },
];

export default function ContactSection() {
  return (
    <>
      <section
        id="contact"
        className="relative isolate overflow-hidden bg-[#071B16] px-6 py-28 text-white sm:py-36"
      >
        <div className="pointer-events-none absolute -left-40 top-10 -z-10 h-96 w-96 rounded-full bg-emerald-500/15 blur-[120px]" />
        <div className="pointer-events-none absolute -right-40 bottom-0 -z-10 h-96 w-96 rounded-full bg-amber-400/10 blur-[120px]" />

        <div className="relative mx-auto max-w-7xl">
          {/* Heading */}
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mx-auto max-w-4xl text-center"
          >
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-5 py-2.5">
              <span className="text-lg text-[#E5C77B]">✦</span>
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-emerald-200">
                Get In Touch
              </span>
            </div>

            <h2 className="text-5xl font-black leading-[1.1] tracking-tight sm:text-7xl md:text-8xl">
              Let's Build
              <br />
              <span className="bg-gradient-to-r from-emerald-300 via-[#E5C77B] to-emerald-400 bg-clip-text text-transparent">
                Something Great.
              </span>
            </h2>

            <p className="mx-auto mt-8 max-w-2xl text-base leading-8 text-slate-400 md:text-lg">
              Interested in Artificial Intelligence, Generative AI,
              software development, or exciting opportunities?
              Let's connect and turn ideas into reality.
            </p>
          </motion.div>

          {/* Contact Cards */}
          <div className="mt-20 grid gap-6 md:grid-cols-3">
            {contacts.map((contact, index) => (
              <motion.a
                key={contact.name}
                href={contact.link}
                target={contact.name === "Email" ? undefined : "_blank"}
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                whileHover={{ y: -10 }}
                className="group relative overflow-hidden rounded-[28px] border border-emerald-200/10 bg-gradient-to-br from-[#10392D] via-[#0B2B22] to-[#071B16] p-8 shadow-[0_20px_60px_rgba(0,0,0,0.2)] transition duration-500 hover:border-[#E5C77B]/50 hover:shadow-[0_25px_70px_rgba(16,185,129,0.12)]"
              >
                <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-emerald-400/5 blur-2xl transition duration-500 group-hover:bg-emerald-300/15" />

                <div className="relative">
                  <div className="flex items-start justify-between">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#E5C77B]/20 bg-[#E5C77B]/10 text-3xl font-black text-[#E5C77B] transition duration-500 group-hover:rotate-6 group-hover:bg-[#E5C77B] group-hover:text-[#071B16]">
                      {contact.icon}
                    </div>

                    <span className="text-2xl text-emerald-300/50 transition duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#E5C77B]">
                      ↗
                    </span>
                  </div>

                  <p className="mt-9 text-[10px] font-bold uppercase tracking-[0.22em] text-emerald-300/60">
                    {contact.label}
                  </p>

                  <h3 className="mt-3 text-2xl font-bold text-white">
                    {contact.name}
                  </h3>

                  <p className="mt-3 min-h-12 break-words text-sm leading-6 text-slate-400">
                    {contact.detail}
                  </p>

                  <div className="mt-8 flex items-center gap-2 border-t border-white/10 pt-5 text-sm font-bold text-[#E5C77B]">
                    Connect Now
                    <span className="transition-transform group-hover:translate-x-1">
                      ↗
                    </span>
                  </div>
                </div>
              </motion.a>
            ))}
          </div>

          {/* Final CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-20 rounded-[30px] border border-[#E5C77B]/20 bg-gradient-to-r from-[#10392D] via-[#124B38] to-[#10392D] p-8 text-center md:p-12"
          >
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E5C77B]/10 text-3xl text-[#E5C77B]">
              ✉
            </div>

            <p className="mt-6 text-xs font-bold uppercase tracking-[0.25em] text-emerald-200/70">
              Open to Opportunities
            </p>

            <h3 className="mt-4 text-3xl font-black text-white md:text-4xl">
              Have an idea? Let's make it happen.
            </h3>

            <p className="mx-auto mt-4 max-w-xl leading-7 text-emerald-100/60">
              I'm always excited to collaborate, learn, build innovative
              solutions, and explore meaningful opportunities.
            </p>

            <a
              href="mailto:240996.it@rmkec.ac.in"
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#E5C77B] px-7 py-4 text-sm font-black text-[#071B16] transition duration-300 hover:scale-105 hover:bg-white"
            >
              Let's Talk
              <span>↗</span>
            </a>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-[#04110E] px-6 py-10 text-center text-white">
        <h3 className="text-3xl font-black tracking-tight">
          AJAI S<span className="text-[#E5C77B]">.</span>
        </h3>

        <p className="mt-3 text-sm text-slate-400">
          AI Engineer & Full Stack Developer
        </p>

        <div className="mx-auto my-8 max-w-6xl border-t border-white/10" />

        <p className="text-xs text-slate-500">
          © 2026 AJAI S. All rights reserved.
        </p>

        <p className="mt-2 text-xs text-slate-600">
          Designed & Built with passion.
        </p>
      </footer>
    </>
  );
}
