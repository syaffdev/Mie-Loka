import Hero from "./components/Hero.jsx";
import Marquee from "./components/Marquee.jsx";
import Craving from "./components/Craving.jsx";
import Bento from "./components/Bento.jsx";
import Meal from "./components/Meal.jsx";
import Cta from "./components/Cta.jsx";
import Footer from "./components/Footer.jsx";
import "./hero.css";
import "./craving.css";
import "./bento.css";
import "./meal.css"
import "./cta.css"
import "./footer.css"

export default function App() {
  return (
    <main>
      <Hero />
      <Marquee />
      <Craving />
      <Bento />
      <Meal />
      <Cta />
      <Footer />
    </main>
  );
}
