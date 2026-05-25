import React from 'react';

export function Card({ title, children, className = '' }) {
  return (
    <article className={`card ${className}`.trim()}>
      <h3>{title}</h3>
      {children}
    </article>
  );
}
