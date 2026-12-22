import { useEffect, useState } from 'react';
import ItemList from './components/ItemList';
import ItemDetail from './components/ItemDetail';
import AddItemForm from './components/AddItemForm';

export default function App() {
  const [items, setItems] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  async function loadItems() {
    setLoading(true);
    setError('');

    try {
      const response = await fetch('/api/items');

      if (!response.ok) {
        throw new Error('Failed to load items');
      }

      const data = await response.json();
      setItems(data);
    } catch {
      setError('Error: Failed to load items. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadItems();
  }, []);

  async function handleAdd(name) {
    setError('');

    try {
      const response = await fetch('/api/items', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ name })
      });

      if (!response.ok) {
        throw new Error('Failed to add item');
      }

      const newItem = await response.json();

      setItems((previousItems) => [
        ...previousItems,
        newItem
      ]);
    } catch (err) {
      setError('Error: Failed to add item. Please try again.');
      throw err;
    }
  }

  return (
    <main>
      <h1>Campus Items</h1>

      {loading && (
        <p role="status">Loading...</p>
      )}

      {error && (
        <p role="alert">{error}</p>
      )}

      {!loading && !error && (
        <>
          {selectedItem ? (
            <ItemDetail
              item={selectedItem}
              onBack={() => setSelectedItem(null)}
            />
          ) : (
            <ItemList
              items={items}
              onSelect={setSelectedItem}
            />
          )}

          <AddItemForm onAdd={handleAdd} />
        </>
      )}
    </main>
  );
}
