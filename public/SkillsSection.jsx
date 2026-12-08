
import { motion } from "framer-motion";

const skillGroups = [
  {
    number: "01",
    title: "Programming Languages",
    description: "Building the logic behind applications.",
    skills: ["Python", "Java", "SQL", "JavaScript"],
  },
  {
    number: "02",
    title: "Frontend Development",
    description: "Creating modern and responsive interfaces.",
    skills: ["HTML", "CSS", "React.js", "Tailwind CSS"],
  },
  {
    number: "03",
    title: "AI & Machine Learning",
    description: "Exploring intelligent and generative systems.",
    skills: ["Artificial Intelligence", "Machine Learning", "Generative AI", "LLMs"],
  },
  {
    number: "04",
    title: "Tools & Technologies",
    description: "Tools for development and collaboration.",
    skills: ["Git", "GitHub", "Firebase", "Jupyter Notebook"],
  },
];

export default function SkillsSection() {
  return (
    <section className="skills-section" id="skills">
      <style>{`
        .skills-section {
          background: #f8f7f4;
          padding: 115px 8%;
          color: #171717;
          font-family: Inter, Arial, sans-serif;
        }

        .skills-container {
          max-width: 1250px;
          margin: auto;
        }

        .skills-label {
          color: #9a8061;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 4px;
          margin-bottom: 25px;
        }

        .skills-heading {
          margin: 0;
          font-size: clamp(42px, 6vw, 76px);
          line-height: 1.08;
          letter-spacing: -4px;
          font-weight: 800;
        }

        .skills-heading span {
          color: #a18a6d;
          font-family: Georgia, serif;
          font-style: italic;
          font-weight: 400;
        }

        .skills-subtitle {
          max-width: 560px;
          color: #777;
          font-size: 14px;
          line-height: 1.8;
          margin-top: 20px;
        }

        .skills-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 18px;
          margin-top: 65px;
        }

        .skill-group {
          position: relative;
          min-height: 265px;
          padding: 32px;
          background: #fff;
          border: 1px solid #ece8e1;
          transition: transform .35s ease, box-shadow .35s ease;
        }

        .skill-group:hover {
          transform: translateY(-7px);
          box-shadow: 0 20px 45px rgba(0,0,0,.06);
        }

        .skill-number {
          color: #a18a6d;
          font-size: 11px;
          letter-spacing: 2px;
        }

        .skill-group h3 {
          margin: 25px 0 9px;
          font-size: 23px;
          letter-spacing: -1px;
        }

        .skill-group p {
          color: #888;
          font-size: 12px;
          margin-bottom: 27px;
        }

        .skill-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 9px;
        }

        .skill-tag {
          padding: 10px 15px;
          border: 1px solid #e9e5de;
          border-radius: 30px;
          font-size: 11px;
          color: #555;
          transition: .25s ease;
        }

        .skill-tag:hover {
          color: white;
          background: #222;
          border-color: #222;
        }

        .skills-footer {
          display: flex;
          justify-content: space-between;
          gap: 20px;
          margin-top: 65px;
          padding-top: 25px;
          border-top: 1px solid #e5e0d8;
          color: #999;
          font-size: 10px;
          letter-spacing: 2px;
        }

        @media(max-width: 750px) {
          .skills-section {
            padding: 80px 7%;
          }

          .skills-grid {
            grid-template-columns: 1fr;
            margin-top: 45px;
          }

          .skills-heading {
            letter-spacing: -2px;
          }

          .skill-group {
            min-height: 230px;
            padding: 25px;
          }
        }

        @media(max-width: 450px) {
          .skills-footer {
            flex-direction: column;
            font-size: 9px;
          }
        }
      `}</style>

      <div className="skills-container">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="skills-label">02 / MY EXPERTISE</div>

          <h2 className="skills-heading">
            Technologies I
            <br />
            <span>work with.</span>
          </h2>

          <p className="skills-subtitle">
            A growing collection of technologies and tools I use
            to develop applications, explore AI and turn ideas into
            working solutions.
          </p>
        </motion.div>

        <div className="skills-grid">
          {skillGroups.map((group, index) => (
            <motion.div
              className="skill-group"
              key={group.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.12 }}
            >
              <span className="skill-number">{group.number} / 04</span>

              <h3>{group.title}</h3>
              <p>{group.description}</p>

              <div className="skill-tags">
                {group.skills.map((skill) => (
                  <span className="skill-tag" key={skill}>
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="skills-footer">
          <span>CONTINUOUSLY LEARNING</span>
          <span>BUILDING SKILLS FOR THE FUTURE</span>
        </div>
      </div>
    </section>
  );
}
