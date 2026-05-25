import React from 'react';
import { SectionTitle } from '../components/SectionTitle';
import { Card } from '../components/Card';

export function ProjectPage() {
  return (
    <>
      <SectionTitle
        eyebrow="TCC"
        title="Projeto e arquitetura"
        lead="Página com resumo técnico para apresentação, documentação e defesa do trabalho."
      />
      <div className="grid cards-2">
        <Card title="Stack">
          <p>ReactJS + Vite</p>
          <p>React Native + Expo</p>
          <p>Spring Boot</p>
          <p>SQL Server</p>
        </Card>
        <Card title="Estratégia">
          <p>MVP primeiro, arquitetura simples, interface responsiva e foco em viabilidade escolar.</p>
        </Card>
      </div>
      <section className="section">
        <div className="panel">
          <h3>Fluxo técnico</h3>
          <p>Web e mobile consomem a mesma API, e a API centraliza regras, autenticação e acesso ao banco.</p>
        </div>
      </section>
    </>
  );
}
