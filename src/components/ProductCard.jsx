import { Link } from 'react-router-dom';
import { useCartStore } from '../store/cartStore';

export function ProductCard({ product }) {
  const addItem = useCartStore((state) => state.addItem);
  return (
    <article className="card">
      <img src={product.thumbnail} alt={product.title} loading="lazy" />
      <h2>{product.title}</h2>
      <p>{product.category}</p>
      <p>${product.price.toFixed(2)}</p>
      <p><Link to={'/products/' + product.id}>View details</Link></p>
      <button onClick={() => addItem(product)}>Add to cart</button>
    </article>
  );
}

