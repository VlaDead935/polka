import { Outlet, Link, useLocation } from 'react-router-dom';
import { Home, BookOpen, Library, PlusCircle } from 'lucide-react';
import '../Layout.css';

function Layout() {
  const location = useLocation();

  const navItems = [
    { path: '/', icon: <Home size={20} />, label: 'Главная' },
    { path: '/catalog', icon: <BookOpen size={20} />, label: 'Каталог' },
    { path: '/shelf', icon: <Library size={20} />, label: 'Полка' },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', background: '#F7F7F9' }}>
      
      {/* Шапка */}
      <header className="header">
        <Link to="/" style={{ margin: 0, fontSize: '20px', color: '#2F5FD0', textDecoration: 'none', fontWeight: 'bold' }}>Полка</Link>
        
        {/* Меню для ПК */}
        <nav>
          {navItems.map((item) => (
            <Link key={item.path} to={item.path} style={{ textDecoration: 'none', color: location.pathname === item.path ? '#2F5FD0' : '#666', fontWeight: location.pathname === item.path ? 'bold' : 'normal' }}>
              {item.label}
            </Link>
          ))}
        </nav>

        <Link to="/add" style={{ color: '#2F5FD0', display: 'flex', alignItems: 'center', gap: '4px', textDecoration: 'none', background: '#ebf0fb', padding: '8px 12px', borderRadius: '8px' }}>
          <PlusCircle size={18} /> Добавить
        </Link>
      </header>

      <main style={{ flex: 1, paddingBottom: '70px' }}>
        <Outlet /> 
      </main>

      {/* Меню для мобильных */}
      <nav className="mobile-nav">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link key={item.path} to={item.path} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textDecoration: 'none', color: isActive ? '#2F5FD0' : '#888', fontSize: '12px' }}>
              {item.icon}
              {item.label}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}

export default Layout;