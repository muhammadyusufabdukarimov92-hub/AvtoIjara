export default function CarCard({ car }) {
  return (
    <div className="car-card">
      <img src={car.image} alt={car.name} />
      <div className="car-info">
        <h3>{car.name}</h3>
        <p>{car.description}</p>
        <strong>{car.price} so'm / kun</strong>
      </div>
    </div>
  );
}
