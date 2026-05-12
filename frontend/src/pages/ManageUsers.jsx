import { useState, useEffect } from 'react';
import api from '../services/api';

export default function ManageUsers() {
  const [users, setUsers] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ id: null, username: '', password: '', role: 'Employee', employee_id: '' });

  const fetchUsers = async () => {
    try {
      const res = await api.get('/users');
      setUsers(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchEmployees = async () => {
    try {
      const res = await api.get('/employees');
      setEmployees(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchUsers();
    fetchEmployees();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to permanently delete this user?')) return;
    try {
      await api.delete(`/users/${id}`);
      fetchUsers();
    } catch (err) {
      alert('Error deleting user');
    }
  };

  const openEdit = (user) => {
    setFormData({ id: user.id, username: user.username, password: '', role: user.role, employee_id: user.employee_id || '' });
    setIsModalOpen(true);
  };

  const openCreate = () => {
    setFormData({ id: null, username: '', password: '', role: 'Employee', employee_id: '' });
    setIsModalOpen(true);
  };

  const submitForm = async (e) => {
    e.preventDefault();
    try {
      if (formData.id) {
        await api.put(`/users/${formData.id}`, formData);
      } else {
        await api.post('/users', formData); // the creation endpoint in userController uses register logic basically
      }
      setIsModalOpen(false);
      fetchUsers();
    } catch (err) {
      alert(err.response?.data?.error || 'Error updating user');
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 relative">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold text-gray-800">Manage System Users</h2>
        <button onClick={openCreate} className="bg-blue-600 text-gray-900 px-4 py-2 rounded-md hover:bg-blue-700 transition">
          + Add User
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">User ID</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Username</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Role</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Linked Emp_ID</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {users.map(u => (
              <tr key={u.id}>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{u.id}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-medium">{u.username}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                    u.role === 'Admin' ? 'bg-purple-100 text-purple-800' : 'bg-gray-100 text-gray-800'
                  }`}>
                    {u.role}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 font-mono text-xs">
                    {u.employee_id ? `...${String(u.employee_id).slice(-8)}` : 'None'}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-3">
                  <button onClick={() => openEdit(u)} className="text-blue-600 hover:text-blue-900">Edit</button>
                  <button onClick={() => handleDelete(u.id)} className="text-red-600 hover:text-red-900">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-8 rounded-lg w-full max-w-md">
            <h3 className="text-lg font-medium mb-4">{formData.id ? 'Edit User' : 'Add New User'}</h3>
            <form onSubmit={submitForm} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Username</label>
                <input required type="text" value={formData.username} onChange={e => setFormData({...formData, username: e.target.value})} className="mt-1 block w-full rounded-md border-gray-200 border p-2 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm" />
              </div>
              {!formData.id && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Password</label>
                    <input required type="password" value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})} className="mt-1 block w-full rounded-md border-gray-200 border p-2 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm" />
                  </div>
              )}
              <div>
                <label className="block text-sm font-medium text-gray-700">Role</label>
                <select value={formData.role} onChange={e => setFormData({...formData, role: e.target.value})} className="mt-1 block w-full rounded-md border-gray-200 border p-2 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm">
                  <option value="Employee">Employee</option>
                  <option value="Manager">Manager</option>
                  <option value="HR">HR</option>
                  <option value="Admin">Admin</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Link to Employee Profile (Optional)</label>
                <select value={formData.employee_id} onChange={e => setFormData({...formData, employee_id: e.target.value})} className="mt-1 block w-full rounded-md border-gray-200 border p-2 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm">
                    <option value="">-- No Employee Linked --</option>
                    {employees.map(emp => (
                        <option key={emp.Emp_ID} value={emp.Emp_ID}>{emp.Name} ({emp.Department})</option>
                    ))}
                </select>
                <p className="text-xs text-gray-500 mt-1">Select an employee you created to grant them portal access.</p>
              </div>
              <div className="flex justify-end space-x-3 mt-6">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-gray-700 hover:bg-gray-50">Cancel</button>
                <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">Save</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
