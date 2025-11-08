import React, { useEffect, useState } from 'react';
import { fetchShifts } from '../utils/api';
import { getTenantFromHost } from '../config/themes';

export default function Shifts() {
  const [rows, setRows] = useState([]);
  const org = localStorage.getItem('tenant') || getTenantFromHost();
  useEffect(() => { fetchShifts(org).then(setRows).catch(()=>setRows([])); }, [org]);
  return (
    <div className="card">
      <h2 className="font-semibold text-lg mb-3">Shifts</h2>
      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead><tr className="text-left text-slate-500">
            <th className="py-2 pr-4">Shift Ref</th>
            <th className="py-2 pr-4">Ward</th>
            <th className="py-2 pr-4">Role</th>
            <th className="py-2 pr-4">Date</th>
            <th className="py-2 pr-4">Status</th>
          </tr></thead>
          <tbody>
          {rows.map((r,i)=> (
            <tr key={i} className="border-t border-slate-100 dark:border-slate-800">
              <td className="py-2 pr-4">{r.shift_ref || r.Shift_Ref_Formular || '-'}</td>
              <td className="py-2 pr-4">{r.ward || '-'}</td>
              <td className="py-2 pr-4">{r.role_required || '-'}</td>
              <td className="py-2 pr-4">{r.shift_date ? new Date(r.shift_date).toLocaleDateString() : '-'}</td>
              <td className="py-2 pr-4">{r.status || '-'}</td>
            </tr>
          ))}
          {!rows.length && <tr><td colSpan="5" className="py-4 text-slate-400">No shifts found.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
