import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import Card from '../components/Card';
import { fullArticles } from '../data/fullArticles';
import '../styles/FullArticles.css';

const FullArticles = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSection, setSelectedSection] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const articlesPerPage = 12;

  const sections = useMemo(() => {
    const uniqueSections = [...new Set(fullArticles.map(article => article.section))];
    return ['all', ...uniqueSections];
  }, []);

  const filteredArticles = useMemo(() => {
    return fullArticles.filter(article => {
      const matchesSearch = 
        article.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
        article.chapter.toLowerCase().includes(searchTerm.toLowerCase()) ||
        article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        article.number.toString().includes(searchTerm);
      
      const matchesSection = selectedSection === 'all' || article.section === selectedSection;
      
      return matchesSearch && matchesSection;
    });
  }, [searchTerm, selectedSection]);

  const totalPages = Math.ceil(filteredArticles.length / articlesPerPage);
  const currentArticles = filteredArticles.slice(
    (currentPage - 1) * articlesPerPage,
    currentPage * articlesPerPage
  );

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartTest = () => {
    localStorage.setItem('testType', 'full');
    localStorage.setItem('testArticles', JSON.stringify(filteredArticles.map(a => a.id)));
  };

  return (
    <div className="full-articles">
      <div className="page-header">
        <h1 className="page-title">Полные статьи Конституции</h1>
        <p className="page-subtitle">Полный текст всех 155 статей с подробным описанием</p>
      </div>

      <div className="filters">
        <div className="search-box">
          <input
            type="text"
            placeholder="Поиск по статьям..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
            className="search-input"
          />
        </div>

        <div className="filter-box">
          <select
            value={selectedSection}
            onChange={(e) => {
              setSelectedSection(e.target.value);
              setCurrentPage(1);
            }}
            className="filter-select"
          >
            <option value="all">Все разделы</option>
            {sections.slice(1).map(section => (
              <option key={section} value={section}>{section}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="articles-count">
        Найдено: {filteredArticles.length} статей
      </div>

      <div className="articles-grid">
        {currentArticles.map(article => (
          <Card key={article.id} article={article} type="full" />
        ))}
      </div>

      {filteredArticles.length === 0 && (
        <div className="no-results">
          <p>Статьи не найдены. Попробуйте изменить параметры поиска.</p>
        </div>
      )}

      {totalPages > 1 && (
        <div className="pagination">
          <button
            className="pagination-button"
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
          >
            ← Назад
          </button>
          
          <div className="pagination-numbers">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
              <button
                key={page}
                className={`pagination-number ${currentPage === page ? 'active' : ''}`}
                onClick={() => handlePageChange(page)}
              >
                {page}
              </button>
            ))}
          </div>

          <button
            className="pagination-button"
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
          >
            Вперед →
          </button>
        </div>
      )}

      <div className="test-section">
        <Link to="/test-config" className="test-button" onClick={handleStartTest}>
          📝 Начать тест по полным статьям
        </Link>
      </div>
    </div>
  );
};

export default FullArticles;
