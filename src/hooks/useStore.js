import { useEffect, useState } from 'react';

export function useStore(store) {
  const [state, setState] = useState(store.getState());

  useEffect(() => store.subscribe(setState), [store]);

  return state;
}
