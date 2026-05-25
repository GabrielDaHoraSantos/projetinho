import React from 'react';
import { SectionTitle } from '../components/SectionTitle';
import { Card } from '../components/Card';

export function SettingsPage() {
  return (
    <>
      <SectionTitle
        eyebrow="Conta"
        title="Configurações"
        lead="Página de apoio para organizar preferências do projeto."
      />
      <div className="grid cards-2">
        <Card title="Tema">
          <p>Layout já preparado para mobile-first e contraste forte.</p>
        </Card>
        <Card title="Conexão">
          <p>Frontend pronto para trocar a store local por uma API Spring Boot.</p>
        </Card>
      </div>
    </>
  );
}
