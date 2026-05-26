import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTestHistory } from '../context/TestHistoryContext';
import '../styles/Test.css';

const Test = () => {
  const navigate = useNavigate();
  const { addTestResult } = useTestHistory();
  const [config, setConfig] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [timeLeft, setTimeLeft] = useState(0);
  const [showResults, setShowResults] = useState(false);

  useEffect(() => {
    const savedConfig = localStorage.getItem('testConfig');
    if (!savedConfig) {
      navigate('/test-config');
      return;
    }
    const parsedConfig = JSON.parse(savedConfig);
    setConfig(parsedConfig);
    generateQuestions(parsedConfig);
    if (parsedConfig.timeLimit > 0) {
      setTimeLeft(parsedConfig.timeLimit * 60);
    }
  }, [navigate]);

  useEffect(() => {
    if (timeLeft > 0 && !showResults) {
      const timer = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            finishTest();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [timeLeft, showResults]);

  const generateQuestions = (config) => {
    const { selectedArticles, questionCount, questionType } = config;
    const shuffled = [...selectedArticles].sort(() => Math.random() - 0.5);
    const selected = shuffled.slice(0, Math.min(questionCount, shuffled.length));
    
    const generatedQuestions = selected.map((article, index) => {
      let questionText = '';
      let actualQuestionType = questionType;
      
      if (questionType === 'text-to-number') {
        questionText = article.content;
      } else if (questionType === 'number-to-text') {
        questionText = `Что указано в статье ${article.number}?`;
      } else {
        actualQuestionType = Math.random() > 0.5 ? 'text-to-number' : 'number-to-text';
        questionText = actualQuestionType === 'text-to-number' ? article.content : `Что указано в статье ${article.number}?`;
      }

      const wrongAnswers = selectedArticles
        .filter(a => a.id !== article.id)
        .sort(() => Math.random() - 0.5)
        .slice(0, 3)
        .map(a => actualQuestionType === 'number-to-text' ? a.content : a.number);
      
      const correctAnswer = actualQuestionType === 'number-to-text' ? article.content : article.number;
      const allAnswers = [correctAnswer, ...wrongAnswers].sort(() => Math.random() - 0.5);

      return {
        id: index,
        article,
        question: questionText,
        answers: allAnswers,
        correctAnswer,
        questionType: actualQuestionType
      };
    });

    setQuestions(generatedQuestions);
    setAnswers(new Array(generatedQuestions.length).fill(null));
  };

  const handleAnswer = (answer) => {
    const newAnswers = [...answers];
    newAnswers[currentQuestion] = answer;
    setAnswers(newAnswers);
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      finishTest();
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const finishTest = () => {
    const correct = answers.reduce((acc, answer, index) => {
      return acc + (answer === questions[index].correctAnswer ? 1 : 0);
    }, 0);

    const result = {
      total: questions.length,
      correct,
      percentage: Math.round((correct / questions.length) * 100),
      answers: answers.map((answer, index) => ({
        question: questions[index],
        userAnswer: answer,
        correctAnswer: questions[index].correctAnswer,
        isCorrect: answer === questions[index].correctAnswer
      })),
      config
    };

    addTestResult(result);
    localStorage.setItem('testResult', JSON.stringify(result));
    navigate('/test-result');
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (!config || questions.length === 0) {
    return (
      <div className="test">
        <div className="loading">Загрузка теста...</div>
      </div>
    );
  }

  const progress = ((currentQuestion + 1) / questions.length) * 100;

  return (
    <div className="test">
      <div className="test-header">
        <div className="timer-section">
          {config.timeLimit > 0 && (
            <div className={`timer ${timeLeft < 60 ? 'warning' : ''}`}>
              ⏱️ {formatTime(timeLeft)}
            </div>
          )}
          <div className="progress-info">
            Вопрос {currentQuestion + 1} из {questions.length}
          </div>
        </div>
        <div className="progress-bar">
          <div 
            className="progress-fill" 
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>

      <div className="question-card">
        <h2 className="question-text">
          {questions[currentQuestion].question}
        </h2>

        <div className="answers-grid">
          {questions[currentQuestion].answers.map((answer, index) => (
            <button
              key={index}
              className={`answer-button ${answers[currentQuestion] === answer ? 'selected' : ''}`}
              onClick={() => handleAnswer(answer)}
            >
              {answer}
            </button>
          ))}
        </div>

        <div className="navigation">
          <button
            className="nav-button prev"
            onClick={handlePrevious}
            disabled={currentQuestion === 0}
          >
            ← Назад
          </button>
          
          <button
            className="nav-button next"
            onClick={handleNext}
            disabled={answers[currentQuestion] === null}
          >
            {currentQuestion === questions.length - 1 ? 'Завершить' : 'Далее →'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Test;
