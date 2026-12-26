import Button from "./Button.jsx";
import burger from "../assets/burger.png";
import ramen from "../assets/ramen.png";
import pizza from "../assets/pizza.webp";
import ricebowl from "../assets/ricebowl.png";
import seblak from "../assets/seblak.png"

const foods = [
  { name: ["Smash", "Burger"], price: 45000, img: burger, size: "wide" },
  { name: ["Neo", "Ramen"], price: 38000, img: ramen, size: "wide lime" },
  { name: ["Fire", "Pizza"], price: 65000, img: pizza },
  { name: ["Galaxy", "Ricebowl"], price: 35000, img: ricebowl },
  { name: ["Seblak", "Wings"], price: 20000, img: seblak},
];

function FoodCard({ name, price, img, emoji, size = "" }) {
  return (
    <article className={`food ${size}`}>
      <h3>
        {name[0]}
        <br />
        {name[1]}
      </h3>
      <div className="food-img">
        {img ? (
          <img src={img} alt={name.join(" ")} />
        ) : (
          <span aria-hidden="true">{emoji}</span>
        )}
      </div>
      <div className="food-info">
        <p>Rp{price.toLocaleString("id-ID")}</p>
        <Button href="#bento">Tambah</Button>
      </div>
    </article>
  );
}

export default function Bento() {
  return (
    <section className="bento" id="bento">
      {foods.map((food) => (
        <FoodCard key={food.name.join(" ")} {...food} />
      ))}
    </section>
  );
}
