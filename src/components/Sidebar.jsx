import React from 'react';
import { NavLink } from 'react-router-dom';

const Item = ({ to, label }) => (
  <NavLink to={to} className={({isActive}) => `block px-4 py-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 ${isActive ? 'bg-slate-100 dark:bg-slate-800 font-semibold' : ''}`}>
    {label}
  </NavLink>
);

export default function Sidebar() {
  return (
    <aside className="w-64 shrink-0 h-[calc(100vh-64px)] sticky top-16 p-3 border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
      <nav className="space-y-1">
        <Item to="/" label="Dashboard" />
        <Item to="/shifts" label="Shifts" />
        <Item to="/staff" label="Staff" />
        <Item to="/wellbeing" label="Wellbeing" />
        <Item to="/reports" label="Reports" />
      </nav>
    </aside>
  );
}
