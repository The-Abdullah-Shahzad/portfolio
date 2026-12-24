import React, { useState } from 'react';
import { FiSearch } from 'react-icons/fi';

const items = [
  { name: 'Barcode scanner', vendor: 'Northgate', stock: 42, reorder: 15 },
  { name: 'Label roll, 50 mm', vendor: 'Paperline', stock: 8, reorder: 40 },
  { name: 'Packing tape', vendor: 'Paperline', stock: 260, reorder: 80 },
  { name: 'Pallet wrap', vendor: 'Northgate', stock: 19, reorder: 25 },
  { name: 'Shipping box, large', vendor: 'Boxworks', stock: 730, reorder: 200 },
  { name: 'Shipping box, small', vendor: 'Boxworks', stock: 95, reorder: 200 },
];

export default function InventoryDemo() {
  const [query, setQuery] = useState('');
  const [lowOnly, setLowOnly] = useState(false);

  const term = query.trim().toLowerCase();
  const results = items.filter(({ name, vendor, stock, reorder }) => (
    (name + ' ' + vendor).toLowerCase().includes(term) && (!lowOnly || stock < reorder)
  ));

  function reset() {
    setQuery('');
    setLowOnly(false);
  }

  return (
    <div className="demo">
      <div className="demo-bar">
        <label className="stock-search">
          <span className="visually-hidden">Search stock by item or vendor</span>
          <FiSearch aria-hidden="true" />
          <input type="search" value={query} placeholder="Item or vendor" onChange={(event) => setQuery(event.target.value)} />
        </label>
        <label className="stock-filter">
          <input type="checkbox" checked={lowOnly} onChange={(event) => setLowOnly(event.target.checked)} />
          Low stock only
        </label>
      </div>
      <div className="stock-results">
        {results.length > 0 ? (
          <table className="stock-table">
            <caption className="visually-hidden">Sample stock list</caption>
            <thead>
              <tr><th scope="col">Item</th><th scope="col">Vendor</th><th scope="col">In stock</th></tr>
            </thead>
            <tbody>
              {results.map(({ name, vendor, stock, reorder }) => (
                <tr key={name}>
                  <th scope="row">{name}</th>
                  <td>{vendor}</td>
                  <td>{stock < reorder && <span className="stock-low">Low</span>}{stock}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="stock-empty">
            <p>No items match these filters.</p>
            <button type="button" className="button button-secondary button-small" onClick={reset}>Clear filters</button>
          </div>
        )}
      </div>
      <p className="demo-note" role="status">Showing {results.length} of {items.length} items</p>
    </div>
  );
}
