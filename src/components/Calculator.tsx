'use client';
import { useState } from 'react';

export default function Calculator() {
  const [pros, setPros] = useState(1);
  const [hrs, setHrs] = useState(6);
  const [res, setRes] = useState<{ h: number; b: number; m: number } | null>(null);
  const calc = () => {
    const saved = Math.round(pros * hrs * 0.5 * 48); // assumes 50% of research time recovered over 48 working weeks
    setRes({ h: saved, b: Math.round(saved * 0.85), m: Math.round(saved / 4) });
  };
  return (
    <div className="mx-auto max-w-4xl rounded-[22px] border border-white/20 bg-[#0a2a4d]/70 p-6 md:p-10">
      <h3 className="mb-6 text-2xl font-extrabold">Capacity recovery calculator</h3>
      <div className="grid gap-6 md:grid-cols-2">
        <label className="block text-sm font-semibold">Number of professionals
          <input type="number" min={1} max={5000} value={pros} onChange={(e) => setPros(Math.max(1, +e.target.value || 1))} className="input mt-2" /></label>
        <label className="block text-sm font-semibold">Hours each professional spends researching per week
          <input type="number" min={1} max={60} value={hrs} onChange={(e) => setHrs(Math.max(1, +e.target.value || 1))} className="input mt-2" /></label>
      </div>
      <button onClick={calc} className="btn btn-primary mt-6">Calculate</button>
      <div className="mt-8 grid gap-6 border-t border-white/20 pt-8 text-center sm:grid-cols-3">
        {[[res?.h, 'Hours', 'Capacity returned annually'], [res?.b, 'Billable hours', 'Estimated at 85% utilization'], [res?.m, 'Client matters', 'Assuming ~4 hours per matter']].map(([v, u, d]) => (
          <div key={u as string}><p className="text-4xl font-extrabold">{v !== undefined ? (v as number).toLocaleString() : '-'}</p><p className="font-bold">{u}</p><p className="text-sm text-white/65">{d}</p></div>
        ))}
      </div>
      <p className="mt-6 text-xs text-white/55">Assumes roughly half of research time is recovered across 48 working weeks. Your results will vary.</p>
    </div>
  );
}
