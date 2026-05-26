import { Link } from 'react-router-dom';
import '../styles/Home.css';

const Home = () => {
  return (
    <div className="home">
      <div className="hero">
        <h1 className="hero-title">Конституция Республики Узбекистан</h1>
        <p className="hero-subtitle">Изучайте 155 статей Конституции в удобном формате</p>
      </div>

      <div className="sections-grid">
        <Link to="/short-articles" className="section-card short-articles">
          <div className="section-icon">📚</div>
          <h2 className="section-title">Краткие статьи</h2>
          <p className="section-description">
            Краткое содержание всех 155 статей Конституции
          </p>
          <div className="section-stats">
            <span className="stat">155 статей</span>
            <span className="stat">6 разделов</span>
          </div>
          <button className="section-button">Перейти к статьям →</button>
        </Link>

        <Link to="/full-articles" className="section-card full-articles">
          <div className="section-icon">📖</div>
          <h2 className="section-title">Полные статьи</h2>
          <p className="section-description">
            Полный текст всех статей Конституции с подробным описанием
          </p>
          <div className="section-stats">
            <span className="stat">155 статей</span>
            <span className="stat">27 глав</span>
          </div>
          <button className="section-button">Перейти к статьям →</button>
        </Link>
      </div>

      <div className="features">
        <h2 className="features-title">Возможности сайта</h2>
        <div className="features-grid">
          <div className="feature-item">
            <div className="feature-icon">🔍</div>
            <h3>Поиск</h3>
            <p>Быстрый поиск по статьям</p>
          </div>
          <div className="feature-item">
            <div className="feature-icon">🎯</div>
            <h3>Фильтрация</h3>
            <p>Фильтрация по разделам и главам</p>
          </div>
          <div className="feature-item">
            <div className="feature-icon">❤️</div>
            <h3>Избранное</h3>
            <p>Сохраняйте важные статьи</p>
          </div>
          <div className="feature-item">
            <div className="feature-icon">📝</div>
            <h3>Тесты</h3>
            <p>Проверьте свои знания</p>
          </div>
          <div className="feature-item">
            <div className="feature-icon">🌙</div>
            <h3>Темная тема</h3>
            <p>Удобная для глаз</p>
          </div>
          <div className="feature-item">
            <div className="feature-icon">📱</div>
            <h3>Адаптивность</h3>
            <p>Работает на всех устройствах</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
