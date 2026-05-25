export function getCurrentPage() {
  const hash = window.location.hash.replace('#', '').trim().toLowerCase();
  if (!hash) return 'home';
  return hash;
}
