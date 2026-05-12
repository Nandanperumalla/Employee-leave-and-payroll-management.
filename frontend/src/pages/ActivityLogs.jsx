import { useState, useEffect } from 'react';
import api from '../services/api';
import { Clock } from 'lucide-react';

export default function ActivityLogs() {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    api.get('/admin/activity')
       .then(res => setLogs(res.data))
       .catch(err => console.error(err));
  }, []);

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-xl font-semibold text-gray-800 mb-6">Historical System Activity</h2>
      
      <div className="border-l-2 border-blue-200 pl-4 space-y-6">
        {logs.length === 0 ? (
            <p className="text-sm text-gray-500">No recent activity detected.</p>
        ) : logs.map(log => (
            <div key={log.id} className="relative">
                <div className="absolute -left-6 bg-white p-1 rounded-full border border-gray-200">
                    <Clock className="w-4 h-4 text-blue-500" />
                </div>
                <p className="text-sm text-gray-800 font-medium">{log.action}</p>
                <p className="text-xs text-gray-500 mt-1">{new Date(log.time).toLocaleString()}</p>
            </div>
        ))}
      </div>
    </div>
  );
}
