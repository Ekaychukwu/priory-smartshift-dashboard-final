import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import Dashboard from './pages/Dashboard'
import Shifts from './pages/Shifts'
import Staff from './pages/Staff'
import Wellbeing from './pages/Wellbeing'
import Reports from './pages/Reports'

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-950 dark:text-slate-100">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 py-6 flex gap-6">
        <Sidebar />
        <main className="flex-1 space-y-6">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/shifts" element={<Shifts />} />
            <Route path="/staff" element={<Staff />} />
            <Route path="/wellbeing" element={<Wellbeing />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="*" element={<div className='card'>Not Found</div>} />
          </Routes>
          <footer className="text-xs text-slate-400 pb-8">
            Priory SmartShift • Themeable • Dark Mode • {new Date().getFullYear()}
          </footer>
        </main>
      </div>
    </div>
  )
}
