import { useState, useEffect } from 'react';
import api from '../../services/api';

export default function PendingLeaves() {
  const [leaves, setLeaves] = useState([]);

  const fetchLeaves = () => {
    api.get('/manager/leaves/pending')
       .then(res => setLeaves(res.data))
       .catch(err => console.error(err));
  };

  useEffect(() => {
    fetchLeaves();
  }, []);

  const handleDecision = async (id, action) => {
      try {
          if (!window.confirm(`Are you sure you want to ${action} this leave?`)) return;
          // Action is expected as 'approve' or 'reject' locally matching existing leaveController endpoints
          await api.put(`/leave/${action}/${id}`);
          fetchLeaves();
      } catch (err) {
          alert('Error processing leave request.');
      }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold text-gray-800">Pending Department Leave Requests</h2>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Leave ID</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Employee</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Dates</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Action</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {leaves.length === 0 && (
                <tr><td colSpan="5" className="px-6 py-4 text-center text-sm text-gray-500">No pending requests exist.</td></tr>
            )}
            {leaves.map((l, i) => (
              <tr key={i}>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 font-mono">...{String(l.Leave_ID).slice(-8)}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-medium tracking-wide">
                    {l.Name}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <span className="bg-gray-100 rounded px-2 py-1">{new Date(l.Start_Date).toLocaleDateString()}</span>
                    <span className="mx-2">to</span>
                    <span className="bg-gray-100 rounded px-2 py-1">{new Date(l.End_Date).toLocaleDateString()}</span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-orange-500">{l.Leave_Status}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-3">
                    <button onClick={() => handleDecision(l.Leave_ID, 'approve')} className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded hover:bg-emerald-200 transition font-bold">Approve</button>
                    <button onClick={() => handleDecision(l.Leave_ID, 'reject')} className="px-3 py-1 bg-red-100 text-red-700 rounded hover:bg-red-200 transition font-bold">Reject</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
