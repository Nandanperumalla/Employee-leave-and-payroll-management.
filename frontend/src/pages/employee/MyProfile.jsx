import { useState, useEffect } from 'react';
import api from '../../services/api';

export default function MyProfile() {
  const [profile, setProfile] = useState(null);
  const [formData, setFormData] = useState({ Email_ID: '', Mobile_No: '', Address: '' });

  const loadProfile = () => {
    api.get('/me/profile')
       .then(res => {
           setProfile(res.data);
           setFormData({ 
               Email_ID: res.data.Email_ID || '', 
               Mobile_No: res.data.Mobile_No || '', 
               Address: res.data.Address || '' 
           });
       })
       .catch(err => console.error(err));
  };

  useEffect(() => { loadProfile(); }, []);

  const handleUpdate = async (e) => {
      e.preventDefault();
      try {
          await api.put('/me/profile', formData);
          alert('Profile Updated Successfully!');
          loadProfile();
      } catch (err) {
          alert('Failed to update personal details.');
      }
  };

  if (!profile) return <p>Loading...</p>;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {/* Structural Identity Card */}
      <div className="bg-white rounded-lg shadow-md p-6 border-t-4 border-blue-800">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Structural Identity</h2>
        <div className="space-y-4">
            <div>
                <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Internal Hash ID</label>
                <p className="text-md font-mono text-gray-800 mt-1">{profile.Emp_ID}</p>
            </div>
            <div>
                <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Legal Name</label>
                <p className="text-lg font-bold text-gray-900 mt-1">{profile.Name}</p>
            </div>
            <div>
                <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Department & Designation</label>
                <p className="text-md font-medium text-blue-700 bg-blue-50 px-3 py-1 rounded inline-block mt-1">
                    {profile.Department} - {profile.Designation || 'General'}
                </p>
            </div>
            <div>
                <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Enrollment Date</label>
                <p className="text-md font-medium text-gray-800 mt-1">{new Date(profile.Join_Date).toDateString()}</p>
            </div>
        </div>
      </div>

      {/* Editable Form */}
      <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Modify Personal Ledger</h2>
        <form onSubmit={handleUpdate} className="space-y-5">
            <div>
                <label className="block text-sm font-semibold text-gray-700">Contact Email</label>
                <input required type="email" value={formData.Email_ID} onChange={e => setFormData({...formData, Email_ID: e.target.value})} className="mt-1 block w-full bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-500 shadow-sm p-2 focus:ring-blue-500" />
            </div>
            <div>
                <label className="block text-sm font-semibold text-gray-700">Mobile Directory</label>
                <input required type="text" value={formData.Mobile_No} onChange={e => setFormData({...formData, Mobile_No: e.target.value})} className="mt-1 block w-full bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-500 shadow-sm p-2 focus:ring-blue-500" />
            </div>
            <div>
                <label className="block text-sm font-semibold text-gray-700">Residential Address</label>
                <textarea required value={formData.Address} onChange={e => setFormData({...formData, Address: e.target.value})} rows="3" className="mt-1 block w-full bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-500 shadow-sm p-2 focus:ring-blue-500"></textarea>
            </div>
            <button type="submit" className="w-full bg-gray-900 text-gray-900 font-bold rounded px-4 py-3 hover:bg-black transition">
                Commutate Database
            </button>
        </form>
      </div>
    </div>
  );
}
