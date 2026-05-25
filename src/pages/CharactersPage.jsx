import React from 'react';
import { SectionTitle } from '../components/SectionTitle';
import { Card } from '../components/Card';
import { SYSTEMS } from '../shared/constants';

export function CharactersPage({ store, state }) {
  const [name, setName] = React.useState('');
  const [system, setSystem] = React.useState(SYSTEMS[0].name);
  const [hpCurrent, setHpCurrent] = React.useState(10);
  const [hpMax, setHpMax] = React.useState(10);
  const [level, setLevel] = React.useState(1);
  const [message, setMessage] = React.useState('');

  function handleSubmit(event) {
    event.preventDefault();
    if (!name.trim()) {
      setMessage('Informe o nome do personagem.');
      return;
    }
    store.addCharacter({
      name,
      system,
      hpCurrent: Number(hpCurrent),
      hpMax: Number(hpMax),
      level: Number(level),
      ownerEmail: state.user?.email || 'mestre@rpg.com',
    });
    setName('');
    setMessage('Personagem criado com sucesso.');
  }

  return (
    <>
      <SectionTitle
        eyebrow="RPG"
        title="Personagens"
        lead="Lista visual de fichas com dados básicos para demonstrar criação e edição."
      />
      <div className="grid cards-2">
        <div className="panel form-panel">
          <h3>Novo personagem</h3>
          <form className="form-panel" onSubmit={handleSubmit}>
            <label>
              Nome
              <input value={name} onChange={(event) => setName(event.target.value)} type="text" />
            </label>
            <label>
              Sistema
              <select value={system} onChange={(event) => setSystem(event.target.value)}>
                {SYSTEMS.map((item) => (
                  <option key={item.name} value={item.name}>{item.name}</option>
                ))}
              </select>
            </label>
            <label>
              HP atual
              <input value={hpCurrent} onChange={(event) => setHpCurrent(event.target.value)} type="number" />
            </label>
            <label>
              HP máximo
              <input value={hpMax} onChange={(event) => setHpMax(event.target.value)} type="number" />
            </label>
            <label>
              Nível
              <input value={level} onChange={(event) => setLevel(event.target.value)} type="number" />
            </label>
            <button className="btn primary" type="submit">Salvar personagem</button>
          </form>
          {message ? <p className="note">{message}</p> : null}
        </div>

        <div className="panel">
          <h3>Fichas salvas</h3>
          <div className="system-list">
            {state.characters.map((character) => (
              <Card key={character.id} title={character.name}>
                <p>Sistema: {character.system}</p>
                <p>HP: {character.hpCurrent}/{character.hpMax}</p>
                <p>Nível: {character.level}</p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
