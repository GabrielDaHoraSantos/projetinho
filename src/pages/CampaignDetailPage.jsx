import React from 'react';
import { SectionTitle } from '../components/SectionTitle';
import { Card } from '../components/Card';

export function CampaignDetailPage({ state }) {
  const campaign = state.campaigns[0];

  return (
    <>
      <SectionTitle
        eyebrow="RPG"
        title="Detalhe da campanha"
        lead="Página individual da campanha para demonstrar convite e participantes."
      />
      {campaign ? (
        <Card title={campaign.name}>
          <p>Código: {campaign.code}</p>
          <p>Mestre: {campaign.masterEmail}</p>
          <p>Participantes: {campaign.members.join(', ') || 'Nenhum'}</p>
        </Card>
      ) : (
        <div className="panel"><p>Nenhuma campanha cadastrada.</p></div>
      )}
    </>
  );
}
