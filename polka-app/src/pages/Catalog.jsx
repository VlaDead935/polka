import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import BookCard from '../components/BookCard';
import BookList from '../components/BookList';
import { LayoutGrid, List, Search, Loader2 } from 'lucide-react';
import { searchBooks } from '../api/booksApi';

function Catalog({ setAllBooks }) {
  const location = useLocation();
  
  // Берем поисковый запрос из state (если перешли с главной), иначе пустая строка
  const [search, setSearch] = useState(location.state?.searchQuery || '');
  
  const [genre, setGenre] = useState('Все');
  const [viewMode, setViewMode] = useState('grid');
  
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const genres = ['Все', 'Классика', 'Фэнтези', 'Фантастика', 'Детектив'];

  useEffect(() => {
    const fetchData = async () => {
      if (!search.trim()) {
        setBooks([]);
        setAllBooks([]);
        setLoading(false);
        return;
      }

      setLoading(true);
      setError(null);
      try {
        const results = await searchBooks(search);
        setBooks(results);
        setAllBooks(results); 
      } catch (err) {
        setError(err.message || 'Не удалось загрузить книги.');
      } finally {
        setLoading(false);
      }
    };

    const timer = setTimeout(fetchData, 500);
    return () => clearTimeout(timer);
  }, [search, setAllBooks]);

  const filteredBooks = books.filter(book => 
    genre === 'Все' || book.genre === genre
  );

  return (
    <div style={{ padding: '16px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
        <h1 style={{ fontSize: '24px', margin: 0 }}>Каталог</h1>
        
        <div style={{ display: 'flex', gap: '8px', background: '#E0E0E0', padding: '4px', borderRadius: '8px' }}>
          <button onClick={() => setViewMode('grid')} style={{ background: viewMode === 'grid' ? '#fff' : 'transparent', border: 'none', padding: '6px', borderRadius: '6px', cursor: 'pointer' }}>
            <LayoutGrid size={18} color={viewMode === 'grid' ? '#2F5FD0' : '#666'} />
          </button>
          <button onClick={() => setViewMode('list')} style={{ background: viewMode === 'list' ? '#fff' : 'transparent', border: 'none', padding: '6px', borderRadius: '6px', cursor: 'pointer' }}>
            <List size={18} color={viewMode === 'list' ? '#2F5FD0' : '#666'} />
          </button>
        </div>
      </div>
      
      <div style={{ position: 'relative', marginBottom: '16px' }}>
        <Search size={18} color="#888" style={{ position: 'absolute', left: '12px', top: '14px' }} />
        <input 
          type="text" 
          placeholder="Введите название книги для поиска..." 
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ width: '100%', padding: '12px 12px 12px 40px', borderRadius: '12px', border: '1px solid #E0E0E0', fontSize: '16px' }}
        />
      </div>

      <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '16px', marginBottom: '16px' }}>
        {genres.map(g => (
          <button 
            key={g} 
            onClick={() => setGenre(g)}
            style={{ 
              padding: '8px 16px', borderRadius: '20px', border: '1px solid #E0E0E0', 
              background: genre === g ? '#2F5FD0' : '#fff', color: genre === g ? '#fff' : '#000', 
              cursor: 'pointer', whiteSpace: 'nowrap' 
            }}
          >
            {g}
          </button>
        ))}
      </div>

      {loading ? (
        <div style={{ display: 'flex', justifyContent: 'center', padding: '40px' }}>
          <Loader2 size={32} className="animate-spin" color="#2F5FD0" />
        </div>
      ) : error ? (
        <div style={{ textAlign: 'center', padding: '40px', color: 'red' }}><p>{error}</p></div>
      ) : !search.trim() ? (
        <div style={{ textAlign: 'center', padding: '40px', color: '#666' }}><p>Введите запрос, чтобы найти книги.</p></div>
      ) : filteredBooks.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '40px', color: '#666' }}><p>По запросу «{search}» ничего не найдено.</p></div>
      ) : viewMode === 'grid' ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: '16px' }}>
          {filteredBooks.map(book => <BookCard key={book.id} book={book} />)}
        </div>
      ) : (
        <div>
          {filteredBooks.map(book => <BookList key={book.id} book={book} />)}
        </div>
      )}
    </div>
  );
}

export default Catalog;