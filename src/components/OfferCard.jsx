export default function OfferCard({ offer }) {
  return (
    <div className="offer-card">
      <h3>{offer.title}</h3>
      <p>{offer.description}</p>
      <strong>{offer.price} so'm</strong>
      <p>{offer.duration}</p>
    </div>
  );
}
