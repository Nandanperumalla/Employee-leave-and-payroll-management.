import { useState, useEffect } from 'react';
import api from '../../services/api';

export default function TeamEmployees() {
  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    api.get('/manager/employees')
       .then(res => setEmployees(res.data))
       .catch(err => console.error(err));
  }, []);

  const filtered = employees.filter(e => String(e.Name).toLowerCase().includes(search.toLowerCase()) || String(e.Emp_ID).includes(search));

  return (
    <div className="bg-white rounded-lg shadow-md p-6 relative">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold text-gray-800">Your Managed Squad</h2>
        <input type="text" placeholder="Search by name or ID..." value={search} onChange={e => setSearch(e.target.value)} className="bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-500 px-3 py-2 text-sm focus:ring-blue-500" />
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Emp ID</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Primary Designation</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {filtered.map((emp, i) => (
              <tr key={i} className="hover:bg-blue-50 transition">
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">#{emp.Emp_ID}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-bold">{emp.Name}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-blue-500 underline">{emp.Email_ID}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{emp.Designation || 'Unassigned Role'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
