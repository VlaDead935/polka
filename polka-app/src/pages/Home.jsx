import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom'; 
import BookCard from '../components/BookCard';
import { getPopularBooks } from '../api/booksApi';
import { Loader2, Search } from 'lucide-react'; 

function Home() {
  const [popularBooks, setPopularBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState(''); 
  const navigate = useNavigate(); 

  useEffect(() => {
    const fetchPopular = async () => {
      const data = await getPopularBooks();
      setPopularBooks(data);
      setLoading(false);
    };
    fetchPopular();
  }, []);

  // Обработчик отправки поиска
  const handleSearch = (e) => {
    e.preventDefault(); 
    if (searchQuery.trim()) {
      navigate('/catalog', { state: { searchQuery: searchQuery } });
    }
  };

  return (
    <div style={{ padding: '16px' }}>
      <h1 style={{ fontSize: '24px', marginBottom: '16px' }}>Что почитать?</h1>
      
      {/* Оборачиваем input в форму для обработки нажатия Enter */}
      <form onSubmit={handleSearch} style={{ position: 'relative', marginBottom: '24px' }}>
        <Search size={18} color="#888" style={{ position: 'absolute', left: '16px', top: '14px' }} />
        <input 
          type="text" 
          placeholder="Название, автор или жанр" 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          style={{ width: '100%', padding: '12px 16px 12px 44px', borderRadius: '12px', border: '1px solid #E0E0E0', fontSize: '16px' }}
        />
      </form>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
        <h2 style={{ fontSize: '20px', margin: 0 }}>Популярное</h2>
        <Link to="/catalog" style={{ color: '#2F5FD0', textDecoration: 'none', fontSize: '14px' }}>Все</Link>
      </div>

      {loading ? (
        <div style={{ display: 'flex', justifyContent: 'center', padding: '40px' }}>
          <Loader2 size={32} className="animate-spin" color="#2F5FD0" />
        </div>
      ) : popularBooks.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '40px', color: '#666' }}>
          <p>Не удалось загрузить книги. Попробуйте обновить страницу позже.</p>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: '16px' }}>
          {popularBooks.map(book => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Home;