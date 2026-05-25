import React from 'react';
import { SectionTitle } from '../components/SectionTitle';

export function RegisterPage({ store }) {
  const [name, setName] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [message, setMessage] = React.useState('');

  function handleSubmit(event) {
    event.preventDefault();
    try {
      store.register({ name, email, password });
      setMessage('Cadastro realizado com sucesso.');
      window.location.hash = '#/dashboard';
    } catch (error) {
      setMessage(error.message);
    }
  }

  return (
    <section className="section narrow">
      <SectionTitle
        eyebrow="Autenticação"
        title="Cadastro"
        lead="Página para criação de conta com foco em simplicidade e uso no celular."
      />
      <form className="panel form-panel" onSubmit={handleSubmit}>
        <label>
          Nome
          <input value={name} onChange={(event) => setName(event.target.value)} type="text" placeholder="Nome do jogador" />
        </label>
        <label>
          E-mail
          <input value={email} onChange={(event) => setEmail(event.target.value)} type="email" placeholder="usuario@email.com" />
        </label>
        <label>
          Senha
          <input value={password} onChange={(event) => setPassword(event.target.value)} type="password" placeholder="Crie uma senha" />
        </label>
        <button className="btn primary" type="submit">Criar conta</button>
        <a className="text-link" href="#/login">Já tenho conta</a>
        {message ? <p className="note">{message}</p> : null}
      </form>
    </section>
  );
}
