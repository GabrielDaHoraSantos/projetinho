import React from 'react';
import { SectionTitle } from '../components/SectionTitle';
import { SYSTEMS } from '../shared/constants';
import { Card } from '../components/Card';

export function SystemsPage() {
  return (
    <>
      <SectionTitle
        eyebrow="Configuração"
        title="Sistemas de RPG"
        lead="Área para exibir os sistemas suportados e orientar a escolha do jogador."
      />
      <div className="grid cards-3">
        {SYSTEMS.map((system) => (
          <Card key={system.name} title={system.name}>
            <p>{system.desc}</p>
          </Card>
        ))}
      </div>
      <section className="section">
        <div className="panel">
          <h3>Objetivo da página</h3>
          <p>Servir como catálogo de sistemas, facilitando a criação de personagens e campanhas.</p>
        </div>
      </section>
    </>
  );
}
