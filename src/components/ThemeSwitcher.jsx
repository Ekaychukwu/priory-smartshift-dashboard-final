import React, { useEffect, useState } from 'react';
export default function ThemeSwitcher() {
  const [dark, setDark] = useState(() => localStorage.getItem('theme') === 'dark');
  useEffect(() => {
    const root = document.documentElement;
    if (dark) { root.classList.add('dark'); localStorage.setItem('theme','dark'); }
    else { root.classList.remove('dark'); localStorage.setItem('theme','light'); }
  }, [dark]);
  return (
    <button onClick={()=>setDark(d=>!d)} className="btn" aria-label="Toggle dark mode">
      {dark ? '🌙 Dark' : '☀️ Light'}
    </button>
  );
}
