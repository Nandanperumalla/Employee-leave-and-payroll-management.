import { useState, useEffect } from 'react';
import api from '../../services/api';

export default function LeaveHistory() {
  const [history, setHistory] = useState([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    api.get('/manager/leaves/history')
       .then(res => setHistory(res.data))
       .catch(err => console.error(err));
  }, []);

  const filtered = history.filter(l => String(l.Name).toLowerCase().includes(search.toLowerCase()) || String(l.Leave_Status).toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold text-gray-800">Department Leave History</h2>
        <input type="text" placeholder="Filter by Name or Status..." value={search} onChange={e => setSearch(e.target.value)} className="bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-500 px-3 py-2 text-sm focus:ring-blue-500" />
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Leave ID</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Employee</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date Timeline</th>
              <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Past Status</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {filtered.map((l, i) => (
              <tr key={i} className="hover:bg-gray-50 transition">
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 font-mono">...{String(l.Leave_ID).slice(-8)}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-semibold">{l.Name}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-xs tracking-widest">{new Date(l.Start_Date).toLocaleDateString()} &mdash; {new Date(l.End_Date).toLocaleDateString()}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-center">
                    {l.Leave_Status === 'Approved' ? (
                        <span className="text-emerald-700 bg-emerald-100 px-3 py-1 rounded-full">{l.Leave_Status}</span>
                    ) : (
                        <span className="text-red-700 bg-red-100 px-3 py-1 rounded-full">{l.Leave_Status}</span>
                    )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
