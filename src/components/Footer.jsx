import '../styles/Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>О проекте</h3>
            <p>Интерактивный сайт Конституции Республики Узбекистан</p>
          </div>
          <div className="footer-section">
            <h3>Разделы</h3>
            <ul>
              <li>Краткие статьи</li>
              <li>Полные статьи</li>
              <li>Тесты</li>
            </ul>
          </div>
          <div className="footer-section">
            <h3>Контакты</h3>
            <p>© 2024 Конституция РУз</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>Все права защищены</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
