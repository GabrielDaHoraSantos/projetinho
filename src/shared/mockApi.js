const STORAGE_KEY = 'rpg-nexus-state';

const defaultState = {
  user: null,
  users: [
    { id: 1, name: 'Mestre Demo', email: 'mestre@rpg.com', password: '123456', role: 'MESTRE' },
  ],
  characters: [
    { id: 1, name: 'Aldor', system: 'D&D', hpCurrent: 18, hpMax: 20, level: 3, ownerEmail: 'mestre@rpg.com' },
    { id: 2, name: 'Mika', system: 'Ordem Paranormal', hpCurrent: 14, hpMax: 16, level: 2, ownerEmail: 'mestre@rpg.com' },
  ],
  campaigns: [
    {
      id: 1,
      name: 'Crônicas do Vazio',
      code: 'RPG-4821',
      masterEmail: 'mestre@rpg.com',
      members: ['Aldor', 'Mika'],
    },
  ],
  rolls: [
    { id: 1, dice: 'd20', value: 17, label: 'Ataque', createdAt: new Date().toLocaleString('pt-BR') },
  ],
};

function loadState() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return defaultState;
  try {
    return { ...defaultState, ...JSON.parse(raw) };
  } catch {
    return defaultState;
  }
}

function saveState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function createStore() {
  let state = loadState();
  const listeners = new Set();

  function emit() {
    saveState(state);
    listeners.forEach((listener) => listener(state));
  }

  return {
    getState() {
      return state;
    },
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    login(email, password) {
      const user = state.users.find((item) => item.email === email && item.password === password);
      if (!user) throw new Error('E-mail ou senha inválidos.');
      state = { ...state, user };
      emit();
      return user;
    },
    register({ name, email, password }) {
      if (state.users.some((item) => item.email === email)) {
        throw new Error('Já existe um usuário com esse e-mail.');
      }
      const user = { id: Date.now(), name, email, password, role: 'JOGADOR' };
      state = { ...state, users: [...state.users, user], user };
      emit();
      return user;
    },
    logout() {
      state = { ...state, user: null };
      emit();
    },
    addCharacter(character) {
      const next = { ...character, id: Date.now() };
      state = { ...state, characters: [next, ...state.characters] };
      emit();
      return next;
    },
    updateCharacter(id, updates) {
      state = {
        ...state,
        characters: state.characters.map((item) => (item.id === id ? { ...item, ...updates } : item)),
      };
      emit();
    },
    addCampaign(campaign) {
      const next = { ...campaign, id: Date.now() };
      state = { ...state, campaigns: [next, ...state.campaigns] };
      emit();
      return next;
    },
    joinCampaign(code, characterName) {
      const campaign = state.campaigns.find((item) => item.code === code);
      if (!campaign) throw new Error('Código de convite inválido.');
      const members = Array.from(new Set([...campaign.members, characterName]));
      state = {
        ...state,
        campaigns: state.campaigns.map((item) => (item.code === code ? { ...item, members } : item)),
      };
      emit();
      return campaign;
    },
    addRoll(roll) {
      const next = { ...roll, id: Date.now(), createdAt: new Date().toLocaleString('pt-BR') };
      state = { ...state, rolls: [next, ...state.rolls] };
      emit();
      return next;
    },
  };
}
