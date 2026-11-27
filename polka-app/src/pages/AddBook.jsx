import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function AddBook({ addBook }) {
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    title: '', author: '', year: '', pages: '', genre: 'Фэнтези'
  });
  
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) setErrors({ ...errors, [name]: null });
  };

  const validate = () => {
    let newErrors = {};
    if (!formData.title.trim()) newErrors.title = 'Укажите название';
    if (!formData.author.trim()) newErrors.author = 'Укажите автора';
    if (!formData.year) newErrors.year = 'Укажите год';
    if (!formData.pages) newErrors.pages = 'Укажите страницы';
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
    } else {
      const newBook = {
        id: Date.now(),
        title: formData.title,
        author: formData.author,
        year: Number(formData.year),
        pages: Number(formData.pages),
        genre: formData.genre,
        rating: 0,
        cover: 'https://via.placeholder.com/150x200?text=No+Cover'
      };
      
      addBook(newBook);
      navigate('/catalog');
    }
  };

  return (
    <div style={{ padding: '16px', maxWidth: '600px', margin: '0 auto' }}>
      <h1 style={{ fontSize: '24px', marginBottom: '24px' }}>Новая книга</h1>
      
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        
        <div>
          <label style={{ display: 'block', marginBottom: '4px', fontSize: '14px' }}>Название</label>
          <input 
            name="title" value={formData.title} onChange={handleChange}
            style={{ width: '100%', padding: '10px', borderRadius: '8px', border: errors.title ? '1px solid red' : '1px solid #ccc' }}
          />
          {errors.title && <span style={{ color: 'red', fontSize: '12px' }}>{errors.title}</span>}
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '4px', fontSize: '14px' }}>Автор</label>
          <input 
            name="author" value={formData.author} onChange={handleChange}
            style={{ width: '100%', padding: '10px', borderRadius: '8px', border: errors.author ? '1px solid red' : '1px solid #ccc' }}
          />
          {errors.author && <span style={{ color: 'red', fontSize: '12px' }}>{errors.author}</span>}
        </div>

        <div style={{ display: 'flex', gap: '16px' }}>
          <div style={{ flex: 1 }}>
            <label style={{ display: 'block', marginBottom: '4px', fontSize: '14px' }}>Год</label>
            <input 
              name="year" type="number" value={formData.year} onChange={handleChange}
              style={{ width: '100%', padding: '10px', borderRadius: '8px', border: errors.year ? '1px solid red' : '1px solid #ccc' }}
            />
            {errors.year && <span style={{ color: 'red', fontSize: '12px' }}>{errors.year}</span>}
          </div>
          <div style={{ flex: 1 }}>
            <label style={{ display: 'block', marginBottom: '4px', fontSize: '14px' }}>Страниц</label>
            <input 
              name="pages" type="number" value={formData.pages} onChange={handleChange}
              style={{ width: '100%', padding: '10px', borderRadius: '8px', border: errors.pages ? '1px solid red' : '1px solid #ccc' }}
            />
            {errors.pages && <span style={{ color: 'red', fontSize: '12px' }}>{errors.pages}</span>}
          </div>
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '4px', fontSize: '14px' }}>Жанр</label>
          <select 
            name="genre" value={formData.genre} onChange={handleChange}
            style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #ccc' }}
          >
            <option value="Фэнтези">Фэнтези</option>
            <option value="Классика">Классика</option>
            <option value="Фантастика">Фантастика</option>
            <option value="Детектив">Детектив</option>
          </select>
        </div>

        <button type="submit" style={{ background: '#2F5FD0', color: '#fff', padding: '12px', border: 'none', borderRadius: '8px', fontSize: '16px', cursor: 'pointer', marginTop: '16px' }}>
          Опубликовать
        </button>
      </form>
    </div>
  );
}

export default AddBook;