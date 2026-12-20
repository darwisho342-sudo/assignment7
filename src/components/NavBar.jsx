import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCartStore } from '../store/cartStore';

export function NavBar({ theme, setTheme }) {
  const { user, logoutUser } = useAuth();
  const count = useCartStore((state) => state.items.reduce((sum, item) => sum + item.quantity, 0));

  return (
    <nav aria-label="Main navigation">
      <NavLink to="/" end>Home</NavLink>
      <NavLink to="/products">Products</NavLink>
      <NavLink to="/cart">Cart ({count})</NavLink>
      <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
        Switch to {theme === 'light' ? 'dark' : 'light'} theme
      </button>
      {user ? (
        <>
          <span>{user.username}</span>
          <button onClick={logoutUser}>Logout</button>
        </>
      ) : <NavLink to="/login">Login</NavLink>}
    </nav>
  );
}

