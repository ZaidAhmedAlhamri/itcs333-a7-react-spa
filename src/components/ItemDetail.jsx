export default function ItemDetail({ item, onBack }) {
  if (!item) return null;

  return (
    <section>
      <h2>Item Details</h2>
      <h3>{item.name}</h3>
      <p>Price: ${Number(item.price).toFixed(2)}</p>
      <button type="button" onClick={onBack}>
        Back to Items
      </button>
    </section>
  );
}
