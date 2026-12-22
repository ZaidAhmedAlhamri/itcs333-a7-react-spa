import { useState } from 'react';

export default function AddItemForm({ onAdd }) {
  const [name, setName] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();

    const trimmedName = name.trim();

    if (!trimmedName) return;

    try {
      await onAdd(trimmedName);
      setName('');
    } catch {
      // The parent component displays the error.
    }
  }

  return (
    <section>
      <h2>Add New Item</h2>

      <form onSubmit={handleSubmit}>
        <label htmlFor="item-name">Name</label>

        <input
          id="item-name"
          type="text"
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Enter item name"
          required
        />

        <button type="submit">Add Item</button>
      </form>
    </section>
  );
}
