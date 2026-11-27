import { createContext, useState } from 'react';

// 1. Создаем Контекст
export const ShelfContext = createContext();

// 2. Создаем Провайдер
export const ShelfProvider = ({ children }) => {
  const [shelfBooks, setShelfBooks] = useState([]);

  const toggleShelf = (book) => {
    setShelfBooks((prev) => {
      const isExist = prev.find((b) => b.id === book.id);
      if (isExist) {
        return prev.filter((b) => b.id !== book.id);
      } else {
        return [...prev, book];
      }
    });
  };

  const isOnShelf = (id) => shelfBooks.some((b) => b.id === id);

  return (
    <ShelfContext.Provider value={{ shelfBooks, toggleShelf, isOnShelf }}>
      {children}
    </ShelfContext.Provider>
  );
};
