import Navbar from "./Navbar.jsx";
import person from "../assets/hero.png";
import burger from "../assets/burger.png";

export default function Hero() {
  return (
    <header className="hero">
      <div className="blob-green" />
      <Navbar />
      <div className="stage">
        <div className="blob-cream" />
        <h1 className="hero-title">
          <span>CITA RASA</span>
          <span>DARI MASA</span>
          <span>DEPAN!</span>
        </h1>
        <p className="note note-left">
          Fresh tiap
          <br />
          hari
        </p>
        <p className="note note-right">
          Teman
          <br />
          lapar
        </p>
        <img
          className="person"
          src={person}
          alt="Pria menikmati semangkuk mie"
        />
        <img className="burger" src={burger} alt="Burger" />
        <a className="order" href="#menu">
          ORDER
          <br />
          SEKARANG
        </a>
      </div>
    </header>
  );
}
