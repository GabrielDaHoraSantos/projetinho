import React from 'react';
import { FEATURES, ROADMAP } from '../shared/constants';
import { SectionTitle } from '../components/SectionTitle';
import { Card } from '../components/Card';

export function HomePage() {
  return (
    <>
      <section className="hero-grid">
        <div className="hero-copy">
          <SectionTitle
            eyebrow="Mobile-first · React · Spring Boot · SQL Server"
            title="Organize campanhas, personagens e dados de RPG em um só lugar."
            lead="Uma solução simples e viável para ensino técnico, com versão web, mobile e API compartilhada, pensada para funcionar bem no celular e no computador."
          />
          <div className="cta-row">
            <a className="btn primary" href="#/dashboard">Entrar no sistema</a>
            <a className="btn secondary" href="#/projeto">Ver planejamento</a>
          </div>
        </div>

        <aside className="hero-card">
          <div className="card-header">
            <span>Resumo do MVP</span>
            <span className="status">Pronto para evoluir</span>
          </div>
          <ul className="checklist">
            {FEATURES.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </aside>
      </section>

      <section className="section">
        <h2>Definição do negócio</h2>
        <div className="grid cards-3">
          <Card title="Problema">
            <p>Grupos de RPG usam ferramentas separadas e perdem tempo organizando fichas, campanhas e rolagens.</p>
          </Card>
          <Card title="Solução">
            <p>Um sistema centralizado para cadastro, personagens, campanhas, dados e acesso por convite.</p>
          </Card>
          <Card title="Diferencial">
            <p>Design simples, responsivo, fácil de aprender e viável para desenvolvimento com poucos recursos.</p>
          </Card>
        </div>
      </section>

      <section className="section">
        <h2>Fluxo principal</h2>
        <div className="grid cards-2">
          <Card title="Acesso rápido">
            <p>Usuário faz login, entra no painel e navega entre personagens, campanhas e rolagem de dados.</p>
          </Card>
          <Card title="MVP orientado por entrega">
            <ul className="checklist compact">
              {ROADMAP.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Card>
        </div>
      </section>

      <section className="section">
        <h2>Acesso rápido às páginas</h2>
        <div className="grid cards-3">
          <Card title="Conta">
            <p><a className="text-link" href="#/login">Ir para login</a></p>
            <p><a className="text-link" href="#/cadastro">Ir para cadastro</a></p>
          </Card>
          <Card title="Uso do sistema">
            <p><a className="text-link" href="#/dashboard">Abrir dashboard</a></p>
            <p><a className="text-link" href="#/campanhas">Gerenciar campanhas</a></p>
            <p><a className="text-link" href="#/personagens">Ver personagens</a></p>
          </Card>
          <Card title="Ferramentas">
            <p><a className="text-link" href="#/dados">Simular dados</a></p>
            <p><a className="text-link" href="#/sistemas">Ver sistemas RPG</a></p>
            <p><a className="text-link" href="#/api">Ver API</a></p>
          </Card>
        </div>
      </section>

      <section className="section">
        <h2>Mais páginas</h2>
        <div className="grid cards-3">
          <Card title="Institucional">
            <p><a className="text-link" href="#/sobre">Sobre o projeto</a></p>
            <p><a className="text-link" href="#/ajuda">Ajuda e uso</a></p>
          </Card>
          <Card title="Conta">
            <p><a className="text-link" href="#/perfil">Perfil</a></p>
            <p><a className="text-link" href="#/configuracoes">Configurações</a></p>
          </Card>
          <Card title="Detalhes">
            <p><a className="text-link" href="#/personagem">Detalhe do personagem</a></p>
            <p><a className="text-link" href="#/campanha">Detalhe da campanha</a></p>
            <p><a className="text-link" href="#/historico">Histórico de dados</a></p>
          </Card>
        </div>
      </section>
    </>
  );
}
