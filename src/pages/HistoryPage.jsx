import React from 'react';
import { SectionTitle } from '../components/SectionTitle';
import { Card } from '../components/Card';

export function HistoryPage({ state }) {
  return (
    <>
      <SectionTitle
        eyebrow="Dados"
        title="Histórico de rolagens"
        lead="Lista de todas as rolagens feitas na simulação local."
      />
      <div className="grid cards-2">
        {state.rolls.map((roll) => (
          <Card key={roll.id} title={`${roll.label} - ${roll.dice}`}>
            <p>Resultado: {roll.value}</p>
            <p>{roll.createdAt}</p>
          </Card>
        ))}
      </div>
    </>
  );
}
