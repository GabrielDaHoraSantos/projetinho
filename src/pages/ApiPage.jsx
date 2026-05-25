import React from 'react';
import { SectionTitle } from '../components/SectionTitle';
import { Card } from '../components/Card';

export function ApiPage() {
  return (
    <>
      <SectionTitle
        eyebrow="Técnico"
        title="API simulada"
        lead="Visão simples da API local usada no frontend para demonstrar integração."
      />
      <div className="grid cards-2">
        <Card title="Rotas principais">
          <p>POST /login</p>
          <p>POST /users</p>
          <p>GET /characters</p>
          <p>GET /campaigns</p>
        </Card>
        <Card title="Responsabilidade">
          <p>Autenticar, validar regras, armazenar dados e alimentar web e mobile.</p>
        </Card>
      </div>
      <section className="section">
        <div className="panel">
          <h3>Próximo passo real</h3>
          <p>Essa camada pode ser substituída por Spring Boot com SQL Server sem mudar o layout das telas.</p>
        </div>
      </section>
    </>
  );
}
