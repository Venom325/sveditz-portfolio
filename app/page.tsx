import TestimonialsSection from "./components/TestimonialsSection";
import AboutSection from "./components/AboutSection";
import ProjectCard from "./components/ProjectCard";
import CraftSection from "./components/CraftSection";
import ResultsSection from "./components/ResultsSection";
import Reveal from "./components/Reveal";

const projects = [
  {
    number: "01",
    title: "Kinetic Typography",
    category: "TYPOGRAPHY",
    description: "Typography that moves with the story.",
    video: "/videos/typography.mp4",
  },
  {
    number: "02",
    title: "Motion Graphics",
    category: "MOTION DESIGN",
    description:
      "Dynamic graphics built around rhythm and movement.",
    video: "/videos/motion-graphics.mp4",
  },
  {
    number: "03",
    title: "Speed Ramping & Audio Sync",
    category: "EDITING",
    description:
      "Rhythmic editing built around speed, timing and sound.",
    video: "/videos/speed-ramp.mp4",
  },
  {
    number: "04",
    title: "Talking Head",
    category: "TALKING HEAD",
    description:
      "Dynamic talking-head editing with stylized captions and visual emphasis.",
    video: "/videos/stylized-captions.mp4",
  },
  {
    number: "05",
    title: "Masking & Rotoscoping",
    category: "MASKING",
    description:
      "Precise subject isolation and compositing.",
    video: "/videos/masking.mp4",
  },
  {
    number: "06",
    title: "Faceless Content",
    category: "SHORT FORM",
    description:
      "Retention-focused editing without on-camera talent.",
    video: "/videos/faceless.mp4",
  },
  {
    number: "07",
    title: "AI Cartoon Illustrator",
    category: "AI / ILLUSTRATION",
    description:
      "Illustrated characters brought to life through editing.",
    video: "/videos/illustrator.mp4",
  },
  {
    number: "08",
    title: "Performance Ad",
    category: "ADVERTISING",
    description:
      "Fast-paced visual storytelling designed for social.",
    video: "/videos/ad.mp4",
  },
];

export default function Home() {
  return (
    <main className="portfolio">

      {/* =====================================================
          NAVIGATION
      ===================================================== */}

      <nav className="nav">

        <div className="logo">
          SVEDITZ.
        </div>

        <div className="nav-links">

          <a href="#work">
            Work
          </a>

          <a href="#about">
            About
          </a>

          <a href="#contact">
            Contact
          </a>

        </div>

        <a
          href="https://wa.me/916235317647"
          target="_blank"
          rel="noopener noreferrer"
          className="nav-button"
        >
          Let&apos;s talk <span>↗</span>
        </a>

      </nav>


      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="hero">

        <div className="hero-glow glow-one" />
        <div className="hero-glow glow-two" />

        <div className="hero-content">

          <Reveal>
            <p className="eyebrow">
              VIDEO EDITOR <span>•</span> MOTION DESIGNER
            </p>
          </Reveal>

          <Reveal delay={100}>
            <h1>
              I turn raw footage
              <br />
              into <span>attention.</span>
            </h1>
          </Reveal>

          <Reveal delay={180}>
            <p className="hero-description">
              Short-form edits, motion graphics and visual
              storytelling built to make people stop scrolling.
            </p>
          </Reveal>

          <Reveal delay={260}>
            <div className="hero-actions">

              <a
                href="#work"
                className="primary-button"
              >
                View my work <span>↓</span>
              </a>

              <a
                href="https://wa.me/916235317647"
                target="_blank"
                rel="noopener noreferrer"
                className="secondary-button"
              >
                Get in touch <span>↗</span>
              </a>

            </div>
          </Reveal>

        </div>

        <Reveal delay={350}>
          <div className="hero-bottom">
            <span>
              AVAILABLE WORLDWIDE
            </span>
          </div>
        </Reveal>

      </section>


      {/* =====================================================
          SHOWREEL
      ===================================================== */}

      <section className="showreel-section" id="showreel">
        <div className="showreel-heading">
          <Reveal>
            <p className="section-label">THE SHOWREEL</p>
            <h2>
              A glimpse of <span>what I create.</span>
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <p className="showreel-description">
              A selection of edits, motion design and visual stories.
            </p>
          </Reveal>
        </div>

        <Reveal delay={150}>
          <div className="showreel-video-frame">
            <video
              className="showreel-video"
              src="/videos/showreel.mp4"
              autoPlay
              muted
              loop
              playsInline
              controls
              preload="metadata"
              aria-label="SVEDITZ video editing showreel"
            />
          </div>
        </Reveal>
      </section>

      {/* =====================================================
          SELECTED WORK
      ===================================================== */}

      <section
        id="work"
        className="work-section"
      >

        <div className="section-heading">

          <div>

            <Reveal>
              <p className="section-label">
                SELECTED WORK
              </p>
            </Reveal>

            <Reveal delay={100}>
              <h2>
                Edits made to
                <br />
                <span>stop the scroll.</span>
              </h2>
            </Reveal>

          </div>

          <Reveal delay={180}>
            <p className="section-description">
              A selection of short-form editing, motion design,
              advertising and AI-driven visual work.
            </p>
          </Reveal>

        </div>


        {/* PROJECT GRID — NO GLOBAL REVEAL WRAPPER */}

        <div className="work-grid">

          {projects.map((project) => (

            <ProjectCard
              key={project.number}
              project={project}
            />

          ))}

        </div>

      </section>


      {/* =====================================================
          THE CRAFT + TOOLS
      ===================================================== */}

      <CraftSection />


      {/* =====================================================
          RESULTS / PROOF
      ===================================================== */}

      <ResultsSection />


      {/* =====================================================
          CLIENT FEEDBACK
      ===================================================== */}

      <TestimonialsSection />


      {/* =====================================================
          ABOUT ME
      ===================================================== */}

      <AboutSection />


      {/* =====================================================
          FINAL CTA
      ===================================================== */}

      <section
        id="contact"
        className="final-cta"
      >

        <div className="final-cta-grid" />

        <div className="final-cta-glow" />

        <div className="final-cta-inner">


          {/* TOP */}

          <Reveal>
            <div className="final-cta-top">

              <div className="final-cta-label">

                <p className="section-label">
                  LET&apos;S WORK TOGETHER
                </p>

              </div>

              <span className="final-cta-available">

                <i />

                AVAILABLE FOR PROJECTS

              </span>

            </div>
          </Reveal>


          {/* MAIN */}

          <div className="final-cta-main">

            <Reveal delay={100}>
              <p className="final-cta-kicker">
                HAVE A PROJECT IN MIND?
              </p>
            </Reveal>


            <Reveal delay={180}>
              <h2>
                Let&apos;s make
                <br />
                <span>
                  something worth watching.
                </span>
              </h2>
            </Reveal>


            <Reveal delay={260}>
              <p className="final-cta-description">
                Have footage, an idea, or a story that needs
                the right edit? Let&apos;s turn it into something
                people actually want to watch.
              </p>
            </Reveal>


            {/* CONTACT BUTTONS */}

            <Reveal delay={340}>
              <div className="final-cta-buttons">

                {/* BOOK A DISCOVERY CALL */}

                <a
                  href="/book"
                  className="final-cta-button"
                >
                  <span className="final-cta-button-text">BOOK A FREE 15-MINUTE CALL</span>
                  <span className="final-cta-button-arrow">↗</span>
                </a>

                {/* WHATSAPP */}

                <a
                  href="https://wa.me/916235317647"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="final-cta-button"
                >

                  <span className="final-cta-button-text">
                    MESSAGE SV EDITZ ON WHATSAPP
                  </span>

                  <span className="final-cta-button-arrow">
                    ↗
                  </span>

                </a>


                {/* EMAIL */}

                <a
                  href="mailto:editstudiowork@gmail.com"
                  className="final-cta-button final-cta-email"
                >

                  <span className="final-cta-button-text">
                    EMAIL EDITSTUDIOWORK@GMAIL.COM
                  </span>

                  <span className="final-cta-button-arrow">
                    ↗
                  </span>

                </a>

              </div>
            </Reveal>

          </div>


          {/* BOTTOM */}

          <Reveal delay={420}>
            <div className="final-cta-bottom">

              <div className="final-brand">

                <span>
                  SVEDITZ.
                </span>

                <small>
                  VIDEO EDITOR / MOTION DESIGNER
                </small>

              </div>


              <div className="final-links">

                <a href="mailto:editstudiowork@gmail.com">
                  EMAIL
                  <span>↗</span>
                </a>

                <a href="#work">
                  WORK
                  <span>↗</span>
                </a>

                <span className="final-copy">
                  © 2026 SVEDITZ
                </span>

              </div>

            </div>
          </Reveal>

        </div>

      </section>

    </main>
  );
}