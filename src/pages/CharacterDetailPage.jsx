import React from 'react';
import { SectionTitle } from '../components/SectionTitle';
import { Card } from '../components/Card';

export function CharacterDetailPage({ state }) {
  const character = state.characters[0];

  return (
    <>
      <SectionTitle
        eyebrow="RPG"
        title="Detalhe do personagem"
        lead="Página para mostrar uma ficha em formato individual."
      />
      {character ? (
        <Card title={character.name}>
          <p>Sistema: {character.system}</p>
          <p>HP: {character.hpCurrent}/{character.hpMax}</p>
          <p>Nível: {character.level}</p>
        </Card>
      ) : (
        <div className="panel"><p>Nenhum personagem cadastrado.</p></div>
      )}
    </>
  );
}
