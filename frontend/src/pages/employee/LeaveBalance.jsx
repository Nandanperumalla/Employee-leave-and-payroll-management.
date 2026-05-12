import { useState, useEffect } from 'react';
import api from '../../services/api';

export default function LeaveBalance() {
  const [leaves, setLeaves] = useState([]);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user'));
    api.get(`/leave/${user.employeeId}`)
       .then(res => setLeaves(res.data.filter(l => l.Leave_Status === 'Approved')))
       .catch(err => console.error(err));
  }, []);

  // Compute Days taken
  const daysTaken = leaves.reduce((acc, curr) => {
      const t1 = new Date(curr.Start_Date).getTime();
      const t2 = new Date(curr.End_Date).getTime();
      return acc + ((t2 - t1) / (1000 * 3600 * 24) + 1);
  }, 0);

  const BGT_TOTAL = 25;
  const SL_BGT = 10;
  const CL_BGT = 15;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="bg-white rounded-lg shadow-md border border-gray-200 p-8 text-center">
          <h2 className="text-3xl font-extrabold text-gray-900 mb-2">Total System Leave Bank</h2>
          <p className="text-gray-500 mb-8 max-w-lg mx-auto">Your allocation is dynamically calculated using a virtualized 25 standard baseline mapping configuration limits against your structurally approved history.</p>
          
          <div className="flex justify-center flex-wrap gap-8">
              <div className="border-4 border-blue-100 bg-blue-50 w-48 h-48 rounded-full flex flex-col justify-center items-center shadow-md">
                 <span className="text-5xl font-black text-blue-700">{Math.max(0, BGT_TOTAL - daysTaken)}</span>
                 <span className="text-sm font-bold text-blue-500 uppercase tracking-widest mt-2">Overall Days</span>
              </div>
              
              <div className="border-4 border-red-100 bg-red-50 w-48 h-48 rounded-full flex flex-col justify-center items-center shadow-md">
                 <span className="text-5xl font-black text-red-700">{daysTaken}</span>
                 <span className="text-sm font-bold text-red-500 uppercase tracking-widest mt-2">Processed</span>
              </div>
          </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white rounded shadow p-4 border-l-4 border-blue-500">
              <p className="text-xs font-black text-gray-500 uppercase">Casual (CL)</p>
              <h3 className="text-2xl font-bold mt-1 max-w-full text-gray-900">{CL_BGT} Allowable</h3>
          </div>
          <div className="bg-white rounded shadow p-4 border-l-4 border-emerald-500">
              <p className="text-xs font-black text-gray-500 uppercase">Sick (SL)</p>
              <h3 className="text-2xl font-bold mt-1 text-gray-900">{SL_BGT} Allowable</h3>
          </div>
          <div className="bg-white rounded shadow p-4 border-l-4 border-purple-500">
              <p className="text-xs font-black text-gray-500 uppercase">Earned (EL)</p>
              <h3 className="text-2xl font-bold mt-1 text-gray-900">0 Accrued</h3>
          </div>
          <div className="bg-white rounded shadow p-4 border-l-4 border-orange-500">
              <p className="text-xs font-black text-gray-500 uppercase">Without Pay (LWP)</p>
              <h3 className="text-2xl font-bold mt-1 text-gray-900">Unlimited</h3>
          </div>
      </div>
    </div>
  );
}
