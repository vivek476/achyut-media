import { useState } from "react";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import Seo from "../components/Seo.jsx";
import { BUSINESS, waLink } from "../config.js";
import { services } from "../data/services.js";
import { InstagramIcon, WhatsAppIcon } from "../components/Icons.jsx";

const empty = { name: "", phone: "", service: "", message: "" };

function validate(v) {
  const e = {};
  if (v.name.trim().length < 2) e.name = "Enter your name.";
  const digits = v.phone.replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 13)
    e.phone = "Enter a valid phone number with at least 10 digits.";
  if (!v.service) e.service = "Select a service.";
  if (v.message.trim().length < 5)
    e.message = "Write a short message (at least 5 characters).";
  return e;
}

export default function Contact() {
  const [v, setV] = useState(empty);
  const [errors, setErrors] = useState({});
  const set = (k) => (e) => setV({ ...v, [k]: e.target.value });

  const onSubmit = (e) => {
    e.preventDefault();
    const err = validate(v);
    setErrors(err);
    if (Object.keys(err).length) {
      document.getElementById(`f-${Object.keys(err)[0]}`)?.focus();
      return;
    }
    const text = `Hello ACHYUT MEDIA,\n\nName: ${v.name.trim()}\nPhone: ${v.phone.trim()}\nInterested Service: ${v.service}\nMessage: ${v.message.trim()}`;
    window.open(waLink(text), "_blank", "noopener,noreferrer");
  };

  const field = (id, label, input) => (
    <div className="field">
      <label htmlFor={`f-${id}`}>{label}</label>
      {input}
      {errors[id] && (
        <p className="field-error" id={`e-${id}`} role="alert">
          {errors[id]}
        </p>
      )}
    </div>
  );
  const a11y = (id) => ({
    id: `f-${id}`,
    "aria-invalid": !!errors[id],
    "aria-describedby": errors[id] ? `e-${id}` : undefined,
  });

  return (
    <>
      <Seo
        path="/contact"
        title="Contact Achyut Media | Video Production Studio in Manawar"
        description="Contact Achyut Media in Manawar, Madhya Pradesh by WhatsApp, phone or email. Studio open Monday to Saturday, 10 AM to 9 PM."
      />
      <header className="page-hero">
        <div className="container">
          <p className="eyebrow light">Get in touch</p>
          <h1>Contact Us</h1>
          <p>
            Tell us about your project, or ask about editing training. We reply
            on WhatsApp.
          </p>
        </div>
      </header>
      <section className="section">
        <div className="container contact-grid">
          <div className="contact-info">
            <h2 className="h3">Studio details</h2>
            <ul className="contact-list">
              <li>
                <MapPin />
                <div>
                  <strong>Address</strong>
                  <a
                    href={BUSINESS.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {BUSINESS.addressLines.map((l) => (
                      <span key={l} className="d-block">
                        {l}
                      </span>
                    ))}
                  </a>
                </div>
              </li>
              <li>
                <Phone />
                <div>
                  <strong>Phone</strong>
                  <a href={BUSINESS.phoneHref}>{BUSINESS.phone}</a>
                  <a href={BUSINESS.phone2Href}>{BUSINESS.phone2}</a>
                </div>
              </li>
              <li>
                <WhatsAppIcon width="24" height="24" />
                <div>
                  <strong>WhatsApp</strong>
                  <a
                    href={BUSINESS.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {BUSINESS.whatsapp}
                  </a>
                </div>
              </li>
              <li>
                <Mail />
                <div>
                  <strong>Email</strong>
                  <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a>
                </div>
              </li>
              <li>
                <InstagramIcon width="24" height="24" />
                <div>
                  <strong>Instagram</strong>
                  <a
                    href={BUSINESS.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {BUSINESS.instagram}
                  </a>
                </div>
              </li>
              <li>
                <Clock />
                <div>
                  <strong>Business hours</strong>
                  {BUSINESS.hours.map(([d, t]) => (
                    <span key={d} className="d-block">
                      {d}: {t}
                    </span>
                  ))}
                </div>
              </li>
            </ul>
            <div className="contact-actions">
              <a
                className="btn-x btn-navy"
                href={BUSINESS.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon /> WhatsApp
              </a>
              <a className="btn-x btn-outline-navy" href={BUSINESS.phoneHref}>
                <Phone size={18} /> Call
              </a>
              <a
                className="btn-x btn-outline-navy"
                href={`mailto:${BUSINESS.email}`}
              >
                <Mail size={18} /> Email
              </a>
            </div>
          </div>

          <form className="contact-form" onSubmit={onSubmit} noValidate>
            <h2 className="h3">Send an enquiry on WhatsApp</h2>
            {field(
              "name",
              "Name",
              <input
                type="text"
                autoComplete="name"
                value={v.name}
                onChange={set("name")}
                {...a11y("name")}
              />,
            )}
            {field(
              "phone",
              "Phone Number",
              <input
                type="tel"
                autoComplete="tel"
                inputMode="tel"
                value={v.phone}
                onChange={set("phone")}
                {...a11y("phone")}
              />,
            )}
            {field(
              "service",
              "Interested Service",
              <select
                value={v.service}
                onChange={set("service")}
                {...a11y("service")}
              >
                <option value="">Select a service</option>
                {services.map((s) => (
                  <option key={s.id} value={s.title}>
                    {s.title}
                  </option>
                ))}
              </select>,
            )}
            {field(
              "message",
              "Message",
              <textarea
                rows="4"
                value={v.message}
                onChange={set("message")}
                {...a11y("message")}
              />,
            )}
            <button type="submit" className="btn-x btn-navy w-100">
              <WhatsAppIcon /> Open WhatsApp
            </button>
            <p className="form-note">
              This opens WhatsApp with your details filled in. Nothing is saved
              on this website.
            </p>
          </form>
        </div>
        <div className="container map-wrap">
          <iframe
            title="ACHYUT MEDIA location on Google Maps"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            src="https://maps.google.com/maps?q=Chaitanya%20Plaza%2C%20Singhana%20Road%2C%20Manawar%2C%20Madhya%20Pradesh%20454446&output=embed"
          />
          <a
            className="btn-x btn-outline-navy"
            href={BUSINESS.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MapPin size={18} /> Open in Google Maps
          </a>
        </div>
      </section>
    </>
  );
}
