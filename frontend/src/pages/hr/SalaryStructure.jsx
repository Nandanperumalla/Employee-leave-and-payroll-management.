import { useState, useEffect } from 'react';
import api from '../../services/api';

function EmployeeSalaryRow({ emp, handleSalarySave }) {
    const [val, setVal] = useState(emp.Basic_Salary || 0);

    return (
        <tr>
            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">#{emp.Emp_ID}</td>
            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-medium">{emp.Name}</td>
            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{emp.Department}</td>
            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                <div className="relative rounded-md shadow-sm w-32">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <span className="text-gray-500 sm:text-sm">$</span>
                    </div>
                    <input type="number" value={val} onChange={e => setVal(e.target.value)} className="pl-7 block w-full border-gray-200 rounded-md focus:ring-blue-500 py-1" />
                </div>
            </td>
            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
              <button onClick={() => handleSalarySave(emp.Emp_ID, val)} className="text-blue-600 font-semibold hover:text-blue-900">Save</button>
            </td>
        </tr>
    );
}

export default function SalaryStructure() {
  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState('');
  
  const fetchEmployees = async () => {
    try {
      const res = await api.get('/employees');
      setEmployees(res.data);
    } catch (err) {}
  };

  useEffect(() => { fetchEmployees(); }, []);

  const handleSalarySave = async (empId, newSalary) => {
    try {
        const emp = employees.find(e => e.Emp_ID === empId);
        // Basic hack just to update salary, reusing update route
        const splitName = emp.Name ? emp.Name.split(' ') : ['', ''];
        await api.put(`/employees/${empId}`, {
            first_name: splitName[0],
            last_name: splitName.slice(1).join(' '),
            email: emp.Email_ID,
            phone: emp.Mobile_No,
            department_id: emp.Department,
            basic_salary: newSalary
        });
        alert('Salary updated successfully');
        fetchEmployees();
    } catch (err) {
        alert('Failed to update salary');
    }
  };

  const filtered = employees.filter(e => String(e.Name).toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold text-gray-800">Company Salary Structure</h2>
        <input type="text" placeholder="Search employees..." value={search} onChange={e => setSearch(e.target.value)} className="bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-500 px-3 py-2 text-sm focus:ring-blue-500" />
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Emp ID</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Department</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Monthly Base Salary</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Action</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {filtered.map(emp => (
                <EmployeeSalaryRow key={emp.Emp_ID} emp={emp} handleSalarySave={handleSalarySave} />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
