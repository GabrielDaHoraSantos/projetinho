import React from 'react';
import { SectionTitle } from '../components/SectionTitle';
import { Card } from '../components/Card';

export function HelpPage() {
  return (
    <>
      <SectionTitle
        eyebrow="Suporte"
        title="Ajuda e uso"
        lead="Página simples com orientações para usar o sistema na demonstração."
      />
      <div className="grid cards-2">
        <Card title="Como começar">
          <p>Entre no login, acesse o dashboard e use os botões de personagens, campanhas e dados.</p>
        </Card>
        <Card title="Plano offline">
          <p>Se a internet falhar, mostre a navegação, os dados gravados e as capturas de tela do projeto.</p>
        </Card>
      </div>
      <section className="section">
        <div className="panel">
          <h3>Páginas úteis</h3>
          <div className="cta-row">
            <a className="btn secondary" href="#/dashboard">Dashboard</a>
            <a className="btn secondary" href="#/personagens">Personagens</a>
            <a className="btn secondary" href="#/campanhas">Campanhas</a>
          </div>
        </div>
      </section>
    </>
  );
}
