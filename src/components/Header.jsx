import { Link, useLocation } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext';
import '../styles/Header.css';

const Header = () => {
  const { favorites } = useFavorites();
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="logo">
          <h1>🇺🇿 Конституция РУз</h1>
        </Link>
        
        <nav className="nav">
          <Link to="/" className={`nav-link ${isActive('/') ? 'active' : ''}`}>
            Главная
          </Link>
          <Link to="/short-articles" className={`nav-link ${isActive('/short-articles') ? 'active' : ''}`}>
            Краткие статьи
          </Link>
          <Link to="/full-articles" className={`nav-link ${isActive('/full-articles') ? 'active' : ''}`}>
            Полные статьи
          </Link>
          <Link to="/favorites" className={`nav-link ${isActive('/favorites') ? 'active' : ''}`}>
            Избранное {favorites.length > 0 && <span className="badge">{favorites.length}</span>}
          </Link>
          <Link to="/history" className={`nav-link ${isActive('/history') ? 'active' : ''}`}>
            История
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
