import { useState, useEffect } from 'react';
import api from '../../services/api';

export default function ProcessPayroll() {
  const [employees, setEmployees] = useState([]);
  const [selectedEmpId, setSelectedEmpId] = useState('');
  const [leaves, setLeaves] = useState([]);
  
  const [basicSalary, setBasicSalary] = useState(0);
  const [allowance, setAllowance] = useState(0);
  const [deduction, setDeduction] = useState(0);
  
  useEffect(() => {
    api.get('/employees').then(res => setEmployees(res.data)).catch(err => console.error(err));
  }, []);

  useEffect(() => {
    if (selectedEmpId) {
      const emp = employees.find(e => e.Emp_ID === selectedEmpId);
      if (emp) setBasicSalary(Number(emp.Basic_Salary) || 0);

      // Fetch approved leaves strictly to analyze deductions
      api.get(`/leave/employee/${selectedEmpId}`) // fallback generic or specific?
         .catch(err => console.log('Leave endpoint catch'))
         .then(res => {
             if(res && res.data) {
                 setLeaves(res.data.filter(l => l.Leave_Status === 'Approved'));
             }
         });
    }
  }, [selectedEmpId, employees]);

  const netSalary = (Number(basicSalary) + Number(allowance) - Number(deduction)).toFixed(2);

  const processTransaction = async (e) => {
    e.preventDefault();
    try {
        await api.post('/payroll/process', {
            employee_id: selectedEmpId,
            allowance: Number(allowance),
            deduction: Number(deduction)
        });
        alert('Payroll successfully processed & Payslip generated.');
        // Reset form
        setSelectedEmpId('');
        setAllowance(0);
        setDeduction(0);
        setLeaves([]);
    } catch(err) {
        alert('Payroll processing failed.');
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {/* Processing Form */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-6">Process Automated Payroll</h2>
        <form onSubmit={processTransaction} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700">Select Employee Worker</label>
            <select required value={selectedEmpId} onChange={(e) => setSelectedEmpId(e.target.value)} className="mt-1 block w-full rounded-md border-gray-200 p-2 shadow-sm border focus:ring-blue-500">
              <option value="" disabled>-- Pick an Employee --</option>
              {employees.map(e => <option key={e.Emp_ID} value={e.Emp_ID}>{e.Name} (Dept: {e.Department})</option>)}
            </select>
          </div>
          
          <div className="pt-4 border-t border-gray-200 grid grid-cols-2 gap-6">
              <div>
                  <label className="block text-sm font-medium text-gray-700 mt-2">Locked Basic Salary</label>
                  <p className="mt-1 text-2xl font-bold text-gray-500">${basicSalary.toFixed(2)}</p>
              </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
              <div>
                  <label className="block text-sm font-medium text-gray-700 text-green-600">Total Allowances (+)</label>
                  <input type="number" min="0" value={allowance} onChange={e => setAllowance(e.target.value)} className="mt-1 block w-full rounded-md border-gray-200 p-2 border focus:ring-blue-500" />
              </div>
              <div>
                  <label className="block text-sm font-medium text-gray-700 text-red-600">Total Deductions (-)</label>
                  <input type="number" min="0" value={deduction} onChange={e => setDeduction(e.target.value)} className="mt-1 block w-full rounded-md border-gray-200 p-2 border focus:ring-blue-500" />
              </div>
          </div>

          <div className="pt-4 border-t border-gray-200">
             <label className="block text-sm font-medium text-gray-700 mb-1">Calculated Net Salary Allocation</label>
             <p className="text-3xl font-extrabold text-blue-600">${netSalary}</p>
          </div>

          <button type="submit" disabled={!selectedEmpId} className="w-full mt-4 bg-blue-600 text-gray-900 px-4 py-3 rounded-md shadow uppercase font-bold hover:bg-blue-700 disabled:opacity-50 transition">
              Disburse Payroll Record
          </button>
        </form>
      </div>

      {/* Leave Analysis Display */}
      <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-500">
        <h2 className="text-xl font-semibold text-gray-800 mb-6">Approved Leave Metrics</h2>
        <p className="text-sm text-gray-500 mb-4">
            If unpaid leaves exist below, mathematically process them and insert the loss value into the "Total Deductions" field manually to maintain compliance.
        </p>

        {!selectedEmpId ? (
            <p className="text-center text-gray-500 mt-10">Select an employee to run audit...</p>
        ) : leaves.length === 0 ? (
            <div className="bg-green-50 p-4 rounded text-green-700 border border-green-200">
                ✔️ Validated: Outstanding approved leave deductions stand at zero.
            </div>
        ) : (
            <div className="space-y-3 max-h-96 overflow-y-auto pr-2">
                {leaves.map((leave, i) => (
                    <div key={i} className="bg-red-50 p-3 rounded-md border border-red-100 flex justify-between items-center">
                        <div>
                            <p className="text-sm font-semibold text-red-800">Approved Absence (ID: #{leave.Leave_ID})</p>
                            <p className="text-xs text-red-600">{new Date(leave.Start_Date).toLocaleDateString()} to {new Date(leave.End_Date).toLocaleDateString()}</p>
                        </div>
                    </div>
                ))}
            </div>
        )}
      </div>
    </div>
  );
}
