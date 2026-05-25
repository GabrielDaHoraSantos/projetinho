import React from 'react';

export function SectionTitle({ eyebrow, title, lead }) {
  return (
    <div className="section-heading">
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <h1 className={title.length > 40 ? 'title large' : 'title'}>{title}</h1>
      {lead ? <p className="lead">{lead}</p> : null}
    </div>
  );
}
