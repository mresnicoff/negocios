import Link from 'next/link';

export default function NavButton({ href, onClick, children }) {
  const baseStyle = {
    padding: '0.6rem 1.2rem',
    backgroundColor: '#0288d1',
    color: '#fff',
    border: 'none',
    borderRadius: '6px',
    fontWeight: '500',
    cursor: 'pointer',
    textDecoration: 'none',
    display: 'inline-block',
    boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
    transition: 'background-color 0.3s ease',
  };

  const handleMouseEnter = (e) => {
    e.target.style.backgroundColor = '#0277bd';
  };

  const handleMouseLeave = (e) => {
    e.target.style.backgroundColor = '#0288d1';
  };

  if (href) {
    return (
      <Link href={href} legacyBehavior>
        <a
          style={baseStyle}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          {children}
        </a>
      </Link>
    );
  }

  return (
    <span
      onClick={onClick}
      style={baseStyle}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {children}
    </span>
  );
}