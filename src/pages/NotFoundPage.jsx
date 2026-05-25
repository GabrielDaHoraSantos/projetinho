import React from 'react';
import { SectionTitle } from '../components/SectionTitle';

export function NotFoundPage() {
  return (
    <section className="section narrow">
      <SectionTitle
        eyebrow="Erro"
        title="Página não encontrada"
        lead="Use a navegação acima para acessar as páginas do projeto."
      />
      <a className="btn primary" href="#home">Voltar para a home</a>
    </section>
  );
}
