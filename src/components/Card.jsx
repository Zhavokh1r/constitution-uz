import { Link } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext';
import '../styles/Card.css';

const Card = ({ article, type = 'short' }) => {
  const { addFavorite, removeFavorite, isFavorite } = useFavorites();
  const favorite = isFavorite(article.id);

  const handleFavoriteClick = (e) => {
    e.preventDefault();
    if (favorite) {
      removeFavorite(article.id);
    } else {
      addFavorite(article);
    }
  };

  return (
    <Link to={`/${type === 'short' ? 'short' : 'full'}-article/${article.id}`} className="card-link">
      <div className="card">
        <div className="card-header">
          <span className="article-number">Статья {article.number}</span>
          <button 
            className={`favorite-btn ${favorite ? 'active' : ''}`}
            onClick={handleFavoriteClick}
          >
            {favorite ? '❤️' : '🤍'}
          </button>
        </div>
        <div className="card-body">
          <span className="chapter">{article.chapter}</span>
          <span className="section">{article.section}</span>
          <p className="content">{article.content}</p>
        </div>
      </div>
    </Link>
  );
};

export default Card;
