import { useState, useEffect } from 'react';
import api from '../../services/api';

export default function ManageEmployeesHR() {
  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ id: null, first_name: '', last_name: '', email: '', phone: '', department_id: '', basic_salary: '' });

  const fetchEmployees = async () => {
    try {
      const res = await api.get('/employees');
      setEmployees(res.data);
    } catch (err) {}
  };

  useEffect(() => { fetchEmployees(); }, []);

  const openCreate = () => {
    setFormData({ id: null, first_name: '', last_name: '', email: '', phone: '', department_id: '', basic_salary: '' });
    setIsModalOpen(true);
  };

  const openEdit = (emp) => {
    // Basic trick to split name just for the form
    const splitName = emp.Name ? emp.Name.split(' ') : ['', ''];
    setFormData({ 
        id: emp.Emp_ID, 
        first_name: splitName[0] || '', 
        last_name: splitName.slice(1).join(' ') || '', 
        email: emp.Email_ID || '', 
        phone: emp.Mobile_No || '', 
        department_id: emp.Department || '',
        basic_salary: emp.Basic_Salary || ''
    });
    setIsModalOpen(true);
  };

  const submitForm = async (e) => {
    e.preventDefault();
    try {
      if (formData.id) {
        await api.put(`/employees/${formData.id}`, formData);
      } else {
        await api.post('/employees', formData);
      }
      setIsModalOpen(false);
      fetchEmployees();
    } catch (err) {
      alert(err.response?.data?.error || 'Error saving employee data');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to permanently delete this employee?")) return;
    try {
        await api.delete(`/employees/${id}`);
        fetchEmployees();
    } catch (err) {
        if (err.response && err.response.data && err.response.data.error) {
            alert(err.response.data.error);
        } else {
            alert("Error deleting employee.");
        }
    }
  };

  const filtered = employees.filter(e => String(e.Name).toLowerCase().includes(search.toLowerCase()) || String(e.Emp_ID).includes(search));

  return (
    <div className="bg-white rounded-lg shadow-md p-6 relative">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold text-gray-800">HR: Manage Employees</h2>
        <div className="flex space-x-3">
            <input type="text" placeholder="Search by name or ID..." value={search} onChange={e => setSearch(e.target.value)} className="bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-500 px-3 py-2 text-sm focus:ring-blue-500" />
            <button onClick={openCreate} className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition">
            + Add Employee
            </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Emp ID</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Department</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Base Salary</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {filtered.map(emp => (
              <tr key={emp.Emp_ID}>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">#{emp.Emp_ID}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-medium">{emp.Name}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{emp.Email_ID}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500"><span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-cyan-100 text-blue-800">{emp.Department}</span></td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">${emp.Basic_Salary || '0.00'}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-3">
                  <button onClick={() => openEdit(emp)} className="text-blue-600 hover:text-blue-900">Edit</button>
                  <button onClick={() => handleDelete(emp.Emp_ID)} className="text-red-600 hover:text-red-900">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg w-full max-w-lg">
            <h3 className="text-lg font-medium mb-4">{formData.id ? 'Edit Employee Data' : 'Add New Employee'}</h3>
            <form onSubmit={submitForm} className="space-y-4">
              <div className="flex space-x-4">
                <div className="w-1/2">
                  <label className="block text-sm font-medium text-gray-700">First Name</label>
                  <input required type="text" value={formData.first_name} onChange={e => setFormData({...formData, first_name: e.target.value})} className="mt-1 block w-full rounded-md border-gray-200 border p-2 shadow-sm focus:ring-blue-500 sm:text-sm" />
                </div>
                <div className="w-1/2">
                  <label className="block text-sm font-medium text-gray-700">Last Name</label>
                  <input required type="text" value={formData.last_name} onChange={e => setFormData({...formData, last_name: e.target.value})} className="mt-1 block w-full rounded-md border-gray-200 border p-2 shadow-sm focus:ring-blue-500 sm:text-sm" />
                </div>
              </div>
              <div className="flex space-x-4">
                <div className="w-1/2">
                    <label className="block text-sm font-medium text-gray-700">Email Address</label>
                    <input required type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="mt-1 block w-full rounded-md border-gray-200 border p-2 shadow-sm focus:ring-blue-500 sm:text-sm" />
                </div>
                <div className="w-1/2">
                    <label className="block text-sm font-medium text-gray-700">Phone</label>
                    <input required type="text" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} className="mt-1 block w-full rounded-md border-gray-200 border p-2 shadow-sm focus:ring-blue-500 sm:text-sm" />
                </div>
              </div>
              <div className="flex space-x-4">
                  <div className="w-1/2">
                    <label className="block text-sm font-medium text-gray-700">Department</label>
                    <input required type="text" value={formData.department_id} onChange={e => setFormData({...formData, department_id: e.target.value})} className="mt-1 block w-full rounded-md border-gray-200 border p-2 shadow-sm focus:ring-blue-500 sm:text-sm" placeholder="HR, Finance, etc" />
                  </div>
              </div>
              <div className="flex justify-end space-x-3 mt-6">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-gray-700 hover:bg-gray-50">Cancel</button>
                <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">Save Data</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
