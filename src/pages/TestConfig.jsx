import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { shortArticles } from '../data/shortArticles';
import { fullArticles } from '../data/fullArticles';
import '../styles/TestConfig.css';

const TestConfig = () => {
  const navigate = useNavigate();
  const [testType, setTestType] = useState('short');
  const [startArticle, setStartArticle] = useState(1);
  const [endArticle, setEndArticle] = useState(155);
  const [questionCount, setQuestionCount] = useState(10);
  const [questionType, setQuestionType] = useState('mixed');
  const [timeLimit, setTimeLimit] = useState(0);

  useEffect(() => {
    const savedType = localStorage.getItem('testType');
    if (savedType) {
      setTestType(savedType);
    }
  }, []);

  const articles = testType === 'short' ? shortArticles : fullArticles;
  const maxArticles = articles.length;

  const handleStartTest = () => {
    const config = {
      testType,
      startArticle,
      endArticle,
      questionCount,
      questionType,
      timeLimit,
      selectedArticles: articles.filter(
        a => a.number >= startArticle && a.number <= endArticle
      )
    };
    localStorage.setItem('testConfig', JSON.stringify(config));
    navigate('/test');
  };

  return (
    <div className="test-config">
      <div className="page-header">
        <h1 className="page-title">Настройка теста</h1>
        <p className="page-subtitle">Выберите параметры для прохождения теста</p>
      </div>

      <div className="config-card">
        <div className="config-section">
          <h2 className="section-title">Тип статей</h2>
          <div className="radio-group">
            <label className="radio-label">
              <input
                type="radio"
                value="short"
                checked={testType === 'short'}
                onChange={(e) => {
                  setTestType(e.target.value);
                  setStartArticle(1);
                  setEndArticle(155);
                }}
              />
              <span>Краткие статьи</span>
            </label>
            <label className="radio-label">
              <input
                type="radio"
                value="full"
                checked={testType === 'full'}
                onChange={(e) => {
                  setTestType(e.target.value);
                  setStartArticle(1);
                  setEndArticle(155);
                }}
              />
              <span>Полные статьи</span>
            </label>
          </div>
        </div>

        <div className="config-section">
          <h2 className="section-title">Диапазон статей</h2>
          <div className="range-inputs">
            <div className="input-group">
              <label>С статьи:</label>
              <input
                type="number"
                min="1"
                max={maxArticles}
                value={startArticle}
                onChange={(e) => setStartArticle(parseInt(e.target.value))}
                className="number-input"
              />
            </div>
            <div className="input-group">
              <label>По статью:</label>
              <input
                type="number"
                min="1"
                max={maxArticles}
                value={endArticle}
                onChange={(e) => setEndArticle(parseInt(e.target.value))}
                className="number-input"
              />
            </div>
          </div>
          <p className="info-text">Всего статей в диапазоне: {Math.max(0, endArticle - startArticle + 1)}</p>
        </div>

        <div className="config-section">
          <h2 className="section-title">Количество вопросов</h2>
          <input
            type="range"
            min="5"
            max="50"
            value={questionCount}
            onChange={(e) => setQuestionCount(parseInt(e.target.value))}
            className="range-slider"
          />
          <p className="info-text">Выбрано: {questionCount} вопросов</p>
        </div>

        <div className="config-section">
          <h2 className="section-title">Тип вопросов</h2>
          <div className="radio-group">
            <label className="radio-label">
              <input
                type="radio"
                value="text-to-number"
                checked={questionType === 'text-to-number'}
                onChange={(e) => setQuestionType(e.target.value)}
              />
              <span>По тексту определить номер статьи</span>
            </label>
            <label className="radio-label">
              <input
                type="radio"
                value="number-to-text"
                checked={questionType === 'number-to-text'}
                onChange={(e) => setQuestionType(e.target.value)}
              />
              <span>По номеру определить содержание</span>
            </label>
            <label className="radio-label">
              <input
                type="radio"
                value="mixed"
                checked={questionType === 'mixed'}
                onChange={(e) => setQuestionType(e.target.value)}
              />
              <span>Смешанные вопросы</span>
            </label>
          </div>
        </div>

        <div className="config-section">
          <h2 className="section-title">Лимит времени (минуты)</h2>
          <input
            type="number"
            min="0"
            max="120"
            value={timeLimit}
            onChange={(e) => setTimeLimit(parseInt(e.target.value) || 0)}
            className="number-input"
            placeholder="Без ограничений"
          />
          <p className="info-text">0 - без ограничений по времени</p>
        </div>

        <button className="start-button" onClick={handleStartTest}>
          📝 Начать тест
        </button>
      </div>
    </div>
  );
};

export default TestConfig;
