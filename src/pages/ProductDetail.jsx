import { useParams, useNavigate, Link } from 'react-router-dom';
import { fetchProduct } from '../api/productsApi';
import { useFetch } from '../hooks/useFetch';
import { useCartStore } from '../store/cartStore';

export function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const addItem = useCartStore((state) => state.addItem);
  const { loading, error, data: product } = useFetch((signal) => fetchProduct(id, signal), [id]);

  return (
    <section>
      <button onClick={() => navigate('/products')}>Back to catalogue</button>
      {loading ? <p role="status">Loading product...</p> : error ? (
        <div role="alert">
          <h1>{error === 'Product not found' ? 'Product not found' : 'Could not load product'}</h1>
          <p>{error}</p>
        </div>
      ) : product && (
        <>
          <h1>{product.title}</h1>
          <img className="detail-image" src={product.thumbnail} alt={product.title} />
          <p>{product.description}</p>
          <p>Category: {product.category}</p>
          <p>Price: ${product.price.toFixed(2)}</p>
          <button onClick={() => addItem(product)}>Add to cart</button>
          <p><Link to={'/products/' + (Number(id) + 1)}>Next product</Link></p>
        </>
      )}
    </section>
  );
}

