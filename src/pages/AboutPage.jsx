import React from 'react';
import { SectionTitle } from '../components/SectionTitle';
import { Card } from '../components/Card';

export function AboutPage() {
  return (
    <>
      <SectionTitle
        eyebrow="Institucional"
        title="Sobre o RPG Nexus"
        lead="Página para explicar o propósito do sistema e reforçar a apresentação do TCC."
      />
      <div className="grid cards-2">
        <Card title="Objetivo">
          <p>Organizar mesas de RPG com simplicidade, acessibilidade e foco em uso pelo celular.</p>
        </Card>
        <Card title="Público-alvo">
          <p>Estudantes, mestres de campanha e grupos iniciantes que querem centralizar sua mesa.</p>
        </Card>
      </div>
      <section className="section">
        <div className="panel">
          <h3>Links rápidos</h3>
          <div className="cta-row">
            <a className="btn secondary" href="#/login">Login</a>
            <a className="btn secondary" href="#/ajuda">Ajuda</a>
            <a className="btn secondary" href="#/api">API</a>
          </div>
        </div>
      </section>
    </>
  );
}
