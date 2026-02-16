import { useSearch } from '../hooks/useSearch';
import { ProductList } from './ProductList';
import '../styles/ProductSearch.css';

const PRODUCTS_DATA = [
  { id: 1, name: 'Laptop', price: 250000, category: 'Electronics', stock: 5 },
  { id: 2, name: 'Mobile', price: 20000, category: 'Electronics', stock: 15 },
  { id: 3, name: 'Tablet', price: 15000, category: 'Electronics', stock: 8 },
  { id: 4, name: 'Keyboard', price: 1000, category: 'Accessories', stock: 20 },
  { id: 5, name: 'Mouse', price: 500, category: 'Accessories', stock: 25 },
];


export const ProductSearch = () => {
  const { searchTerm, setSearchTerm, filteredResults } = useSearch(PRODUCTS_DATA, 'name');

  return (
    <div className="search-container">
      <h1>Product Search</h1>
      
      <div className="search-section">
        <input
          type="text"
          placeholder="Search product..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>

      <div className="results-info">
        <p>
          Showing <strong>{filteredResults.length}</strong> of <strong>{PRODUCTS_DATA.length}</strong> products
        </p>
      </div>

      <ProductList products={filteredResults} />
    </div>
  );
};
