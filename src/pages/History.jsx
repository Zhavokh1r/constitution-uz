import { useTestHistory } from '../context/TestHistoryContext';
import '../styles/History.css';

const History = () => {
  const { history, clearHistory } = useTestHistory();

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('ru-RU', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getScoreColor = (percentage) => {
    if (percentage >= 80) return '#10b981';
    if (percentage >= 60) return '#f59e0b';
    return '#ef4444';
  };

  const handleClearHistory = () => {
    if (window.confirm('Вы уверены, что хотите очистить историю тестов?')) {
      clearHistory();
    }
  };

  if (history.length === 0) {
    return (
      <div className="history">
        <div className="empty-state">
          <div className="empty-icon">📊</div>
          <h2 className="empty-title">История тестов пуста</h2>
          <p className="empty-description">
            Пройдите свой первый тест, чтобы увидеть результаты здесь
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="history">
      <div className="page-header">
        <h1 className="page-title">История тестов</h1>
        <p className="page-subtitle">Всего пройдено тестов: {history.length}</p>
        <button className="clear-button" onClick={handleClearHistory}>
          🗑️ Очистить историю
        </button>
      </div>

      <div className="history-list">
        {history.map((item) => (
          <div key={item.id} className="history-item">
            <div className="history-header">
              <div className="history-date">{formatDate(item.date)}</div>
              <div 
                className="history-score" 
                style={{ color: getScoreColor(item.percentage) }}
              >
                {item.percentage}%
              </div>
            </div>
            
            <div className="history-details">
              <div className="detail-row">
                <span className="detail-label">Тип:</span>
                <span className="detail-value">
                  {item.config.testType === 'short' ? 'Краткие статьи' : 'Полные статьи'}
                </span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Диапазон:</span>
                <span className="detail-value">
                  Статья {item.config.startArticle} - {item.config.endArticle}
                </span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Вопросов:</span>
                <span className="detail-value">{item.config.questionCount}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Правильных:</span>
                <span className="detail-value correct">{item.correct}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Ошибок:</span>
                <span className="detail-value incorrect">{item.total - item.correct}</span>
              </div>
            </div>

            <div className="history-progress">
              <div className="progress-bar">
                <div 
                  className="progress-fill" 
                  style={{ 
                    width: `${item.percentage}%`,
                    backgroundColor: getScoreColor(item.percentage)
                  }}
                ></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default History;
