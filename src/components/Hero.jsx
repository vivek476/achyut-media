import { Link } from "react-router-dom";
import {
  Play,
  Clapperboard,
  Video,
  GraduationCap,
  Megaphone,
} from "lucide-react";

const chips = [
  [Clapperboard, "Video Editing Training"],
  [Megaphone, "Social Media Management"],
  [Video, "Video Production"],
  [GraduationCap, "Content Creation"],
];

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <img
        className="hero-bg"
        src="/images/achyut-hero-camera.webp"
        alt=""
        width="1049"
        height="1400"
        fetchPriority="high"
      />

      <div className="hero-shade" />

      <div className="container hero-inner">
        <div className="hero-copy">
          <h1 id="hero-title" className="hero-brand-title">
            ACHYUT <span>MEDIA</span>
          </h1>

          <p className="hero-script">Your Imagination, Our Creation.</p>

          <p className="hero-category">VIDEO PRODUCTION & CREATIVE STUDIO</p>

          <p className="hero-lead">
            Video Editing, Promotional Videos, Brand Films, Social Media
            Management, Content Creation and Professional Video Editing
            Training.
          </p>

          <div className="hero-actions">
            <Link to="/portfolio" className="btn-x btn-light">
              Explore Our Work
              <Play size={16} fill="currentColor" />
            </Link>

            <Link to="/contact" className="btn-x btn-outline-light">
              Contact Us
            </Link>
          </div>

          <ul className="hero-chips">
            {chips.map(([I, t]) => (
              <li key={t}>
                <span>
                  <I size={20} strokeWidth={1.6} />
                </span>
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
