import { useState, useEffect } from 'react';
import api from '../services/api';

export default function Leaves({ user }) {
  const [leaves, setLeaves] = useState([]);
  
  const fetchLeaves = async () => {
    try {
      let res;
      if (['Admin', 'HR', 'Manager'].includes(user.role)) {
        res = await api.get('/leave'); // all leaves
      } else {
        res = await api.get(`/leave/${user.employeeId}`); // personal leaves
      }
      setLeaves(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchLeaves();
  }, []);

  const handleApprove = async (id) => {
    await api.put(`/leave/approve/${id}`);
    fetchLeaves();
  };

  const handleReject = async (id) => {
    await api.put(`/leave/reject/${id}`);
    fetchLeaves();
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold text-gray-800">Leave Management</h2>
        {user.role === 'Employee' && (
          <button className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition">
            Apply Leave
          </button>
        )}
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Employee ID</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Dates</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Reason</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              {(user.role === 'Manager' || user.role === 'Admin') && (
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              )}
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {leaves.length === 0 ? (
              <tr><td colSpan="5" className="px-6 py-4 text-center text-sm text-gray-500">No leave requests found.</td></tr>
            ) : leaves.map(l => (
              <tr key={l.id}>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{l.Emp_ID}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {new Date(l.Start_Date).toLocaleDateString()} - {new Date(l.End_Date).toLocaleDateString()}
                </td>
                <td className="px-6 py-4 text-sm text-gray-500 text-xs">{l.Leave_Type || 'N/A'}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                        l.Leave_Status === 'Approved' ? 'bg-green-100 text-green-800' :
                        l.Leave_Status === 'Rejected' ? 'bg-red-100 text-red-800' :
                        'bg-yellow-100 text-yellow-800'
                    }`}>
                        {l.Leave_Status}
                    </span>
                </td>
                {(user.role === 'Manager' || user.role === 'Admin') && (
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                    {l.Leave_Status === 'Pending' && (
                        <>
                          <button onClick={() => handleApprove(l.Leave_ID)} className="text-green-600 hover:text-green-900 mr-2 font-bold">Approve</button>
                          <button onClick={() => handleReject(l.Leave_ID)} className="text-red-600 hover:text-red-900 font-bold">Reject</button>
                        </>
                    )}
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
