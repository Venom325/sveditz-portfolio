"use client";

import { useEffect, useRef, useState } from "react";

function useCountUp(
  target: number,
  duration: number,
  active: boolean
) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!active) return;

    let startTime: number | null = null;
    let animationFrame: number;

    const animate = (timestamp: number) => {
      if (startTime === null) {
        startTime = timestamp;
      }

      const elapsed = timestamp - startTime;

      const progress = Math.min(
        elapsed / duration,
        1
      );

      /*
        Smooth cinematic easing.

        Starts gently,
        accelerates,
        then slows naturally
        near the final number.
      */
      const easedProgress =
        1 - Math.pow(1 - progress, 4);

      const nextValue = Math.round(
        target * easedProgress
      );

      setValue(nextValue);

      if (progress < 1) {
        animationFrame =
          requestAnimationFrame(animate);
      } else {
        setValue(target);
      }
    };

    animationFrame =
      requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationFrame);
    };
  }, [target, duration, active]);

  return value;
}


export default function ResultsSection() {

  const sectionRef =
    useRef<HTMLElement>(null);

  const [started, setStarted] =
    useState(false);


  /* =====================================================
     START ONLY WHEN SECTION ENTERS VIEW
  ===================================================== */

  useEffect(() => {

    const section = sectionRef.current;

    if (!section) return;

    const observer =
      new IntersectionObserver(
        ([entry]) => {

          if (entry.isIntersecting) {

            setStarted(true);

            observer.disconnect();

          }

        },
        {
          threshold: 0.35,
        }
      );

    observer.observe(section);

    return () => observer.disconnect();

  }, []);


  /* =====================================================
     COUNTERS
  ===================================================== */

  const startingFollowers =
    useCountUp(
      700,
      1600,
      started
    );

  const resultFollowers =
    useCountUp(
      10000,
      2600,
      started
    );

  const resultDays =
    useCountUp(
      7,
      1200,
      started
    );


  /* =====================================================
     NUMBER FORMATTING
  ===================================================== */

  const formatNumber = (
    value: number
  ) => {

    return new Intl.NumberFormat(
      "en-US"
    ).format(value);

  };


  const formatResult = (
    value: number
  ) => {

    if (value === 10000) {
      return "10K";
    }

    return formatNumber(value);

  };


  return (

    <section
      ref={sectionRef}
      className="results-section"
    >

      {/* =================================================
          TOP
      ================================================= */}

      <div className="results-top">

        <div className="results-label">


          <p className="section-label">
            RESULTS
          </p>

        </div>


        <span className="results-side-label">
          PROOF OVER PROMISES
        </span>

      </div>


      {/* =================================================
          MAIN
      ================================================= */}

      <div className="results-main">


        {/* BIG NUMBERS */}

        <div className="results-heading">

          <p className="results-kicker">
            ONE WEEK. ONE BIG JUMP.
          </p>


          <h2>

            <span className="results-number">
              {formatNumber(
                startingFollowers
              )}
            </span>


            <span className="results-arrow">
              →
            </span>


            <strong>
              {formatResult(
                resultFollowers
              )}
            </strong>

          </h2>


          <p className="results-followers">
            FOLLOWERS IN 7 DAYS
          </p>

        </div>


        {/* STORY */}

        <div className="results-story">

          <span className="results-days">

            {resultDays
              .toString()
              .padStart(2, "0")}{" "}
            DAYS

          </span>


          <p>
            I helped grow an Instagram
            channel from 700 followers
            to 10K in just one week
            through short-form content
            and editing.
          </p>


          <div className="results-line" />


          <span className="results-tags">
            CONTENT&nbsp;&nbsp;•&nbsp;&nbsp;
            EDITING&nbsp;&nbsp;•&nbsp;&nbsp;
            RETENTION
          </span>

        </div>

      </div>


      {/* =================================================
          PROOF STRIP
      ================================================= */}

      <div className="results-proof">


        <div>

          <span>
            STARTING POINT
          </span>


          <strong>
            {formatNumber(
              startingFollowers
            )}
          </strong>

        </div>


        <div>

          <span>
            RESULT
          </span>


          <strong>
            {formatResult(
              resultFollowers
            )}
          </strong>

        </div>


        <div>

          <span>
            TIMEFRAME
          </span>


          <strong>
            {resultDays} DAYS
          </strong>

        </div>


      </div>

    </section>

  );
}