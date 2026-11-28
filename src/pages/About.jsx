import Seo from "../components/Seo.jsx";
import CTA from "../components/CTA.jsx";
import Reveal from "../components/Reveal.jsx";
import { BUSINESS } from "../config.js";

export default function About() {
  return (
    <>
      <Seo
        path="/about"
        title="About Achyut Media | Video Production Studio in Manawar"
        description="Learn about Achyut Media, a creative video production, editing and training studio in Manawar, Madhya Pradesh, led by founder Hrishabh Solanki."
      />
      <header className="page-hero">
        <div className="container">
          <p className="eyebrow light">About us</p>
          <h1>Your Imagination, Our Creation.</h1>
          <p>
            ACHYUT MEDIA is a creative studio in Manawar for video production,
            editing, social media content and practical training.
          </p>
        </div>
      </header>

      <section className="section">
        <div className="container about-grid">
          <Reveal>
            <h2>About ACHYUT MEDIA</h2>
            <p>
              We make cinematic videos, ad films, promotional content and
              Instagram Reels for businesses and creators. Our work covers
              shooting, editing and post production, from the first idea to the
              final cut.
            </p>
            <p>
              The studio also runs practical video editing training, so people
              who want to become editors and creators can learn on real
              equipment in a working studio.
            </p>
            <h3 className="mt-4">Creative vision and approach</h3>
            <p>
              Every project starts with the idea. We shape it into a clear
              visual story, with careful editing, colour and sound, so it fits
              the brand and the platform it is made for.
            </p>
          </Reveal>
          <figure className="studio-photo tall">
            <picture>
              <source srcSet="/images/reception.webp" type="image/webp" />
              <img
                src="/images/reception.jpg"
                alt="ACHYUT MEDIA reception area with illuminated logo"
                width="1600"
                height="1200"
                loading="lazy"
              />
            </picture>
            <figcaption>Reception Area</figcaption>
          </figure>
        </div>
      </section>

      <section className="section section-tint">
        <div className="container about-grid reverse">
          <figure className="studio-photo">
            <picture>
              <source srcSet="/images/classroom.webp" type="image/webp" />
              <img
                src="/images/classroom.jpg"
                alt="ACHYUT MEDIA training classroom with editing computers"
                width="1050"
                height="1400"
                loading="lazy"
              />
            </picture>
            <figcaption>Training Classroom</figcaption>
          </figure>
          <Reveal className="founder">
            <p className="eyebrow">Founder</p>
            <h2>{BUSINESS.founder}</h2>
            <p className="founder-role">{BUSINESS.founderTitle}</p>
            <p>
              {BUSINESS.founder} founded ACHYUT MEDIA and leads the
              studio&rsquo;s creative direction and training. To discuss a
              project or a course, reach out on WhatsApp or visit the studio in
              Manawar.
            </p>
            <div className="about-contact-numbers">
              <h3>Call Us</h3>

              <div className="contact-number-list">
                <a href="tel:+917000757951">+91 7000757951</a>

                <a href="tel:+919630619230">+91 9630619230</a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
      <CTA />
    </>
  );
}
