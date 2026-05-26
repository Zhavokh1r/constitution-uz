import { Link } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext';
import Card from '../components/Card';
import '../styles/Favorites.css';

const Favorites = () => {
  const { favorites, removeFavorite } = useFavorites();

  const handleRemoveFavorite = (e, articleId) => {
    e.preventDefault();
    removeFavorite(articleId);
  };

  if (favorites.length === 0) {
    return (
      <div className="favorites">
        <div className="empty-state">
          <div className="empty-icon">❤️</div>
          <h2 className="empty-title">У вас пока нет избранных статей</h2>
          <p className="empty-description">
            Добавляйте статьи в избранное, чтобы быстро находить их позже
          </p>
          <Link to="/short-articles" className="browse-button">
            Перейти к кратким статьям
          </Link>
          <Link to="/full-articles" className="browse-button secondary">
            Перейти к полным статьям
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="favorites">
      <div className="page-header">
        <h1 className="page-title">Избранные статьи</h1>
        <p className="page-subtitle">Всего избранных статей: {favorites.length}</p>
      </div>

      <div className="favorites-grid">
        {favorites.map(article => (
          <div key={article.id} className="favorite-card-wrapper">
            <Card article={article} type={article.content.length > 100 ? 'full' : 'short'} />
            <button
              className="remove-favorite-button"
              onClick={(e) => handleRemoveFavorite(e, article.id)}
            >
              🗑️ Удалить из избранного
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Favorites;
