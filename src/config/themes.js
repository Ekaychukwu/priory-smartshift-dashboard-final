export const themes = {
  priory: { name: 'Priory Group', primary: '#1E88E5', accent: '#26A69A', logo: '/priory-logo.png' },
  elysium: { name: 'Elysium', primary: '#2E7D32', accent: '#66BB6A', logo: '/priory-logo.png' },
  standrews: { name: "St Andrew's", primary: '#6A1B9A', accent: '#BA68C8', logo: '/priory-logo.png' }
};

export function getTenantFromHost() {
  const host = window.location.host;
  const parts = host.split('.');
  if (parts.length > 2) return parts[0].toLowerCase();
  return import.meta.env.VITE_DEFAULT_TENANT || 'priory';
}
