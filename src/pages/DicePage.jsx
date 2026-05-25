import React from 'react';
import { SectionTitle } from '../components/SectionTitle';
import { DICE_TYPES } from '../shared/constants';
import { Card } from '../components/Card';

function rollDice(sides) {
  return Math.floor(Math.random() * sides) + 1;
}

export function DicePage({ store, state }) {
  const [label, setLabel] = React.useState('Teste');

  function handleRoll(dice) {
    const sides = Number(dice.replace('d', ''));
    const value = rollDice(sides);
    store.addRoll({ dice, value, label });
  }

  return (
    <>
      <SectionTitle
        eyebrow="Dados"
        title="Simulador de dados"
        lead="Página funcional para rolar dados RPG e registrar histórico."
      />
      <div className="panel form-panel" style={{ marginBottom: '20px' }}>
        <label>
          Nome da rolagem
          <input value={label} onChange={(event) => setLabel(event.target.value)} type="text" />
        </label>
      </div>
      <div className="grid cards-3">
        {DICE_TYPES.map((dice) => (
          <Card key={dice} title={dice.toUpperCase()}>
            <p>Botão de rolagem</p>
            <button className="btn primary" type="button" onClick={() => handleRoll(dice)}>Rolar {dice}</button>
          </Card>
        ))}
      </div>
      <section className="section">
        <div className="panel">
          <h3>Histórico</h3>
          <div className="system-list">
            {state.rolls.map((roll) => (
              <div className="system-item" key={roll.id}>
                <strong>{roll.label}</strong>
                <p>{roll.dice} = {roll.value}</p>
                <p>{roll.createdAt}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
