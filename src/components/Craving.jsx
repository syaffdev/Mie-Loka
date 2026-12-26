import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import burger from "../assets/burger.png";
import pizza from "../assets/pizza.webp";
import ramen from "../assets/ramen.png";
import ricebowl from "../assets/ricebowl.png"
import seblak from "../assets/seblak.png"
import coffe from "../assets/coffe.png"

const menu = [
  { name: "Burger", count: 24, img: burger },
  { name: "Pizza", count: 18, img: pizza },
  { name: "Ramen", count: 12, img: ramen },
  { name: "Ricebowl", count: 16, img: ricebowl, compact: true },
  { name: "Seblak", count: 10, img: seblak, compact: true },
  { name: "Coffe", count: 8, img: coffe, compact: true },
];

export default function Craving() {
  const [active, setActive] = useState(2);
  const cards = useRef([]);

  const move = (step) => {
    const next = (active + step + menu.length) % menu.length;
    setActive(next);
    cards.current[next].scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "nearest",
    });
  };

  return (
    <section className="craving" id="menu">
      <div className="craving-head">
        <div>
          <p className="badge">Menu hari ini</p>
          <h2>
            Pilih <span className="accent">craving</span> kamu
          </h2>
        </div>
        <div className="arrows">
          <button onClick={() => move(-1)} aria-label="Sebelumnya">
            <ArrowLeft size={18} />
          </button>
          <button onClick={() => move(1)} aria-label="Berikutnya">
            <ArrowRight size={18} />
          </button>
        </div>
      </div>

      <div className="cards">
        {menu.map((item, i) => (
          <button
            key={item.name}
            ref={(el) => {
              cards.current[i] = el;
            }}
            className={i === active ? "card active" : "card"}
            onClick={() => setActive(i)}
            aria-pressed={i === active}
          >
            <span className="card-img">
              {item.img ? (
                <img
                  src={item.img}
                  alt=""
                  className={item.compact ? "compact" : undefined}
                />
              ) : (
                item.emoji
              )}
            </span>
            <strong>{item.name}</strong>
            <small>{item.count} menu</small>
          </button>
        ))}
      </div>
    </section>
  );
}
