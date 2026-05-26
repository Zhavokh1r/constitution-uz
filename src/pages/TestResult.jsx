import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/TestResult.css';

const TestResult = () => {
  const navigate = useNavigate();
  const [result, setResult] = useState(null);

  useEffect(() => {
    const savedResult = localStorage.getItem('testResult');
    if (!savedResult) {
      navigate('/test-config');
      return;
    }
    setResult(JSON.parse(savedResult));
  }, [navigate]);

  if (!result) {
    return (
      <div className="test-result">
        <div className="loading">Загрузка результатов...</div>
      </div>
    );
  }

  const { total, correct, percentage, answers, config } = result;
  const incorrect = total - correct;

  const getScoreColor = (percentage) => {
    if (percentage >= 80) return '#10b981';
    if (percentage >= 60) return '#f59e0b';
    return '#ef4444';
  };

  const getScoreMessage = (percentage) => {
    if (percentage >= 90) return 'Отлично!';
    if (percentage >= 80) return 'Очень хорошо!';
    if (percentage >= 70) return 'Хорошо!';
    if (percentage >= 60) return 'Удовлетворительно';
    if (percentage >= 50) return 'Нужно повторить';
    return 'Рекомендуется изучить материал';
  };

  const handleRetry = () => {
    navigate('/test-config');
  };

  const handleBackToArticles = () => {
    navigate(config.testType === 'short' ? '/short-articles' : '/full-articles');
  };

  return (
    <div className="test-result">
      <div className="result-header">
        <h1 className="result-title">Результаты теста</h1>
        <div className="score-circle" style={{ borderColor: getScoreColor(percentage) }}>
          <span className="score-number" style={{ color: getScoreColor(percentage) }}>
            {percentage}%
          </span>
        </div>
        <p className="score-message">{getScoreMessage(percentage)}</p>
        <div className="score-details">
          <div className="detail-item correct">
            <span className="detail-number">{correct}</span>
            <span className="detail-label">Правильных</span>
          </div>
          <div className="detail-item incorrect">
            <span className="detail-number">{incorrect}</span>
            <span className="detail-label">Ошибок</span>
          </div>
          <div className="detail-item total">
            <span className="detail-number">{total}</span>
            <span className="detail-label">Всего</span>
          </div>
        </div>
      </div>

      <div className="result-actions">
        <button className="action-button primary" onClick={handleRetry}>
          🔄 Пройти тест снова
        </button>
        <button className="action-button secondary" onClick={handleBackToArticles}>
          📚 Вернуться к статьям
        </button>
      </div>

      <div className="answers-review">
        <h2 className="review-title">Разбор ответов</h2>
        <div className="answers-list">
          {answers.map((item, index) => (
            <div key={index} className={`answer-item ${item.isCorrect ? 'correct' : 'incorrect'}`}>
              <div className="answer-header">
                <span className="question-number">Вопрос {index + 1}</span>
                <span className={`answer-status ${item.isCorrect ? 'correct' : 'incorrect'}`}>
                  {item.isCorrect ? '✓ Правильно' : '✗ Неправильно'}
                </span>
              </div>
              <div className="answer-content">
                <p className="question-text">{item.question.question}</p>
                <div className="answer-details">
                  <div className="answer-detail">
                    <span className="detail-label">Ваш ответ:</span>
                    <span className="detail-value user-answer">{item.userAnswer || 'Не выбрано'}</span>
                  </div>
                  {!item.isCorrect && (
                    <div className="answer-detail">
                      <span className="detail-label">Правильный ответ:</span>
                      <span className="detail-value correct-answer">{item.correctAnswer}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TestResult;
