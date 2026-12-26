import Button from "./Button.jsx";
import Checker from "./Checker.jsx";

export default function Cta() {
  return (
    <section className="cta">
      <span className="float hotdog" aria-hidden="true">
        🌭
      </span>
      <span className="float nugget" aria-hidden="true">
        🍗
      </span>

      <div className="cta-body">
        <p className="cta-badge">Mau meja buat kamu?</p>
        <h2>
          LAPAR?
          <br />
          <span className="accent">we’re</span> READY.
        </h2>
        <div className="cta-actions">
          <Button href="#booking" variant="lime">
            Booking Meja
          </Button>
          <Button href="#menu">Order Online</Button>
        </div>
      </div>

      <Checker a="var(--orange)" />
    </section>
  );
}
