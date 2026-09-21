"use client";

import { useEffect, useRef, useState } from "react";

type Project = {
  number: string;
  title: string;
  category: string;
  description: string;
  video?: string;
  poster?: string;
};

export default function ProjectCard({
  project,
}: {
  project: Project;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);

  const [isOpen, setIsOpen] = useState(false);

  const handleMouseEnter = () => {
    if (videoRef.current && project.video) {
      videoRef.current.currentTime = 0;

      videoRef.current
        .play()
        .catch(() => {});
    }
  };

  const handleMouseLeave = () => {
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  };

  const openViewer = () => {
    if (!project.video) return;

    setIsOpen(true);
  };

  const closeViewer = () => {
    setIsOpen(false);
  };

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeViewer();
      }
    };

    document.addEventListener(
      "keydown",
      handleKeyDown
    );

    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener(
        "keydown",
        handleKeyDown
      );

      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <>
      {/* =========================
          PROJECT CARD
      ========================= */}

      <article
        className="project-card"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onClick={openViewer}
      >

        <div className="project-visual">

          {/* VIDEO PREVIEW */}

          {project.video && (
            <video
              ref={videoRef}
              src={project.video}
              poster={project.poster}
              muted
              loop
              playsInline
              preload="metadata"
              className="project-video"
            />
          )}

          {/* OVERLAY */}

          <div className="visual-overlay" />


          {/* NUMBER */}

          <div className="visual-number">
            {project.number}
          </div>


          {/* CENTER */}

          <div className="visual-center">

            {project.video ? (
              <div className="play-button">
                <span>▶</span>
              </div>
            ) : (
              <>
                <div className="play-button coming-soon-button">
                  <span>—</span>
                </div>

                <span>
                  COMING SOON
                </span>
              </>
            )}

          </div>


          {/* CATEGORY */}

          <div className="project-index">
            {project.category}
          </div>

        </div>


        {/* INFO */}

        <div className="project-info">

          <div>

            <p className="project-category">
              {project.category}
            </p>

            <h3>
              {project.title}
            </h3>

          </div>

          <p className="project-description">
            {project.description}
          </p>

        </div>

      </article>


      {/* =========================
          VIDEO VIEWER
      ========================= */}

      {isOpen && project.video && (

        <div
          className="video-viewer"
          onClick={(event) => {

            if (
              event.target === event.currentTarget
            ) {
              closeViewer();
            }

          }}
        >

          <div className="viewer-top">

            <div className="viewer-project">

              <span>
                {project.number}
              </span>

              <div>

                <strong>
                  {project.title}
                </strong>

                <small>
                  {project.category}
                </small>

              </div>

            </div>


            <button
              className="viewer-close"
              onClick={closeViewer}
              aria-label="Close video"
            >
              <span />
              <span />
            </button>

          </div>


          <div className="viewer-video-wrap">

            <video
              src={project.video}
              controls
              autoPlay
              playsInline
              className="viewer-video"
            />

          </div>


          <div className="viewer-bottom">

            <span>
              {project.description}
            </span>

            <span>
              ESC TO CLOSE
            </span>

          </div>

        </div>

      )}

    </>
  );
}