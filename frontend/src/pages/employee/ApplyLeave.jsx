import { useState } from 'react';
import api from '../../services/api';

export default function ApplyLeave() {
  const [formData, setFormData] = useState({
      leaveType: 'Casual Leave (CL)',
      start_date: '',
      end_date: '',
      reason: ''
  });

  const handleSubmit = async (e) => {
      e.preventDefault();
      try {
          await api.post('/leave/apply', {
              leave_type: formData.leaveType,
              start_date: formData.start_date,
              end_date: formData.end_date,
              reason: formData.reason
          });
          alert('Leave Request Successfully Dispatched to Management Hook.');
          setFormData({ leaveType: 'Casual Leave (CL)', start_date: '', end_date: '', reason: '' });
      } catch (err) {
          alert('System error while processing leave application.');
      }
  };

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-md border border-gray-200 p-8">
      <h2 className="text-2xl font-bold text-gray-900 mb-6 border-b pb-4">Secure Leave Application Portal</h2>
      
      <form onSubmit={handleSubmit} className="space-y-6">
          <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Target Leave Classification</label>
              <select 
                  value={formData.leaveType} 
                  onChange={e => setFormData({...formData, leaveType: e.target.value})}
                  className="w-full border border-gray-200 rounded shadow-sm p-3 focus:ring-blue-500 bg-gray-50 text-gray-900 font-medium"
              >
                  <option>Casual Leave (CL)</option>
                  <option>Sick Leave (SL)</option>
                  <option>Earned Leave (EL)</option>
                  <option>Leave Without Pay (LWP)</option>
              </select>
          </div>
          
          <div className="grid grid-cols-2 gap-6">
              <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Departure (Start Date)</label>
                  <input required type="date" value={formData.start_date} onChange={e => setFormData({...formData, start_date: e.target.value})} className="w-full border border-gray-200 rounded shadow-sm p-3 focus:ring-blue-500" />
              </div>
              <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Return (End Date)</label>
                  <input required type="date" value={formData.end_date} onChange={e => setFormData({...formData, end_date: e.target.value})} className="w-full border border-gray-200 rounded shadow-sm p-3 focus:ring-blue-500" />
              </div>
          </div>
          
          <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Operational Reason / Justification</label>
              <textarea required rows="4" value={formData.reason} onChange={e => setFormData({...formData, reason: e.target.value})} placeholder="Explicit necessity mapping for supervisor approval..." className="w-full border border-gray-200 rounded shadow-sm p-3 focus:ring-blue-500"></textarea>
          </div>
          
          <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-gray-900 font-bold text-lg p-3 rounded-md shadow-md transition">
              Dispatch Request Protocol
          </button>
      </form>
    </div>
  );
}
