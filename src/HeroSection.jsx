
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const projects = [
  {
    id: 1,
    title: "SovereignAI",
    category: "AGENTIC AI WORKBENCH",
    image: "/projects/sovereignai.png",
    number: "01",
  },
  {
    id: 2,
    title: "ANI AI",
    category: "PERSONAL AI ASSISTANT",
    image: "/projects/ani-ai.png",
    number: "02",
  },
  {
    id: 3,
    title: "STAR ROCK",
    category: "TECHNICAL CLUB PLATFORM",
    image: "/projects/star-rock.png",
    number: "03",
  },
  {
    id: 4,
    title: "Smart Complaint",
    category: "WEB APPLICATION",
    image: "/projects/smart-complaint.png",
    number: "04",
  },
];

function ProjectCard({ project, position, onClick }) {
  return (
    <motion.button
      type="button"
      className={`gallery-card ${position.className}`}
      onClick={onClick}
      animate={{
        x: position.x,
        y: "-50%",
        scale: position.scale,
        rotateY: position.rotateY,
        rotateZ: position.rotateZ,
        opacity: position.opacity,
      }}
      transition={{
        duration: 1.2,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <div className="gallery-card-image">
        <img
          src={project.image}
          alt={project.title}
          onError={(event) => {
            event.currentTarget.style.display = "none";
          }}
        />

        <div className="project-placeholder">
          <span>{project.number}</span>
          <strong>{project.title}</strong>
          <small>{project.category}</small>
        </div>

        <div className="gallery-card-overlay">
          EXPLORE PROJECT ↗
        </div>
      </div>

      <div className="gallery-card-caption">
        <span>{project.number} / 04</span>
        <strong>{project.title}</strong>
      </div>
    </motion.button>
  );
}

export default function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [portraitError, setPortraitError] = useState(false);
  const [screenWidth, setScreenWidth] = useState(
    typeof window !== "undefined" ? window.innerWidth : 1200
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((current) => (current + 1) % projects.length);
    }, 2800);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const resize = () => setScreenWidth(window.innerWidth);
    window.addEventListener("resize", resize);

    return () => window.removeEventListener("resize", resize);
  }, []);

  const isMobile = screenWidth <= 650;

  const slots = isMobile
    ? [
        { className: "near-left", x: -145, scale: 0.58, rotateY: 15, rotateZ: -5, opacity: 1 },
        { className: "near-right", x: 145, scale: 0.58, rotateY: -15, rotateZ: 5, opacity: 1 },
        { className: "far-left", x: -255, scale: 0.42, rotateY: 22, rotateZ: -8, opacity: 0.3 },
        { className: "far-right", x: 255, scale: 0.42, rotateY: -22, rotateZ: 8, opacity: 0.3 },
      ]
    : [
        { className: "near-left", x: -300, scale: 0.78, rotateY: 18, rotateZ: -8, opacity: 1 },
        { className: "near-right", x: 300, scale: 0.78, rotateY: -18, rotateZ: 8, opacity: 1 },
        { className: "far-left", x: -490, scale: 0.57, rotateY: 25, rotateZ: -12, opacity: 0.5 },
        { className: "far-right", x: 490, scale: 0.57, rotateY: -25, rotateZ: 12, opacity: 0.5 },
      ];

  const orderedProjects = projects.map(
    (_, index) => projects[(index + activeIndex) % projects.length]
  );

  const selectProject = (project) => {
    const index = projects.findIndex((item) => item.id === project.id);
    setActiveIndex(index);
  };

  return (
    <>
      <style>{`
        .ajai-gallery {
          position: relative;
          width: 100%;
          min-height: 0;
          overflow: hidden;
          isolation: isolate;
          color: #17372d;
          background:
            radial-gradient(ellipse at 50% 42%, #ffffff 0%, #ffffff 48%, #f3faf6 100%);
          font-family: Inter, Arial, sans-serif;
        }

        .ajai-gallery * {
          box-sizing: border-box;
        }

        /* EMERALD GLASS 3D ENVIRONMENT */

        .geometry-scene {
          position: absolute;
          inset: 0;
          z-index: 0;
          overflow: hidden;
          pointer-events: none;
          perspective: 1100px;
        }

        .geometry-light {
          position: absolute;
          width: 720px;
          height: 720px;
          top: 2%;
          left: 50%;
          transform: translateX(-50%);
          border-radius: 50%;
          background: radial-gradient(
            circle,
            rgba(16,185,129,.13),
            rgba(56,189,248,.055) 42%,
            rgba(245,185,66,.035) 60%,
            transparent 72%
          );
          filter: blur(38px);
          animation: light-breathe 8s ease-in-out infinite alternate;
        }

        @keyframes light-breathe {
          from { opacity: .65; scale: .94; }
          to { opacity: 1; scale: 1.08; }
        }

        /* GLASS CUBES */

        .geo-cube {
          position: absolute;
          width: 85px;
          height: 85px;
          border: 1px solid rgba(16,185,129,.3);
          border-radius: 16px;
          background: linear-gradient(
            135deg,
            rgba(255,255,255,.94),
            rgba(16,185,129,.13),
            rgba(255,255,255,.55)
          );
          box-shadow:
            inset 5px 5px 18px rgba(255,255,255,.95),
            inset -5px -5px 18px rgba(16,185,129,.12),
            12px 22px 40px rgba(16,120,85,.12);
          backdrop-filter: blur(10px);
          transform-style: preserve-3d;
          animation: cube-float 10s ease-in-out infinite;
        }

        .geo-cube::before {
          content: "";
          position: absolute;
          inset: 0;
          border-radius: inherit;
          background: linear-gradient(
            135deg,
            transparent 35%,
            rgba(56,189,248,.22),
            transparent 80%
          );
        }

        .cube-one {
          top: 24%;
          left: 8%;
          transform: rotate(25deg) rotateX(25deg);
        }

        .cube-two {
          top: 53%;
          right: 9%;
          width: 65px;
          height: 65px;
          border-color: rgba(245,185,66,.4);
          background: linear-gradient(
            135deg,
            rgba(255,255,255,.95),
            rgba(245,185,66,.18),
            rgba(16,185,129,.12)
          );
          animation-delay: -3s;
          animation-duration: 12s;
        }

        .cube-three {
          top: 16%;
          right: 25%;
          width: 42px;
          height: 42px;
          border-color: rgba(56,189,248,.4);
          animation-delay: -5s;
        }

        /* GLASS SPHERES */

        .geo-sphere {
          position: absolute;
          width: 105px;
          height: 105px;
          border-radius: 50%;
          background:
            radial-gradient(
              circle at 27% 20%,
              rgba(255,255,255,1),
              rgba(255,255,255,.85) 10%,
              transparent 36%
            ),
            radial-gradient(
              circle at 70% 75%,
              rgba(16,185,129,.42),
              rgba(56,189,248,.18) 48%,
              rgba(255,255,255,.7) 78%
            );
          border: 1px solid rgba(16,185,129,.25);
          box-shadow:
            inset -10px -12px 22px rgba(16,185,129,.18),
            inset 7px 7px 18px rgba(255,255,255,.95),
            15px 25px 50px rgba(16,120,85,.15),
            0 0 25px rgba(16,185,129,.12);
          animation: sphere-float 9s ease-in-out infinite;
        }

        .sphere-one {
          top: 40%;
          left: 16%;
          width: 90px;
          height: 90px;
        }

        .sphere-two {
          top: 25%;
          right: 14%;
          width: 125px;
          height: 125px;
          background:
            radial-gradient(circle at 25% 20%,
              white,
              rgba(255,255,255,.7) 15%,
              transparent 40%),
            radial-gradient(circle at 70% 75%,
              rgba(16,185,129,.5),
              rgba(56,189,248,.2) 50%,
              rgba(255,255,255,.65));
          animation-delay: -4s;
        }

        .sphere-three {
          top: 72%;
          right: 27%;
          width: 48px;
          height: 48px;
          border-color: rgba(245,185,66,.4);
          background:
            radial-gradient(circle at 30% 25%,
              white,
              transparent 40%),
            radial-gradient(circle at 70% 75%,
              rgba(245,185,66,.38),
              rgba(16,185,129,.25));
          animation-delay: -2s;
        }

        /* FLOATING CRYSTALS */

        .geo-crystal {
          position: absolute;
          width: 70px;
          height: 100px;
          background: linear-gradient(
            145deg,
            rgba(255,255,255,.9),
            rgba(16,185,129,.28),
            rgba(56,189,248,.25)
          );
          clip-path: polygon(50% 0, 100% 38%, 75% 100%, 25% 100%, 0 38%);
          filter: drop-shadow(8px 15px 12px rgba(16,120,85,.16));
          animation: crystal-float 8s ease-in-out infinite;
        }

        .crystal-one {
          top: 58%;
          left: 7%;
          transform: rotate(25deg);
        }

        .crystal-two {
          top: 18%;
          left: 34%;
          width: 40px;
          height: 65px;
          background: linear-gradient(
            145deg,
            rgba(255,255,255,.95),
            rgba(56,189,248,.32),
            rgba(16,185,129,.24)
          );
          animation-delay: -4s;
        }

        /* FLOATING GLASS RINGS */

        .geo-ring {
          position: absolute;
          width: 240px;
          height: 100px;
          border: 2px solid rgba(16,185,129,.19);
          border-radius: 50%;
          transform: rotate(-25deg);
          box-shadow:
            0 0 25px rgba(16,185,129,.09),
            inset 0 0 15px rgba(56,189,248,.05);
          animation: ring-float 12s ease-in-out infinite;
        }

        .ring-one {
          top: 70%;
          left: 37%;
        }

        .ring-two {
          top: 33%;
          right: -80px;
          width: 300px;
          height: 120px;
          border-color: rgba(56,189,248,.22);
          transform: rotate(35deg);
          animation-delay: -5s;
        }

        @keyframes cube-float {
          0%, 100% {
            translate: 0 0;
            rotate: 0deg;
          }
          50% {
            translate: 12px -22px;
            rotate: 12deg;
          }
        }

        @keyframes sphere-float {
          0%, 100% { translate: 0 0; }
          50% { translate: -14px -24px; }
        }

        @keyframes crystal-float {
          0%, 100% {
            translate: 0 0;
            rotate: 0deg;
          }
          50% {
            translate: 10px -20px;
            rotate: 12deg;
          }
        }

        @keyframes ring-float {
          0%, 100% { translate: 0 0; }
          50% { translate: -10px -15px; }
        }

        /* HEADER */

        .gallery-header {
          position: relative;
          z-index: 60;
          width: 90%;
          max-width: 1280px;
          height: 90px;
          margin: auto;
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: 1px solid #e3eee8;
        }

        .gallery-brand {
          font-size: 23px;
          font-weight: 850;
          letter-spacing: -1px;
          color: #17372d;
        }

        .gallery-brand span {
          color: #10B981;
        }

        .gallery-header-label {
          color: #71877d;
          font-size: 10px;
          letter-spacing: 3px;
        }

        /* INTRO */

        .gallery-intro {
          position: relative;
          z-index: 10;
          text-align: center;
          padding-top: 38px;
        }

        .gallery-eyebrow {
          color: #059669;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 4px;
          margin-bottom: 12px;
        }

        .gallery-heading {
          margin: 0;
          font-size: clamp(36px, 5vw, 62px);
          font-weight: 800;
          line-height: 1.05;
          letter-spacing: -3px;
          color: #17372d;
        }

        .gallery-heading span {
          background: linear-gradient(
            100deg,
            #059669,
            #10B981,
            #38BDF8,
            #F5B942
          );
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          font-family: Georgia, serif;
          font-style: italic;
          font-weight: 400;
        }

        .gallery-description {
          margin-top: 13px;
          font-size: 12px;
          color: #72847b;
        }

        /* PROJECT GALLERY */

        .gallery-stage {
          position: relative;
          z-index: 5;
          width: 100%;
          max-width: 1450px;
          height: 490px;
          margin: 5px auto 0;
          perspective: 1400px;
          transform-style: preserve-3d;
        }

        .gallery-card {
          position: absolute;
          left: 50%;
          top: 50%;
          width: 230px;
          height: 310px;
          margin-left: -115px;
          padding: 0;
          overflow: hidden;
          border: 1px solid rgba(200,226,213,.9);
          border-radius: 15px;
          background: white;
          box-shadow:
            0 22px 55px rgba(16,90,60,.13),
            0 4px 12px rgba(16,90,60,.06);
          cursor: pointer;
          transform-style: preserve-3d;
          text-align: left;
        }

        .gallery-card-image {
          position: relative;
          width: 100%;
          height: 265px;
          overflow: hidden;
          background: #e5f5ed;
        }

        .gallery-card-image img {
          position: absolute;
          z-index: 2;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .project-placeholder {
          position: absolute;
          inset: 0;
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          padding: 22px;
          background: linear-gradient(
            145deg,
            #e0f8ec,
            #b9ead2,
            #d9f1fb
          );
          color: #17372d;
        }

        .project-placeholder span {
          margin-bottom: auto;
          font-size: 12px;
          letter-spacing: 2px;
        }

        .project-placeholder strong {
          font-size: 25px;
        }

        .project-placeholder small {
          margin-top: 10px;
          font-size: 9px;
          letter-spacing: 2px;
        }

        .gallery-card-overlay {
          position: absolute;
          inset: 0;
          z-index: 4;
          display: flex;
          align-items: flex-end;
          padding: 18px;
          color: white;
          font-size: 9px;
          letter-spacing: 2px;
          background: linear-gradient(
            transparent 55%,
            rgba(5,60,40,.75)
          );
          opacity: 0;
          transition: opacity .3s;
        }

        .gallery-card:hover .gallery-card-overlay {
          opacity: 1;
        }

        .gallery-card-caption {
          height: 45px;
          padding: 0 12px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          background: #ffffff;
          color: #17372d;
        }

        .gallery-card-caption span {
          color: #8ba397;
          font-size: 9px;
        }

        .gallery-card-caption strong {
          font-size: 11px;
        }

        /* CENTRAL PORTRAIT */

        .gallery-person {
          position: absolute;
          left: 50%;
          top: 50%;
          width: 700px;
          height: 505px;
          transform: translate(-50%, -50%);
          z-index: 50;
          display: flex;
          align-items: flex-end;
          justify-content: center;
          pointer-events: none;
          isolation: isolate;
        }

        .gallery-person-glow {
          position: absolute;
          left: 50%;
          bottom: 10px;
          width: 430px;
          height: 400px;
          border-radius: 50%;
          transform: translateX(-50%);
          background: radial-gradient(
            ellipse,
            rgba(16,185,129,.25) 0%,
            rgba(56,189,248,.15) 42%,
            rgba(245,185,66,.10) 62%,
            transparent 75%
          );
          filter: blur(45px);
          z-index: 0;
          animation: portrait-glow 5s ease-in-out infinite alternate;
        }

        @keyframes portrait-glow {
          from {
            opacity: .55;
            scale: .92;
          }
          to {
            opacity: 1;
            scale: 1.08;
          }
        }

        .gallery-person img {
          position: relative;
          z-index: 2;
          display: block;
          width: auto;
          height: 100%;
          max-width: 100%;
          object-fit: contain;
          object-position: center bottom;
          filter:
            drop-shadow(0 0 12px rgba(16,185,129,.24))
            drop-shadow(0 0 22px rgba(56,189,248,.13))
            drop-shadow(0 15px 22px rgba(20,60,40,.18));
        }

        .portrait-message {
          position: absolute;
          z-index: 53;
          left: 50%;
          top: 50%;
          transform: translate(-50%, -50%);
          width: 260px;
          text-align: center;
          color: #477d65;
          font-size: 12px;
        }

        /* CONTROLS */

        .gallery-controls {
          position: relative;
          z-index: 60;
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 22px;
          margin-top: -4px;
        }

        .gallery-arrow {
          width: 38px;
          height: 38px;
          border: 1px solid #d7e9de;
          border-radius: 50%;
          background: rgba(255,255,255,.92);
          color: #059669;
          font-size: 18px;
          cursor: pointer;
          transition: .3s;
          box-shadow: 0 5px 15px rgba(16,90,60,.07);
        }

        .gallery-arrow:hover {
          background: #10B981;
          border-color: #10B981;
          color: white;
          transform: scale(1.08);
        }

        .gallery-indicators {
          display: flex;
          gap: 8px;
        }

        .gallery-dot {
          width: 7px;
          height: 7px;
          padding: 0;
          border: 0;
          border-radius: 20px;
          background: #cbded3;
          cursor: pointer;
          transition: .3s;
        }

        .gallery-dot.active {
          width: 27px;
          background: linear-gradient(
            90deg,
            #059669,
            #10B981,
            #38BDF8
          );
        }

        /* FOOTER */

        .gallery-bottom {
          position: relative;
          z-index: 60;
          width: 90%;
          max-width: 1280px;
          margin: 16px auto 0;
          padding: 12px 0 8px;
          display: flex;
          justify-content: space-between;
          border-top: 1px solid #e3eee8;
          color: #82978c;
          font-size: 9px;
          letter-spacing: 2px;
        }

        /* TABLET */

        @media (max-width: 900px) {
          .gallery-stage {
            transform: scale(.82);
            transform-origin: top center;
            margin-bottom: -85px;
          }

          .gallery-person {
            width: 430px;
            height: 430px;
          }

          .gallery-person-glow {
            width: 300px;
            height: 300px;
          }
        }

        /* MOBILE */

        @media (max-width: 650px) {
          .gallery-header {
            height: 70px;
          }

          .gallery-header-label {
            font-size: 8px;
            letter-spacing: 1px;
          }

          .gallery-heading {
            font-size: 38px;
          }

          .gallery-description {
            font-size: 10px;
          }

          .gallery-stage {
            height: 430px;
            margin-top: 5px;
            margin-bottom: 0;
            transform: none;
          }

          .gallery-card {
            width: 175px;
            height: 245px;
            margin-left: -87px;
          }

          .gallery-card-image {
            height: 205px;
          }

          .gallery-card-caption {
            height: 40px;
            padding: 0 8px;
          }

          .gallery-card-caption strong {
            font-size: 9px;
          }

          .gallery-person {
            width: 100%;
            max-width: 340px;
            height: 370px;
          }

          .gallery-person-glow {
            width: 260px;
            height: 260px;
          }

          .geo-cube {
            width: 48px;
            height: 48px;
          }

          .geo-sphere {
            width: 55px;
            height: 55px;
          }

          .geo-ring {
            width: 130px;
            height: 60px;
          }

          .geo-crystal {
            width: 38px;
            height: 58px;
          }

          .gallery-bottom {
            margin-top: 28px;
            font-size: 8px;
            letter-spacing: 1px;
          }

          .sphere-two {
            width: 65px;
            height: 65px;
          }

          .ring-two {
            right: -95px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .geo-cube,
          .geo-sphere,
          .geo-crystal,
          .geo-ring,
          .gallery-person-glow,
          .geometry-light {
            animation: none !important;
          }
        }
      `}</style>

      <section className="ajai-gallery" id="home">
        <div className="geometry-scene" aria-hidden="true">
          <div className="geometry-light" />

          <div className="geo-cube cube-one" />
          <div className="geo-cube cube-two" />
          <div className="geo-cube cube-three" />

          <div className="geo-sphere sphere-one" />
          <div className="geo-sphere sphere-two" />
          <div className="geo-sphere sphere-three" />

          <div className="geo-crystal crystal-one" />
          <div className="geo-crystal crystal-two" />

          <div className="geo-ring ring-one" />
          <div className="geo-ring ring-two" />
        </div>

        <header className="gallery-header">
          <div className="gallery-brand">
            AJAI<span>.</span>
          </div>

          <div className="gallery-header-label">
            PORTFOLIO / 2026
          </div>
        </header>

        <div className="gallery-intro">
          <div className="gallery-eyebrow">
            DEVELOPER · CREATOR · INNOVATOR
          </div>

          <h1 className="gallery-heading">
            Building <span>Ideas</span>
            <br />
            Into Reality.
          </h1>

          <p className="gallery-description">
            Explore my work, projects and creative journey.
          </p>
        </div>

        <div className="gallery-stage">
          {orderedProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              position={slots[index]}
              onClick={() => selectProject(project)}
            />
          ))}

          <div className="gallery-person">
            <div className="gallery-person-glow" />

            {!portraitError && (
              <img
                src="/ajai-profile.png"
                alt="Ajai"
                onError={() => setPortraitError(true)}
              />
            )}

            {portraitError && (
              <div className="portrait-message">
                Portrait not found.
                <br />
                Check public/ajai-profile.png
              </div>
            )}
          </div>
        </div>

        <div className="gallery-controls">
          <button
            className="gallery-arrow"
            onClick={() =>
              setActiveIndex((current) =>
                (current - 1 + projects.length) % projects.length
              )
            }
            aria-label="Previous project"
          >
            ←
          </button>

          <div className="gallery-indicators">
            {projects.map((project, index) => (
              <button
                key={project.id}
                className={`gallery-dot ${
                  index === activeIndex ? "active" : ""
                }`}
                onClick={() => setActiveIndex(index)}
                aria-label={`Show ${project.title}`}
              />
            ))}
          </div>

          <button
            className="gallery-arrow"
            onClick={() =>
              setActiveIndex((current) => (current + 1) % projects.length)
            }
            aria-label="Next project"
          >
            →
          </button>
        </div>

        <footer className="gallery-bottom">
          <span>DESIGNED & DEVELOPED BY AJAI S</span>
          <span>SCROLL TO EXPLORE ↓</span>
        </footer>
      </section>
    </>
  );
}
