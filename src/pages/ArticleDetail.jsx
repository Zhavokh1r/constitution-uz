import { useParams, Link, useNavigate, useLocation } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext';
import { shortArticles } from '../data/shortArticles';
import { fullArticles } from '../data/fullArticles';
import '../styles/ArticleDetail.css';

const ArticleDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { addFavorite, removeFavorite, isFavorite } = useFavorites();
  
  const articleId = parseInt(id);
  const isShort = location.pathname.includes('/short-article/');
  const articles = isShort ? shortArticles : fullArticles;
  const article = articles.find(a => a.id === articleId);
  const favorite = isFavorite(articleId);

  if (!article) {
    return (
      <div className="article-detail">
        <div className="error-message">
          <h2>Статья не найдена</h2>
          <Link to="/" className="back-button">Вернуться на главную</Link>
        </div>
      </div>
    );
  }

  const handleFavoriteClick = () => {
    if (favorite) {
      removeFavorite(articleId);
    } else {
      addFavorite(article);
    }
  };

  const handlePrevious = () => {
    const currentIndex = articles.findIndex(a => a.id === articleId);
    if (currentIndex > 0) {
      navigate(`/${isShort ? 'short-article' : 'full-article'}/${articles[currentIndex - 1].id}`);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleNext = () => {
    const currentIndex = articles.findIndex(a => a.id === articleId);
    if (currentIndex < articles.length - 1) {
      navigate(`/${isShort ? 'short-article' : 'full-article'}/${articles[currentIndex + 1].id}`);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const currentIndex = articles.findIndex(a => a.id === articleId);

  return (
    <div className="article-detail">
      <div className="article-header">
        <Link to={isShort ? '/short-articles' : '/full-articles'} className="back-link">
          ← Назад к списку
        </Link>
        <button 
          className={`favorite-button ${favorite ? 'active' : ''}`}
          onClick={handleFavoriteClick}
        >
          {favorite ? '❤️ В избранном' : '🤍 Добавить в избранное'}
        </button>
      </div>

      <div className="article-content">
        <div className="article-meta">
          <span className="article-number-badge">Статья {article.number}</span>
          <span className="article-section">{article.section}</span>
        </div>

        <h1 className="article-chapter">{article.chapter}</h1>
        
        {article.title && (
          <h2 className="article-title">{article.title}</h2>
        )}

        <div className="article-text">
          {article.content}
        </div>

        <div className="article-navigation">
          <button 
            className="nav-button prev"
            onClick={handlePrevious}
            disabled={currentIndex === 0}
          >
            ← Предыдущая статья
          </button>
          
          <span className="article-counter">
            {currentIndex + 1} из {articles.length}
          </span>
          
          <button 
            className="nav-button next"
            onClick={handleNext}
            disabled={currentIndex === articles.length - 1}
          >
            Следующая статья →
          </button>
        </div>
      </div>
    </div>
  );
};

export default ArticleDetail;
