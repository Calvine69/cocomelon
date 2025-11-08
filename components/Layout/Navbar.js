// components/Layout/Navbar.js
import Link from 'next/link';

const Navbar = () => {
  const navItems = [
    { name: 'Landing page', href: '/' },
    { name: 'Article/Contact', href: '/contact' },
  ];

  return (
    <nav 
      className="bg-primary" 
      style={{ 
        padding: '1rem 0', 
        position: 'sticky', 
        top: 0, 
        zIndex: 10,
        boxShadow: '0 2px 5px rgba(0, 0, 0, 0.2)' 
      }}
    > 
      <div 
        className="container" 
        style={{ 
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}
      >
        {/* LOGO */}
        <Link 
          href="/" 
          style={{ 
            fontSize: '1.25rem', 
            fontWeight: 'bold', 
            color: 'white', 
            letterSpacing: '0.1em' 
          }}
        >
          DHARMAYANA
        </Link>
        
        {/* NAVIGASI UTAMA */}
        <div style={{ display: 'flex', gap: '2rem' }}>
          {navItems.map((item) => (
            <Link 
              key={item.name} 
              href={item.href} 
              style={{ 
                color: 'white', 
                textDecoration: 'none',
                fontWeight: '500'
              }}
            >
              {item.name}
            </Link>
          ))}
        </div>
        
        {/* LOGIN BUTTON */}
        <Link 
          href="/login" 
          style={{ 
            backgroundColor: '#ffffff', 
            color: '#1e3a8a', 
            padding: '0.4rem 1rem',
            borderRadius: '6px',
            fontWeight: '600',
            fontSize: '0.875rem',
            textDecoration: 'none',
            transition: 'background-color 0.3s ease, color 0.3s ease'
          }}
          onMouseEnter={(e) => {
            e.target.style.backgroundColor = '#1e3a8a';
            e.target.style.color = 'white';
          }}
          onMouseLeave={(e) => {
            e.target.style.backgroundColor = '#ffffff';
            e.target.style.color = '#1e3a8a';
          }}
        >
          Login
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
