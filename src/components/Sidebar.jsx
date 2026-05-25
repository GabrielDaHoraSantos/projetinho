import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const items = [
  { to: '/', label: 'Home' },
  { to: '/login', label: 'Login' },
  { to: '/cadastro', label: 'Cadastro' },
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/personagens', label: 'Personagens' },
  { to: '/campanhas', label: 'Campanhas' },
  { to: '/dados', label: 'Dados' },
  { to: '/sistemas', label: 'Sistemas' },
  { to: '/projeto', label: 'Projeto' },
  { to: '/sobre', label: 'Sobre' },
  { to: '/ajuda', label: 'Ajuda' },
  { to: '/api', label: 'API' },
  { to: '/perfil', label: 'Perfil' },
  { to: '/historico', label: 'Histórico' },
  { to: '/configuracoes', label: 'Configurações' },
];

export function Sidebar() {
  const location = useLocation();
  const [open, setOpen] = React.useState(false);

  return (
    <aside className={`sidebar ${open ? 'open' : ''}`}>
      <button className="menu-button sidebar-toggle" type="button" onClick={() => setOpen((value) => !value)}>
        {open ? 'Fechar menu' : 'Abrir menu'}
      </button>
      <div className="sidebar-panel">
        <p className="sidebar-title">Navegação</p>
        {items.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            className={`sidebar-link ${location.pathname === item.to ? 'active' : ''}`}
            onClick={() => setOpen(false)}
          >
            {item.label}
          </Link>
        ))}
        <Link to="/personagem" className={`sidebar-link ${location.pathname === '/personagem' ? 'active' : ''}`} onClick={() => setOpen(false)}>
          Detalhe do personagem
        </Link>
        <Link to="/campanha" className={`sidebar-link ${location.pathname === '/campanha' ? 'active' : ''}`} onClick={() => setOpen(false)}>
          Detalhe da campanha
        </Link>
      </div>
    </aside>
  );
}
