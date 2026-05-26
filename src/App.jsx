import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { FavoritesProvider } from './context/FavoritesContext';
import { TestHistoryProvider } from './context/TestHistoryContext';
import Layout from './components/Layout';
import Home from './pages/Home';
import ShortArticles from './pages/ShortArticles';
import FullArticles from './pages/FullArticles';
import ArticleDetail from './pages/ArticleDetail';
import TestConfig from './pages/TestConfig';
import Test from './pages/Test';
import TestResult from './pages/TestResult';
import Favorites from './pages/Favorites';
import History from './pages/History';
import './App.css';

function App() {
  return (
    <ThemeProvider>
      <FavoritesProvider>
        <TestHistoryProvider>
          <Router>
            <Layout>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/short-articles" element={<ShortArticles />} />
                <Route path="/full-articles" element={<FullArticles />} />
                <Route path="/short-article/:id" element={<ArticleDetail />} />
                <Route path="/full-article/:id" element={<ArticleDetail />} />
                <Route path="/test-config" element={<TestConfig />} />
                <Route path="/test" element={<Test />} />
                <Route path="/test-result" element={<TestResult />} />
                <Route path="/favorites" element={<Favorites />} />
                <Route path="/history" element={<History />} />
              </Routes>
            </Layout>
          </Router>
        </TestHistoryProvider>
      </FavoritesProvider>
    </ThemeProvider>
  );
}

export default App;
