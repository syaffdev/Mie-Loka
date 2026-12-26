import { ArrowUpRight } from "lucide-react";
import Logo from "./Logo.jsx";
import { brand } from "../data/brand.js";

const columns = {
  Lokasi: [[brand.address], ["Senin–Minggu"], [brand.hours]],
  Jelajah: [
    ["Menu", "#menu"],
    ["Paket", "#bento"],
    ["Cerita", "#story"],
  ],
  Kontak: [
    [brand.phone],
    [brand.email, `mailto:${brand.email}`],
    ["Instagram", "#"],
    ["TikTok", "#"],
  ],
};

export default function Footer() {
  return (
    <footer className="footer" id="footer">
      <div className="footer-top">
        <div className="footer-news">
          <Logo />
          <h2>Info menu baru tiap minggu.</h2>
          <p>Menu baru, secret menu & promo. No spam.</p>
          <form onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              placeholder="email@kamu.com"
              aria-label="Email"
              required
            />
            <button type="submit">
              Subscribe{" "}
              <span>
                <ArrowUpRight size={16} />
              </span>
            </button>
          </form>
        </div>

        {Object.entries(columns).map(([title, items]) => (
          <div className="footer-col" key={title}>
            <h3>{title}</h3>
            {items.map(([label, href]) =>
              href ? (
                <a key={label} href={href}>
                  {label}
                </a>
              ) : (
                <p key={label}>{label}</p>
              ),
            )}
          </div>
        ))}
      </div>

      <div className="footer-bottom">
        <p>© 2026 {brand.name}. All rights reserved.</p>
        <p>
          <a href="#">Privacy</a> · <a href="#">Terms</a> ·{" "}
          <a href="#">Cookies</a>
        </p>
      </div>

      <svg className="giant" viewBox="0 0 1000 155" aria-hidden="true">
        <text x="0" y="148" textLength="1000" lengthAdjust="spacingAndGlyphs">
          {brand.name.toUpperCase()}
        </text>
      </svg>
    </footer>
  );
}
