import React, { useEffect, useState } from 'react';
import SummaryCard from '../components/SummaryCard';
import { fetchMonthlySummary } from '../utils/api';
import { getTenantFromHost } from '../config/themes';

export default function Dashboard() {
  const [summary, setSummary] = useState({ total_hours: 0, total_cost: 0, overtime_hours: 0, avg_wellbeing: 0 });
  const org = localStorage.getItem('tenant') || getTenantFromHost();
  useEffect(() => { fetchMonthlySummary(org).then(setSummary).catch(()=>{}); }, [org]);
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <SummaryCard title="Total Hours (Month)" value={summary.total_hours ?? 0} hint="Approved hours" />
      <SummaryCard title="Overtime (Month)" value={summary.overtime_hours ?? 0} hint="Above contracted" />
      <SummaryCard title="Total Cost (£)" value={summary.total_cost ?? 0} hint="Payroll period" />
      <SummaryCard title="Avg Wellbeing" value={summary.avg_wellbeing ?? 0} hint="AI summaries" />
    </div>
  );
}
