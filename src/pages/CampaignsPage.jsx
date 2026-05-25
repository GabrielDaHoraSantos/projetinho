import React from 'react';
import { SectionTitle } from '../components/SectionTitle';
import { Card } from '../components/Card';

export function CampaignsPage({ store, state }) {
  const [name, setName] = React.useState('');
  const [code, setCode] = React.useState('');
  const [characterName, setCharacterName] = React.useState(state.characters[0]?.name || '');
  const [message, setMessage] = React.useState('');

  function createCampaign(event) {
    event.preventDefault();
    const generatedCode = `RPG-${Math.floor(1000 + Math.random() * 9000)}`;
    store.addCampaign({
      name,
      code: generatedCode,
      masterEmail: state.user?.email || 'mestre@rpg.com',
      members: [],
    });
    setMessage(`Campanha criada com o código ${generatedCode}.`);
    setName('');
  }

  function joinCampaign(event) {
    event.preventDefault();
    try {
      store.joinCampaign(code, characterName);
      setMessage('Personagem vinculado à campanha.');
    } catch (error) {
      setMessage(error.message);
    }
  }

  return (
    <>
      <SectionTitle
        eyebrow="RPG"
        title="Campanhas"
        lead="O mestre cria campanhas e compartilha um código de convite com os jogadores."
      />
      <div className="grid cards-2">
        <div className="panel form-panel">
          <h3>Criar campanha</h3>
          <form className="form-panel" onSubmit={createCampaign}>
            <label>
              Nome da campanha
              <input value={name} onChange={(event) => setName(event.target.value)} type="text" />
            </label>
            <button className="btn primary" type="submit">Gerar convite</button>
          </form>
        </div>

        <div className="panel form-panel">
          <h3>Entrar em campanha</h3>
          <form className="form-panel" onSubmit={joinCampaign}>
            <label>
              Código de convite
              <input value={code} onChange={(event) => setCode(event.target.value.toUpperCase())} type="text" placeholder="RPG-4821" />
            </label>
            <label>
              Personagem
              <select value={characterName} onChange={(event) => setCharacterName(event.target.value)}>
                {state.characters.map((character) => (
                  <option key={character.id} value={character.name}>{character.name}</option>
                ))}
              </select>
            </label>
            <button className="btn primary" type="submit">Entrar</button>
          </form>
        </div>
      </div>

      {message ? (
        <section className="section">
          <div className="panel">
            <p className="note">{message}</p>
          </div>
        </section>
      ) : null}

      <section className="section">
        <h2>Campanhas salvas</h2>
        <div className="grid cards-2">
          {state.campaigns.map((campaign) => (
            <Card key={campaign.id} title={campaign.name}>
              <p>Código: {campaign.code}</p>
              <p>Participantes: {campaign.members.join(', ') || 'Nenhum'}</p>
            </Card>
          ))}
        </div>
      </section>
    </>
  );
}
