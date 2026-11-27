import { useContext } from 'react';
import { ShelfContext } from '../context/ShelfContext';
import BookCard from '../components/BookCard';
import { Library } from 'lucide-react';

function Shelf() {
  const { shelfBooks } = useContext(ShelfContext);

  return (
    <div style={{ padding: '16px' }}>
      <h1 style={{ fontSize: '24px', marginBottom: '16px' }}>Моя полка</h1>
      
      {shelfBooks.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '60px 20px', color: '#666' }}>
          <Library size={48} color="#ccc" style={{ margin: '0 auto 16px' }} />
          <p>Здесь пока пусто.</p>
          <p style={{ fontSize: '14px' }}>Добавляйте книги из каталога, чтобы они появились здесь.</p>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: '16px' }}>
          {shelfBooks.map(book => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Shelf;