import { Link } from 'react-router-dom';

function BookList({ book }) {
  return (
    <Link to={`/book/${book.id}`} state={{ book }} style={{ textDecoration: 'none', color: 'inherit', display: 'block', marginBottom: '12px' }}>
      <div style={{ display: 'flex', gap: '16px', background: '#fff', padding: '12px', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)', alignItems: 'center' }}>
        <img src={book.cover} alt={book.title} style={{ width: '60px', height: '90px', objectFit: 'cover', borderRadius: '6px' }} />
        <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
          <h3 style={{ fontSize: '16px', margin: '0 0 4px 0' }}>{book.title}</h3>
          <p style={{ fontSize: '14px', color: '#666', margin: '0 0 8px 0' }}>{book.author}</p>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: '#888' }}>
            <span>{book.year} • {book.pages} стр.</span>
            <span style={{ color: '#000', fontWeight: '500' }}>⭐ {book.rating}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}

export default BookList;