"use client";

import { useEffect, useRef, useState } from "react";

const craftItems = [
  {
    number: "01",
    title: "EDITING",
    skills: [
      "PACING",
      "AUDIO SYNC",
      "SPEED RAMPING",
      "SOUND DESIGN",
    ],
  },
  {
    number: "02",
    title: "MOTION",
    skills: [
      "KINETIC TYPOGRAPHY",
      "MOTION GRAPHICS",
      "TRANSITIONS",
      "MICRO INTERACTIONS",
    ],
  },
  {
    number: "03",
    title: "VISUALS",
    skills: [
      "MASKING",
      "ROTOSCOPING",
      "COMPOSITING",
      "VISUAL EFFECTS",
    ],
  },
  {
    number: "04",
    title: "AI",
    skills: [
      "AI ILLUSTRATION",
      "AI VISUALS",
      "GENERATIVE CONTENT",
    ],
  },
];

const tools = [
  "PREMIERE PRO",
  "AFTER EFFECTS",
  "DAVINCI RESOLVE",
  "PHOTOSHOP",
  "ILLUSTRATOR",
];

export default function CraftSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting);
      },
      {
        threshold: 0.2,
      }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`craft-section ${
        visible ? "craft-visible" : ""
      }`}
    >
      {/* HEADER */}

      <div className="craft-header">
        <div className="craft-heading-reveal">
          <p className="section-label">
            THE CRAFT
          </p>

          <h2>
            Every frame
            <br />
            <span>has a purpose.</span>
          </h2>
        </div>

        <p className="craft-intro">
          Editing isn&apos;t just about cutting clips.
          It&apos;s about rhythm, movement, timing and
          knowing exactly where to make someone look.
        </p>
      </div>

      {/* CRAFT SKILLS */}

      <div className="craft-list">
        {craftItems.map((item, index) => (
          <div
            className="craft-row"
            key={item.number}

          >
            <div className="craft-number">
              {item.number}
            </div>

            <div className="craft-title">
              {item.title}
            </div>

            <div className="craft-skills">
              {item.skills.map((skill, skillIndex) => (
                <span
                  key={skill}
      
                >
                  {skill}
                </span>
              ))}
            </div>

            <div className="craft-arrow">
              ↗
            </div>
          </div>
        ))}
      </div>

      {/* TOOLS */}

      <div className="tools-section">

        <div className="tools-heading">
          <div>
            <span className="tools-eyebrow">
              SOFTWARE / 05
            </span>

            <h3>
              Tools I use
              <br />
              <span>to build the frame.</span>
            </h3>
          </div>

          <span className="tools-description">
            MY CREATIVE STACK
          </span>
        </div>

        <div className="tools-grid">
          {tools.map((tool, index) => (
            <div
              className="tool-card"
              key={tool}
  
            >
              <div className="tool-card-top">
                <span className="tool-number">
                  0{index + 1}
                </span>

                <span className="tool-status">
                  <i />
                  USED
                </span>
              </div>

              <div className="tool-name">
                {tool}
              </div>

              <div className="tool-bottom">
                <span>
                  CREATIVE TOOL
                </span>

                <span className="tool-arrow">
                  ↗
                </span>
              </div>

              <div className="tool-line" />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}