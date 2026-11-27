import { useParams, Link, useLocation } from 'react-router-dom';
import { useContext } from 'react';
import { ShelfContext } from '../context/ShelfContext';

function BookDetail() { // Убрали { books }
  const { id } = useParams();
  const location = useLocation();
  
  // Берем книгу из state (переданного при клике)
  const book = location.state?.book;
  
  const { toggleShelf, isOnShelf } = useContext(ShelfContext);

  if (!book) return (
    <div style={{ padding: '40px', textAlign: 'center' }}>
      <h2>Книга не найдена</h2>
      <p style={{ color: '#666', marginBottom: '16px' }}>Возможно, страница была обновлена, и данные потерялись.</p>
      <Link to="/catalog" style={{ color: '#2F5FD0' }}>← Вернуться в каталог</Link>
    </div>
  );

  const onShelf = isOnShelf(book.id);

  return (
    <div style={{ padding: '16px', maxWidth: '800px', margin: '0 auto' }}>
      <Link to="/catalog" style={{ textDecoration: 'none', color: '#2F5FD0', display: 'inline-block', marginBottom: '16px' }}>
        ← Назад в каталог
      </Link>
      
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '24px', background: '#fff', padding: '24px', borderRadius: '16px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
        <img src={book.cover} alt={book.title} style={{ width: '200px', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
        
        <div style={{ textAlign: 'center' }}>
          <h1 style={{ fontSize: '24px', marginBottom: '8px' }}>{book.title}</h1>
          <p style={{ fontSize: '18px', color: '#666', marginBottom: '16px' }}>{book.author}</p>
        </div>
        
        <div style={{ display: 'flex', gap: '16px', background: '#F7F7F9', padding: '16px', borderRadius: '12px', width: '100%', justifyContent: 'space-around' }}>
          <div style={{ textAlign: 'center' }}><strong>{book.year}</strong><br/><small style={{ color: '#888' }}>Год</small></div>
          <div style={{ textAlign: 'center' }}><strong>{book.pages}</strong><br/><small style={{ color: '#888' }}>Страниц</small></div>
          <div style={{ textAlign: 'center' }}><strong>{book.rating}</strong><br/><small style={{ color: '#888' }}>Оценка</small></div>
        </div>

        <button 
          onClick={() => toggleShelf(book)}
          style={{ 
            background: onShelf ? '#4CAF50' : '#2F5FD0', 
            color: '#fff', padding: '12px', border: 'none', borderRadius: '8px', 
            fontSize: '16px', width: '100%', cursor: 'pointer', transition: '0.3s'
          }}
        >
          {onShelf ? 'Уже на полке (Удалить)' : 'Добавить на полку'}
        </button>
      </div>
    </div>
  );
}

export default BookDetail;