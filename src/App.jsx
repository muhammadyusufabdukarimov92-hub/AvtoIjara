
import CarCard from "./components/CarCard";
import OfferCard from "./components/OfferCard";
import "./App.css";

const cars = [
  {
    id: 1,
    name: "BMW M4",
    description: "Sport va hashamat uyg'unligi",
    price: "1 500 000",
    image:
      "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800",
  },
  {
    id: 2,
    name: "Mercedes-Benz",
    description: "Qulay va zamonaviy avtomobil",
    price: "1 200 000",
    image:
      "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800",
  },
  {
    id: 3,
    name: "Porsche 911",
    description: "Kuchli sport avtomobili",
    price: "2 000 000",
    image:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800",
  },
];

const offers = [
  {
    id: 1,
    title: "Kunlik ijara",
    description: "Avtomobilni bir kun davomida ijaraga oling.",
    price: "500 000",
    duration: "1 kun",
  },
  {
    id: 2,
    title: "Haftalik ijara",
    description: "Bir haftalik ijara uchun qulay taklif.",
    price: "3 000 000",
    duration: "7 kun",
  },
  {
    id: 3,
    title: "Oylik ijara",
    description: "Uzoq muddatli ijara uchun maxsus taklif.",
    price: "10 000 000",
    duration: "30 kun",
  },
];

function App() {
  return (
    <div className="app">
      <header className="header">
        <h1>AvtoIjara</h1>
        <nav>
          <a href="#cars">Avtomobillar</a>
          <a href="#offers">Takliflar</a>
        </nav>
      </header>

      <section className="hero">
        <h2>O'zingizga mos avtomobilni tanlang!</h2>
        <p>Istalgan avtomobilni qulay narxlarda ijaraga oling.</p>
        <a href="#cars" className="hero-btn">
          Avtomobillarni ko'rish
        </a>
      </section>

      <section id="cars" className="section">
        <h2>Mashhur avtomobillar</h2>
        <div className="cars-grid">
          {cars.map((car) => (
            <CarCard key={car.id} car={car} />
          ))}
        </div>
      </section>

      <section id="offers" className="section offers-section">
        <h2>Ijara takliflari</h2>
        <div className="offers-grid">
          {offers.map((offer) => (
            <OfferCard key={offer.id} offer={offer} />
          ))}
        </div>
      </section>

      <footer>
        <p>© 2026 AvtoIjara. Barcha huquqlar himoyalangan.</p>
      </footer>
    </div>
  );
}

export default App;
