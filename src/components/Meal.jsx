import { CornerDownRight } from "lucide-react";
import Logo from "./Logo.jsx";

export default function Meal() {
  return (
    <section className="meal" id="story">
      <div className="meal-banner">
        <div className="meal-title">
          <p>Dine in · Pick up · Delivery</p>
          <h2>
            Makanmu,
            <br />
            <em>your rules.</em>
          </h2>
        </div>

        <div className="ticket">
          <div className="ticket-head">
            <span>Mejamu siap</span>
            <Logo />
          </div>
          <h3>
            Sampai jumpa jam 8 malam,
            <br />
            <span>Nadia!</span>
          </h3>
          <p>Meja untuk 2 · dekat jendela</p>
        </div>

        <div className="meal-cta" id="booking">
          <a className="meal-book" href="#booking">
            Booking Meja
          </a>
          <a className="meal-book" href="#menu" aria-label="Lihat menu">
            <CornerDownRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}
