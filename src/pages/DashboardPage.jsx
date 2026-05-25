import React from 'react';
import { SectionTitle } from '../components/SectionTitle';
import { Card } from '../components/Card';

export function DashboardPage({ store, state }) {
  return (
    <>
      <SectionTitle
        eyebrow="Painel"
        title="Dashboard"
        lead="Resumo do usuário com acesso direto às funções mais importantes."
      />
      <div className="grid cards-3">
        <Card title="Personagens">
          <p>{state.characters.length} personagens cadastrados</p>
          <a className="text-link" href="#/personagens">Abrir área</a>
        </Card>
        <Card title="Campanhas">
          <p>{state.campaigns.length} campanha(s) ativa(s)</p>
          <a className="text-link" href="#/campanhas">Gerenciar campanha</a>
        </Card>
        <Card title="Dados">
          <p>{state.rolls.length} rolagem(ens) registradas</p>
          <a className="text-link" href="#/dados">Abrir simulador</a>
        </Card>
      </div>
      <section className="section">
        <div className="panel">
          <h3>Resumo do projeto</h3>
          <p>O dashboard centraliza a navegação e mostra dados reais da store local.</p>
          {state.user ? <p className="note">Logado como: {state.user.name}</p> : <p className="note">Nenhum usuário autenticado no momento.</p>}
        </div>
      </section>
      <section className="section">
        <div className="panel">
          <h3>Ações rápidas</h3>
          <div className="cta-row">
            <button className="btn secondary" type="button" onClick={() => store.logout()}>Sair da conta</button>
            <a className="btn secondary" href="#/login">Ir para login</a>
            <a className="btn secondary" href="#/perfil">Perfil</a>
            <a className="btn secondary" href="#/ajuda">Ajuda</a>
          </div>
        </div>
      </section>
    </>
  );
}
