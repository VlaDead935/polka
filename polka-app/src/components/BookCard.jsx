import { Link } from 'react-router-dom';

function BookCard({ book }) {
  return (
    <div style={{ 
      background: '#fff', 
      borderRadius: '12px', 
      padding: '12px', 
      display: 'flex', 
      flexDirection: 'column',
      boxShadow: '0 2px 8px rgba(0,0,0,0.05)'
    }}>
      {/* ВОТ ЗДЕСЬ ДОБАВЛЕН state={{ book }} */}
      <Link to={`/book/${book.id}`} state={{ book }} style={{ textDecoration: 'none', color: 'inherit' }}>
        <img 
          src={book.cover} 
          alt={book.title} 
          style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '8px', marginBottom: '12px' }} 
        />
        <h3 style={{ fontSize: '14px', margin: '0 0 4px 0', lineHeight: '1.3' }}>{book.title}</h3>
        <p style={{ fontSize: '12px', color: '#666', margin: '0 0 8px 0' }}>{book.author}</p>
      </Link>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto', fontSize: '12px', color: '#888' }}>
        <span>{book.year} • {book.pages} стр.</span>
        <span style={{ color: '#000', fontWeight: '500' }}>⭐ {book.rating}</span>
      </div>
    </div>
  );
}

export default BookCard;