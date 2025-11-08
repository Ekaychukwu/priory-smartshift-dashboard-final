import React, { useEffect, useState } from 'react';
import { themes, getTenantFromHost } from '../config/themes';

export default function TenantSelector() {
  const [tenant, setTenant] = useState(() => localStorage.getItem('tenant') || getTenantFromHost());
  useEffect(() => {
    localStorage.setItem('tenant', tenant);
    const theme = themes[tenant] || themes['priory'];
    const styleEl = document.getElementById('tenant-style') || Object.assign(document.createElement('style'), { id: 'tenant-style' });
    styleEl.innerHTML = `:root{--color-primary:${theme.primary};--color-accent:${theme.accent}}`;
    document.head.appendChild(styleEl);
  }, [tenant]);
  return (
    <select value={tenant} onChange={e=>setTenant(e.target.value)} className="btn">
      {Object.entries(themes).map(([key, t]) => <option key={key} value={key}>{t.name}</option>)}
    </select>
  );
}
