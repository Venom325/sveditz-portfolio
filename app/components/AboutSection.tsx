"use client";

import { useEffect, useRef, useState } from "react";

export default function AboutSection() {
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
        threshold: 0.15,
      }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`about-section ${
        visible ? "about-visible" : ""
      }`}
    >

      <div className="about-top">

        <div className="about-label">
          <p className="section-label">
            ABOUT ME
          </p>
        </div>

        <span className="about-side-label">
          THE PERSON BEHIND THE EDIT
        </span>

      </div>


      <div className="about-content">

        <div className="about-heading">

          <h2>
            I don&apos;t just
            <br />
            <span>edit videos.</span>
          </h2>

        </div>


        <div className="about-story">

          <p className="about-lead">
            I&apos;m a video editor and motion designer,
            as well as a BBA graduate, focused on creating
            engaging short-form content, motion graphics
            and visual storytelling.
          </p>

          <p>
            I work across short-form editing, motion graphics,
  visual effects and AI-driven visuals — combining
  technical precision with a strong sense of pacing,
  rhythm and storytelling.
          </p>

        </div>

      </div>


      <div className="about-details">

        <div className="about-detail">

          <span>01</span>

          <strong>
            VIDEO EDITOR
          </strong>

          <p>
            Editing built around pacing,
            retention and storytelling.
          </p>

        </div>


        <div className="about-detail">

          <span>02</span>

          <strong>
            MOTION DESIGNER
          </strong>

          <p>
            Movement, typography and
            visuals that bring ideas to life.
          </p>

        </div>


        <div className="about-detail">

          <span>03</span>

          <strong>
            BUSINESS GRADUATE
          </strong>

          <p>
            A business perspective behind
            the creative work.
          </p>

        </div>

      </div>

    </section>
  );
}