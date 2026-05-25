import React from 'react';
import { SectionTitle } from '../components/SectionTitle';

export function LoginPage({ store, state }) {
  const [email, setEmail] = React.useState('mestre@rpg.com');
  const [password, setPassword] = React.useState('123456');
  const [message, setMessage] = React.useState('');

  function handleSubmit(event) {
    event.preventDefault();
    try {
      store.login(email, password);
      setMessage('Login realizado com sucesso.');
      window.location.hash = '#/dashboard';
    } catch (error) {
      setMessage(error.message);
    }
  }

  return (
    <section className="section narrow">
      <SectionTitle
        eyebrow="Autenticação"
        title="Login"
        lead="Página de autenticação base para o TCC, pronta para integrar com JWT no backend."
      />
      <form className="panel form-panel" onSubmit={handleSubmit}>
        <label>
          E-mail
          <input value={email} onChange={(event) => setEmail(event.target.value)} type="email" placeholder="usuario@email.com" />
        </label>
        <label>
          Senha
          <input value={password} onChange={(event) => setPassword(event.target.value)} type="password" placeholder="Digite sua senha" />
        </label>
        <button className="btn primary" type="submit">Entrar</button>
        <a className="text-link" href="#/cadastro">Não tenho conta</a>
        <a className="text-link" href="#/ajuda">Preciso de ajuda</a>
        {message ? <p className="note">{message}</p> : null}
        {state.user ? <p className="note">Usuário logado: {state.user.name}</p> : null}
      </form>
    </section>
  );
}
