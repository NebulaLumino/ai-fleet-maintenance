'use client';
import { useState } from 'react';

export default function FleetMaintenancePage() {
  const [form, setForm] = useState({
    fleetSize: '',
    vehicleTypes: '',
    annualMileage: '',
    serviceRecords: '',
    budget: '',
  });
  const [report, setReport] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setReport('');
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Generation failed');
      setReport(data.report || '');
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent mb-3">
            🔧 AI Fleet Maintenance Schedule
          </h1>
          <p className="text-gray-400 text-lg">Generate preventive maintenance plans & service reminders</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-gray-900/60 border border-gray-800 rounded-2xl p-8 mb-8 space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Fleet Size</label>
              <select
                value={form.fleetSize}
                onChange={e => setForm({ ...form, fleetSize: e.target.value })}
                className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
                required
              >
                <option value="">Select fleet size...</option>
                <option>1–5 vehicles</option>
                <option>6–15 vehicles</option>
                <option>16–50 vehicles</option>
                <option>51–100 vehicles</option>
                <option>100+ vehicles</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Annual Mileage per Vehicle</label>
              <select
                value={form.annualMileage}
                onChange={e => setForm({ ...form, annualMileage: e.target.value })}
                className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
                required
              >
                <option value="">Select mileage...</option>
                <option>Under 10,000 miles</option>
                <option>10,000 – 15,000 miles</option>
                <option>15,000 – 25,000 miles</option>
                <option>25,000 – 40,000 miles</option>
                <option>Over 40,000 miles</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Vehicle Types & Ages</label>
              <input
                type="text"
                placeholder="e.g., 3x Ford F-150 (2021-2023), 2x Toyota Camry (2020-2022)"
                value={form.vehicleTypes}
                onChange={e => setForm({ ...form, vehicleTypes: e.target.value })}
                className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Maintenance Budget</label>
              <select
                value={form.budget}
                onChange={e => setForm({ ...form, budget: e.target.value })}
                className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
                required
              >
                <option value="">Select budget...</option>
                <option>Under $5,000/year</option>
                <option>$5,000 – $15,000/year</option>
                <option>$15,000 – $40,000/year</option>
                <option>$40,000 – $100,000/year</option>
                <option>Over $100,000/year</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Current Service Records Summary</label>
            <textarea
              placeholder="Describe recent services, known issues, upcoming needs... e.g., All vehicles had oil change in Jan; Vehicle #3 needs brake pads within 2 months"
              value={form.serviceRecords}
              onChange={e => setForm({ ...form, serviceRecords: e.target.value })}
              rows={3}
              className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:outline-none resize-none"
              required
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 rounded-xl font-semibold text-lg bg-gradient-to-r from-blue-600 to-blue-800 hover:from-blue-500 hover:to-blue-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-blue-900/40"
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>
                Generating Schedule...
              </span>
            ) : '🔧 Generate Maintenance Schedule'}
          </button>
          {error && <p className="text-red-400 text-sm text-center">{error}</p>}
        </form>

        {report && (
          <div className="bg-gray-900/60 border border-blue-900/50 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-blue-400 mb-6">📋 Fleet Maintenance Report</h2>
            <div className="prose prose-invert prose-blue max-w-none text-gray-300 whitespace-pre-wrap">{report}</div>
          </div>
        )}
      </div>
    </main>
  );
}
