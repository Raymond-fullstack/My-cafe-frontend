import { useEffect, useState } from 'react';
import api from '../../lib/api';
import { 
  ShieldCheck, 
  Trash2, 
  UserPlus, 
  UserCircle, 
  MoreHorizontal, 
  Loader2,
  AlertCircle,
  X,
  Shield,
  Key,
  BadgeCheck
} from 'lucide-react';
import { clsx } from 'clsx';

export default function StaffManagement() {
  const [staffList, setStaffList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    password: '',
    role: 'STAFF'
  });

  const fetchStaff = async () => {
    try {
      const { data } = await api.get('/api/auth/manager/staff');
      setStaffList(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStaff();
  }, []);

  const handleDelete = async (id) => {
    if (!confirm('Remove this staff member from the system?')) return;
    try {
      await api.delete(`/api/auth/manager/staff/${id}`);
      fetchStaff();
    } catch (err) {
      alert('Failed to remove staff member');
    }
  };

  const handleUpdateRole = async (id, role) => {
    try {
      await api.put(`/api/auth/manager/staff/${id}/role`, { role });
      fetchStaff();
    } catch (err) {
      alert('Failed to update role');
    }
  };

  const handleAddStaff = async (e) => {
    e.preventDefault();
    try {
      await api.post('/api/auth/staff/register', formData);
      setShowAddModal(false);
      setFormData({ fullName: '', phone: '', email: '', password: '', role: 'STAFF' });
      fetchStaff();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to register staff');
    }
  };

  return (
    <div className="space-y-6">
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-800">Staff Members</h1>
          <p className="text-xs text-slate-500">Manage cafe personnel and access levels</p>
        </div>
        <button 
          onClick={() => setShowAddModal(true)}
          className="geometric-button-primary w-fit"
        >
          <UserPlus className="w-4 h-4" />
          Add Staff Member
        </button>
      </header>

      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden min-h-[400px]">
        {loading ? (
          <div className="p-20 flex flex-col items-center justify-center gap-4 text-slate-400">
            <Loader2 className="w-10 h-10 animate-spin text-primary" />
          </div>
        ) : staffList.length === 0 ? (
          <div className="p-20 text-center space-y-4">
            <ShieldCheck className="w-16 h-16 text-slate-200 mx-auto" />
            <p className="text-slate-400 font-bold uppercase text-[10px] tracking-widest text-center">No authorized staff found</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left min-w-[600px]">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="px-6 py-4 text-[11px] font-bold text-slate-500 uppercase">Name & Contact</th>
                <th className="px-6 py-4 text-[11px] font-bold text-slate-500 uppercase text-center">Permissions</th>
                <th className="px-6 py-4 text-[11px] font-bold text-slate-500 uppercase text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {staffList.map((member) => (
                <tr key={member.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-sky-100 text-secondary flex items-center justify-center font-bold text-xs">
                        {member.fullName[0]}
                      </div>
                      <div>
                        <div className="font-semibold text-slate-800">{member.fullName}</div>
                        <div className="text-[10px] text-slate-400 font-medium">{member.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex justify-center">
                      <select 
                        value={member.role}
                        onChange={(e) => handleUpdateRole(member.id, e.target.value)}
                        className={clsx(
                          "text-[10px] font-bold uppercase rounded-full px-2.5 py-1 border-none cursor-pointer focus:ring-0",
                          member.role === 'MANAGER' ? "bg-indigo-100 text-indigo-700" :
                          member.role === 'CASHIER' ? "bg-amber-100 text-amber-700" :
                          "bg-slate-100 text-slate-600"
                        )}
                      >
                        <option value="STAFF">Staff Member</option>
                        <option value="CASHIER">Cashier</option>
                        <option value="MANAGER">Manager</option>
                      </select>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button 
                      onClick={() => handleDelete(member.id)}
                      className="p-2 hover:bg-red-50 text-slate-400 hover:text-red-500 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>

      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setShowAddModal(false)} />
          <div className="bg-white rounded-3xl w-full max-w-xl shadow-modal relative z-10 overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="flex">
              <div className="flex-1 p-8">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="font-bold text-lg">Add Staff Member</h3>
                  <button onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-slate-600">
                    <X className="w-5 h-5" />
                  </button>
                </div>
                
                <form onSubmit={handleAddStaff} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-400 uppercase ml-1">Full Name</label>
                      <input 
                        type="text" 
                        required
                        className="geometric-input w-full"
                        value={formData.fullName}
                        onChange={(e) => setFormData(prev => ({...prev, fullName: e.target.value}))}
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-400 uppercase ml-1">System Role</label>
                      <select 
                        className="geometric-input w-full font-bold cursor-pointer"
                        value={formData.role}
                        onChange={(e) => setFormData(prev => ({...prev, role: e.target.value}))}
                      >
                        <option value="STAFF">Staff Member</option>
                        <option value="CASHIER">Cashier</option>
                        <option value="MANAGER">Manager</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-400 uppercase ml-1">Email Address</label>
                    <input 
                      type="email" 
                      required
                      className="geometric-input w-full"
                      value={formData.email}
                      onChange={(e) => setFormData(prev => ({...prev, email: e.target.value}))}
                    />
                  </div>

                  <div className="space-y-1.5 relative">
                    <label className="text-[10px] font-bold text-slate-400 uppercase ml-1">Temporary Password</label>
                    <input 
                      type="password" 
                      required
                      className="geometric-input w-full"
                      value={formData.password}
                      onChange={(e) => setFormData(prev => ({...prev, password: e.target.value}))}
                    />
                  </div>

                  <div className="pt-4 flex gap-3">
                    <button 
                      type="button"
                      onClick={() => setShowAddModal(false)}
                      className="flex-1 py-3 text-sm font-bold text-slate-500 hover:bg-slate-50 rounded-xl transition-colors"
                    >
                      Cancel
                    </button>
                    <button 
                      type="submit"
                      className="flex-[2] py-3 bg-primary text-white rounded-xl font-bold shadow-lg shadow-emerald-100 hover:bg-primary-hover active:scale-95 transition-all"
                    >
                      Register Member
                    </button>
                  </div>
                </form>
              </div>
              <div className="hidden md:flex w-48 bg-slate-900 p-8 flex-col justify-center text-white space-y-4">
                <div className="bg-white/10 p-3 rounded-2xl w-fit">
                   <ShieldCheck className="w-8 h-8 text-primary" />
                </div>
                <p className="text-xs font-medium opacity-60">Managerial oversight is required for role escalation.</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
