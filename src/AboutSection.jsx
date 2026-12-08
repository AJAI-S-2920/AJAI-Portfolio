
import { motion } from "framer-motion";

const skills = [
  "Artificial Intelligence",
  "Generative AI",
  "Python",
  "Java",
  "React.js",
  "Machine Learning",
  "Full Stack Development",
  "Problem Solving",
];

export default function AboutSection() {
  return (
    <section className="about-section" id="about">
      <style>{`
        .about-section {
          position: relative;
          padding: 120px 8%;
          background: #ffffff;
          color: #171717;
          font-family: Inter, Arial, sans-serif;
          overflow: hidden;
        }

        .about-container {
          max-width: 1250px;
          margin: auto;
        }

        .about-label {
          display: flex;
          align-items: center;
          gap: 12px;
          color: #9a8061;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 4px;
          margin-bottom: 25px;
        }

        .about-label::before {
          content: "";
          width: 35px;
          height: 1px;
          background: #9a8061;
        }

        .about-heading {
          max-width: 850px;
          margin: 0;
          font-size: clamp(42px, 6vw, 76px);
          line-height: 1.08;
          letter-spacing: -4px;
          font-weight: 800;
        }

        .about-heading span {
          font-family: Georgia, serif;
          font-weight: 400;
          font-style: italic;
          color: #a18a6d;
        }

        .about-grid {
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          gap: 90px;
          margin-top: 65px;
          align-items: start;
        }

        .about-description {
          color: #666;
          font-size: 16px;
          line-height: 1.95;
        }

        .about-description p {
          margin: 0 0 22px;
        }

        .about-description strong {
          color: #222;
          font-weight: 700;
        }

        .about-quote {
          margin-top: 35px;
          padding-left: 22px;
          border-left: 2px solid #a18a6d;
          color: #8b7254;
          font-family: Georgia, serif;
          font-size: 23px;
          font-style: italic;
          line-height: 1.5;
        }

        .about-details {
          display: grid;
          gap: 0;
        }

        .about-detail {
          padding: 20px 0;
          border-bottom: 1px solid #eae7e2;
        }

        .about-detail span {
          display: block;
          color: #999;
          font-size: 10px;
          letter-spacing: 2px;
          margin-bottom: 9px;
          font-weight: 700;
        }

        .about-detail strong {
          font-size: 17px;
          font-weight: 650;
          color: #252525;
        }

        .about-skills-area {
          margin-top: 95px;
          padding-top: 35px;
          border-top: 1px solid #eae7e2;
        }

        .about-skills-title {
          font-size: 12px;
          letter-spacing: 3px;
          color: #9a8061;
          font-weight: 700;
          margin-bottom: 25px;
        }

        .about-skills {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
        }

        .about-skill {
          padding: 13px 20px;
          border: 1px solid #e8e4dd;
          border-radius: 50px;
          font-size: 12px;
          color: #555;
          background: #fff;
          transition: all .3s ease;
        }

        .about-skill:hover {
          background: #222;
          color: #fff;
          border-color: #222;
          transform: translateY(-4px);
        }

        .about-bottom {
          margin-top: 80px;
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          border-top: 1px solid #eae7e2;
          border-bottom: 1px solid #eae7e2;
        }

        .about-stat {
          padding: 30px 20px;
          border-right: 1px solid #eae7e2;
        }

        .about-stat:last-child {
          border-right: none;
        }

        .about-stat strong {
          display: block;
          font-size: 38px;
          letter-spacing: -2px;
          color: #9a8061;
          margin-bottom: 8px;
        }

        .about-stat span {
          font-size: 10px;
          letter-spacing: 2px;
          color: #888;
          font-weight: 700;
        }

        @media (max-width: 800px) {
          .about-section {
            padding: 85px 7%;
          }

          .about-grid {
            grid-template-columns: 1fr;
            gap: 35px;
          }

          .about-heading {
            letter-spacing: -2px;
          }
        }

        @media (max-width: 500px) {
          .about-section {
            padding: 70px 6%;
          }

          .about-description {
            font-size: 14px;
          }

          .about-bottom {
            grid-template-columns: 1fr;
          }

          .about-stat {
            border-right: none;
            border-bottom: 1px solid #eae7e2;
          }

          .about-stat:last-child {
            border-bottom: none;
          }
        }
      `}</style>

      <div className="about-container">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="about-label">01 / ABOUT ME</div>

          <h2 className="about-heading">
            Turning curiosity into
            <br />
            <span>intelligent solutions.</span>
          </h2>
        </motion.div>

        <div className="about-grid">
          <motion.div
            className="about-description"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p>
              Hello! I'm <strong>Ajai S</strong>, an Information Technology
              student passionate about building meaningful digital
              experiences and intelligent applications.
            </p>

            <p>
              My interests include <strong>Artificial Intelligence,
              Generative AI, Machine Learning</strong> and full-stack
              development. I enjoy transforming ideas into practical
              solutions through technology.
            </p>

            <p>
              Through academic projects and internships, I have explored
              web development, Python programming, AI applications and
              software development.
            </p>

            <p>
              My goal is to grow as an <strong>AI Engineer</strong> and
              contribute to innovative products that solve real-world
              problems.
            </p>

            <div className="about-quote">
              "Learn continuously. Build intelligently. Create impact."
            </div>
          </motion.div>

          <motion.div
            className="about-details"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="about-detail">
              <span>NAME</span>
              <strong>Ajai S</strong>
            </div>

            <div className="about-detail">
              <span>EDUCATION</span>
              <strong>B.Tech Information Technology</strong>
            </div>

            <div className="about-detail">
              <span>COLLEGE</span>
              <strong>R.M.K. Engineering College</strong>
            </div>

            <div className="about-detail">
              <span>CURRENT YEAR</span>
              <strong>Third Year</strong>
            </div>

            <div className="about-detail">
              <span>CAREER INTEREST</span>
              <strong>AI Engineer / Generative AI Developer</strong>
            </div>

            <div className="about-detail">
              <span>LOCATION</span>
              <strong>Tamil Nadu, India</strong>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="about-skills-area"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="about-skills-title">
            AREAS OF INTEREST & EXPERTISE
          </div>

          <div className="about-skills">
            {skills.map((skill) => (
              <span className="about-skill" key={skill}>
                {skill}
              </span>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="about-bottom"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="about-stat">
            <strong>03+</strong>
            <span>INTERNSHIP / PROJECT EXPERIENCES</span>
          </div>

          <div className="about-stat">
            <strong>AI</strong>
            <span>PRIMARY CAREER DIRECTION</span>
          </div>

          <div className="about-stat">
            <strong>∞</strong>
            <span>PASSION FOR LEARNING</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
