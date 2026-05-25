import React from 'react';
import { SectionTitle } from '../components/SectionTitle';
import { Card } from '../components/Card';

export function ProfilePage({ state }) {
  const user = state.user || { name: 'Visitante', email: '-', role: 'Sem acesso' };

  return (
    <>
      <SectionTitle
        eyebrow="Conta"
        title="Perfil"
        lead="Resumo do usuário autenticado no ambiente de demonstração."
      />
      <div className="grid cards-2">
        <Card title="Dados do usuário">
          <p>Nome: {user.name}</p>
          <p>E-mail: {user.email}</p>
          <p>Perfil: {user.role}</p>
        </Card>
        <Card title="Acesso rápido">
          <div className="cta-row">
            <a className="btn secondary" href="#/dashboard">Dashboard</a>
            <a className="btn secondary" href="#/configuracoes">Configurações</a>
          </div>
        </Card>
      </div>
    </>
  );
}
