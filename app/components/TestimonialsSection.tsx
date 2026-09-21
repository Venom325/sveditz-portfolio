const testimonials = [
  {
    quote:
      "The editing completely elevated the product. The SaaS animations, UI movement and smooth transitions made the whole video feel much more polished and premium.",
    name: "Josh Algar",
    role: "SAAS",
  },
  {
    quote:
      "The editing made the information much easier to follow. The pacing, typography and visual elements keep the content engaging without taking away from the message.",
    name: "Rakesh Madhav",
    role: "FINFLUENCER",
  },
  {
    quote:
      "The edits gave the content a completely different energy. The cuts, sound design, motion and overall pacing made the videos feel sharper and more entertaining.",
    name: "Amir Strokes",
    role: "CONTENT CREATOR",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="testimonials-section">

      <div className="testimonials-heading">

        <p className="section-label">
          CLIENT FEEDBACK
        </p>

        <h2>
          Editing that makes
          <br />
          <span>the difference.</span>
        </h2>

      </div>


      <div className="testimonials-grid">

        {testimonials.map((testimonial, index) => (

          <article
            className="testimonial-card"
            key={index}
          >

            <div className="testimonial-stars">
              ★★★★★
            </div>

            <p className="testimonial-quote">
              “{testimonial.quote}”
            </p>

            <div className="testimonial-bottom">

              <div className="testimonial-avatar">
                {String(index + 1).padStart(2, "0")}
              </div>

              <div>
                <strong>
                  {testimonial.name}
                </strong>

                <span>
                  {testimonial.role}
                </span>
              </div>

            </div>

          </article>

        ))}

      </div>

    </section>
  );
}