import React from 'react';
import { NavBar } from './NavBar';

export function SiteLayout({ pageTitle, children }) {
  return (
    <div className="page">
      <header className="hero">
        <NavBar pageTitle={pageTitle} />
      </header>
      <main>{children}</main>
    </div>
  );
}
