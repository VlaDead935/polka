import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Catalog from './pages/Catalog';
import Shelf from './pages/Shelf';
import AddBook from './pages/AddBook';
import BookDetail from './pages/BookDetail';

function App() {
  const [allBooks, setAllBooks] = useState([]);

  const addBook = (newBook) => {
    setAllBooks([newBook, ...allBooks]);
  };

  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="catalog" element={<Catalog setAllBooks={setAllBooks} />} />
        <Route path="shelf" element={<Shelf />} />
        <Route path="add" element={<AddBook addBook={addBook} />} />
        <Route path="book/*" element={<BookDetail books={allBooks} />} />
      </Route>
    </Routes>
  );
}

export default App;