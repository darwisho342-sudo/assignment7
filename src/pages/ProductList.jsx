import { useSearchParams } from 'react-router-dom';
import { fetchProducts } from '../api/productsApi';
import { useFetch } from '../hooks/useFetch';
import { ProductCard } from '../components/ProductCard';

export function ProductList() {
  const [params, setParams] = useSearchParams();
  const { loading, error, data } = useFetch(fetchProducts, []);
  const query = params.get('q') || '';
  const category = params.get('category') || '';

  function updateFilter(key, value) {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  }

  if (loading) return <p role="status">Loading products...</p>;
  if (error) return <p role="alert">Could not load products: {error}</p>;

  const products = data?.products || [];
  const categories = [...new Set(products.map((product) => product.category))].sort();
  const filtered = products.filter((product) =>
    product.title.toLowerCase().includes(query.toLowerCase()) &&
    (!category || product.category === category)
  );

  return (
    <section>
      <h1>Product catalogue</h1>
      <div className="filters">
        <label>Search by title
          <input value={query} onChange={(e) => updateFilter('q', e.target.value)} />
        </label>
        <label>Category
          <select value={category} onChange={(e) => updateFilter('category', e.target.value)}>
            <option value="">All categories</option>
            {category && !categories.includes(category) && <option value={category}>{category}</option>}
            {categories.map((cat) => <option key={cat} value={cat}>{cat}</option>)}
          </select>
        </label>
      </div>
      {filtered.length === 0 ? <p>No products found matching your filters.</p> : (
        <div className="grid">
          {filtered.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      )}
    </section>
  );
}

