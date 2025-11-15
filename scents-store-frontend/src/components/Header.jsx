import { useCart } from '../hooks/useCart';
import { useAuth } from '../hooks/useAuth';
import { Link } from 'react-router-dom';
import '../styles/Header.css';

function Header() {
  const { cartCount } = useCart();
  const { user, logout, isAuthenticated } = useAuth();

  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="logo">
          🌸 Scent Store
        </Link>
        <nav className="nav">
          <Link to="/">Home</Link>
          
          {isAuthenticated ? (
            <>
              <span className="user-name">Hi, {user?.first_name || user?.username}</span>
              <button className="logout-btn" onClick={logout}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register">Register</Link>
            </>
          )}
          
          <Link to="/cart" className="cart-link">
            🛒 Cart ({cartCount})
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default Header;
