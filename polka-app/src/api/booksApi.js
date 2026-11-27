export const searchBooks = async (query) => {
  if (!query.trim()) return [];

  try {
    const url = `https://openlibrary.org/search.json?q=${encodeURIComponent(query)}&limit=20`;
    const response = await fetch(url);
    if (!response.ok) throw new Error('Ошибка при загрузке данных с сервера');
    
    const data = await response.json();
    
    
    const badWords = ['фанфик', 'фикбук', 'сборник', 'стихи', 'рассказы'];
    const cleanBooks = data.docs.filter(doc => {
      const title = (doc.title || '').toLowerCase();
      return !badWords.some(word => title.includes(word));
    });

    return cleanBooks.slice(0, 12).map(doc => ({
      id: doc.key.replace('/works/', ''), 
      title: doc.title,
      author: doc.author_name ? doc.author_name[0] : 'Автор неизвестен',
      year: doc.first_publish_year || '—',
      pages: doc.number_of_pages_median || '—',
      genre: doc.subject ? doc.subject[0] : 'Разное',
      rating: doc.ratings_average ? doc.ratings_average.toFixed(1) : (Math.random() * (4.9 - 3.5) + 3.5).toFixed(1),
      cover: doc.cover_i 
        ? `https://covers.openlibrary.org/b/id/${doc.cover_i}-M.jpg` 
        : 'https://via.placeholder.com/150x200?text=No+Cover'
    }));
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
};

export const getPopularBooks = async () => {
  try {
    const queries = ['Пушкин', 'Достоевский', 'Толстой', 'Булгаков'];
    let allBooks = [];

    for (const q of queries) {
      const response = await fetch(`https://openlibrary.org/search.json?q=${encodeURIComponent(q)}&limit=3`);
      
      if (response.ok) {
        const data = await response.json();
        
        const mappedBooks = data.docs.map(doc => ({
          id: doc.key.replace('/works/', ''),
          title: doc.title,
          author: doc.author_name ? doc.author_name[0] : 'Автор неизвестен',
          year: doc.first_publish_year || '—',
          pages: doc.number_of_pages_median || '—',
          genre: 'Классика',
          rating: doc.ratings_average ? doc.ratings_average.toFixed(1) : (Math.random() * (4.9 - 3.5) + 3.5).toFixed(1),
          cover: doc.cover_i 
            ? `https://covers.openlibrary.org/b/id/${doc.cover_i}-M.jpg` 
            : 'https://via.placeholder.com/150x200?text=No+Cover'
        }));
        
        allBooks = [...allBooks, ...mappedBooks];
      }
    }

    return allBooks.sort(() => 0.5 - Math.random()).slice(0, 8);
  } catch (error) {
    console.error('API Error:', error);
    return [];
  }
};