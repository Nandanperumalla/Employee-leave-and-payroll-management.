import { useState, useEffect } from 'react';
import api from '../../services/api';

export default function LeaveSummary() {
  const [leaves, setLeaves] = useState([]);

  useEffect(() => {
    // Relying on the history endpoint and aggregating manually via JS logic since this isn't BigData sized yet
    api.get('/manager/leaves/history')
       .then(res => {
           // isolate only approved histories for aggregation logic
           setLeaves(res.data.filter(l => l.Leave_Status === 'Approved'));
       })
       .catch(err => console.error(err));
  }, []);

  // JS Reduce Aggregation mapping employees to total distinct leave occurrences or duration
  const summaryAggregator = leaves.reduce((acc, curr) => {
      const name = curr.Name;
      
      const t1 = new Date(curr.Start_Date).getTime();
      const t2 = new Date(curr.End_Date).getTime();
      // add +1 because start and end on same day is technically 1 day elapsed
      const durationDays = (t2 - t1) / (1000 * 3600 * 24) + 1;

      if (!acc[name]) acc[name] = { totalDays: 0, distinctApprovals: 0 };
      acc[name].totalDays += durationDays;
      acc[name].distinctApprovals += 1;

      return acc;
  }, {});

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6 border-b pb-4">Team Aggregate Leave Operations</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Object.keys(summaryAggregator).length === 0 ? (
              <p className="text-gray-500">No historically approved absence data available to aggregate.</p>
          ) : (
              Object.keys(summaryAggregator).map((name, i) => {
                  const s = summaryAggregator[name];
                  return (
                      <div key={i} className="border border-gray-200 rounded-lg p-5 shadow-sm hover:shadow-md transition">
                          <h4 className="font-extrabold text-lg text-gray-800 mb-4">{name}</h4>
                          <div className="flex justify-between items-center bg-gray-50 p-2 rounded mb-2">
                              <span className="text-sm font-semibold text-gray-500">Total Duration Taken</span>
                              <span className="text-blue-600 font-bold">{s.totalDays} Days</span>
                          </div>
                          <div className="flex justify-between items-center bg-gray-50 p-2 rounded">
                              <span className="text-sm font-semibold text-gray-500">Disbursed Approval Waves</span>
                              <span className="text-orange-600 font-bold">{s.distinctApprovals} Times</span>
                          </div>
                      </div>
                  );
              })
          )}
      </div>
    </div>
  );
}
