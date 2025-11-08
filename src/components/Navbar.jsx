import React from 'react';
import ThemeSwitcher from './ThemeSwitcher';
import TenantSelector from './TenantSelector';

export default function Navbar() {
  return (
    <header className="sticky top-0 z-20 bg-white/70 dark:bg-slate-900/70 backdrop-blur border-b border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img src="/priory-logo.png" alt="logo" className="w-8 h-8 rounded-md" />
          <h1 className="font-semibold text-lg">Priory SmartShift</h1>
        </div>
        <div className="flex items-center gap-3">
          <TenantSelector />
          <ThemeSwitcher />
        </div>
      </div>
    </header>
  );
}
