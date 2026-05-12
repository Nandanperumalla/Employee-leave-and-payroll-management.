import { useState, useEffect } from 'react';
import api from '../../services/api';

export default function LeaveStatus() {
  const [leaves, setLeaves] = useState([]);
  
  // Note: we can map the generic 'getLeaveByEmployee' API because verifyToken binds our employeeId payload safely on the backend!
  const loadLeaves = () => {
    // Assuming backend uses token binding directly, but the API was defined as `GET /leave/employee/:id` natively.
    // It's safer to extract id from localStorage `user.employeeId` and pass it.
    const user = JSON.parse(localStorage.getItem('user'));
    api.get(`/leave/${user.employeeId}`)
       .then(res => setLeaves(res.data))
       .catch(err => console.error(err));
  };

  useEffect(() => { loadLeaves(); }, []);

  const handleCancel = async (id) => {
      if(!window.confirm('Delete this pending application?')) return;
      try {
          await api.delete(`/leave/cancel/${id}`);
          loadLeaves();
      } catch (err) {
          alert('Cancel execution rejected. Item may already be processed.');
      }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex justify-between items-center mb-6 border-b pb-4">
        <h2 className="text-xl font-bold text-gray-800 tracking-wide">Historical Leave Record & Status</h2>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-800 text-gray-900">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Trx ID</th>
              <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Chronicle Timeline</th>
              <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Current Lock Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Manual Override</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {leaves.length === 0 && <tr><td colSpan="4" className="text-center p-6 text-gray-500 font-medium">No application records found.</td></tr>}
            {leaves.map((l, i) => (
              <tr key={i} className="hover:bg-gray-50 transition">
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 font-mono">...{String(l.Leave_ID).slice(-8)}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-bold">{new Date(l.Start_Date).toDateString()} &rarr; {new Date(l.End_Date).toDateString()}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    {l.Leave_Status === 'Pending' && <span className="text-orange-600 bg-orange-100 px-3 py-1 rounded-full">{l.Leave_Status}</span>}
                    {l.Leave_Status === 'Approved' && <span className="text-emerald-600 bg-emerald-100 px-3 py-1 rounded-full">{l.Leave_Status}</span>}
                    {l.Leave_Status === 'Rejected' && <span className="text-red-600 bg-red-100 px-3 py-1 rounded-full">{l.Leave_Status}</span>}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm">
                    {l.Leave_Status === 'Pending' ? (
                        <button onClick={() => handleCancel(l.Leave_ID)} className="text-red-600 font-bold hover:underline">Cancel Application</button>
                    ) : ( 
                        <span className="text-gray-500 italic">Locked</span> 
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
