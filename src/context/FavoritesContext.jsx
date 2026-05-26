import { createContext, useContext, useState, useEffect } from 'react';

const FavoritesContext = createContext();

export const useFavorites = () => {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error('useFavorites must be used within a FavoritesProvider');
  }
  return context;
};

export const FavoritesProvider = ({ children }) => {
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('favorites');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites));
  }, [favorites]);

  const addFavorite = (article) => {
    setFavorites((prev) => {
      if (prev.some((fav) => fav.id === article.id)) {
        return prev;
      }
      return [...prev, article];
    });
  };

  const removeFavorite = (articleId) => {
    setFavorites((prev) => prev.filter((fav) => fav.id !== articleId));
  };

  const isFavorite = (articleId) => {
    return favorites.some((fav) => fav.id === articleId);
  };

  return (
    <FavoritesContext.Provider
      value={{ favorites, addFavorite, removeFavorite, isFavorite }}
    >
      {children}
    </FavoritesContext.Provider>
  );
};
