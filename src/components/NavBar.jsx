import React from 'react';

export function NavBar({ navItems, pageTitle }) {
  const [menuOpen, setMenuOpen] = React.useState(false);

  return (
    <>
      <div className="topbar">
        <div className="brand">
          <span className="brand-mark">RN</span>
          <div>
            <strong>{pageTitle}</strong>
            <span>Sistema de RPG multiplataforma</span>
          </div>
        </div>
        <button className="menu-button" type="button" onClick={() => setMenuOpen((value) => !value)}>
          {menuOpen ? 'Fechar' : 'Menu'}
        </button>
      </div>
      <nav className={`nav-row ${menuOpen ? 'open' : ''}`} aria-label="Navegação principal">
        {navItems.map((item) => (
          <a key={item.href} className="nav-link" href={item.href} onClick={() => setMenuOpen(false)}>
            {item.label}
          </a>
        ))}
        <a className="pill" href="#/projeto" onClick={() => setMenuOpen(false)}>
          Projeto TCC
        </a>
      </nav>
    </>
  );
}
