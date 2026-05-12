import { useState, useEffect } from 'react';

export default function Settings() {
  const [config, setConfig] = useState({
      mfa: true,
      autoApprove: false,
      email: 'admin@seproject.local',
      theme: 'light'
  });

  useEffect(() => {
      const saved = localStorage.getItem('system_settings');
      if (saved) setConfig(JSON.parse(saved));
  }, []);

  const handleSave = () => {
      localStorage.setItem('system_settings', JSON.stringify(config));
      alert('Global System Parameters Synchronized into Application Local Storage state successfully.');
  };

  return (
    <div className="bg-white rounded-lg shadow-md border border-gray-200 p-8 max-w-3xl">
      <h2 className="text-2xl font-black text-gray-900 mb-6 border-b pb-4">Global System Configurations</h2>
      
      <div className="space-y-6">
        <div className="bg-gray-50 border border-gray-200 p-4 rounded-md">
          <label className="flex items-center space-x-4 cursor-pointer">
            <input 
                type="checkbox" 
                checked={config.mfa}
                onChange={e => setConfig({...config, mfa: e.target.checked})}
                className="h-5 w-5 text-blue-600 focus:ring-blue-500 border-gray-200 rounded" 
            />
            <div>
                <span className="text-gray-900 font-bold block">Enforce Global Multi-Factor Auth (MFA)</span>
                <span className="text-xs text-gray-500 mt-1 block">Requires secondary hardware key scanning for HR personnel.</span>
            </div>
          </label>
        </div>

        <div className="bg-gray-50 border border-gray-200 p-4 rounded-md">
          <label className="flex items-center space-x-4 cursor-pointer">
            <input 
                type="checkbox" 
                checked={config.autoApprove}
                onChange={e => setConfig({...config, autoApprove: e.target.checked})}
                className="h-5 w-5 text-emerald-600 focus:ring-emerald-500 border-gray-200 rounded" 
            />
            <div>
                <span className="text-gray-900 font-bold block">Automate Micro-Leaves Authorization</span>
                <span className="text-xs text-gray-500 mt-1 block">Bypasses Managers entirely for Leave requests under 24 HR durations.</span>
            </div>
          </label>
        </div>

        <div className="pt-4">
          <label className="block text-sm font-bold text-gray-700 uppercase tracking-widest mb-1">Target IT Mailbox Hook</label>
          <input 
              type="text" 
              value={config.email}
              onChange={e => setConfig({...config, email: e.target.value})}
              className="mt-1 block w-full rounded-md border-gray-200 shadow-sm border p-3 focus:border-blue-500 focus:ring-blue-500 font-mono text-gray-800" 
          />
          <p className="text-xs text-gray-500 font-medium mt-2">Drives all CRON notifications for Backup pipelines to this centralized address.</p>
        </div>

        <div className="pt-6 border-t border-gray-200 flex justify-end">
            <button onClick={handleSave} className="bg-gray-900 text-gray-900 font-bold px-6 py-3 rounded shadow hover:bg-black transition">
                Synchronize Configuration Node
            </button>
        </div>
      </div>
    </div>
  );
}
