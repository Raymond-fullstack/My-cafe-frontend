import { useEffect, useState } from 'react';
import api from '../../lib/api';
import { 
  Users as UsersIcon, 
  Search, 
  Filter, 
  Trash2, 
  Wallet, 
  MoreHorizontal, 
  Loader2,
  AlertCircle,
  X,
  CreditCard,
  UserPlus
} from 'lucide-react';
import { clsx } from 'clsx';

export default function UsersManagement() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedUser, setSelectedUser] = useState(null);
  const [showBalanceModal, setShowBalanceModal] = useState(false);
  const [newBalance, setNewBalance] = useState('');

  const fetchUsers = async () => {
    try {
      const { data } = await api.get('/api/auth/manager/users');
      setUsers(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this user?')) return;
    try {
      await api.delete(`/api/auth/manager/users/${id}`);
      fetchUsers();
    } catch (err) {
      alert('Failed to delete user');
    }
  };

  const handleUpdateBalance = async (e) => {
    e.preventDefault();
    if (!selectedUser) return;
    try {
      await api.put(`/api/auth/manager/users/${selectedUser.id}/balance`, { balance: newBalance });
      setShowBalanceModal(false);
      setSelectedUser(null);
      setNewBalance('');
      fetchUsers();
    } catch (err) {
      alert('Failed to update balance');
    }
  };

  const handleUpdateStatus = async (id, status) => {
    try {
      await api.put(`/api/auth/manager/users/${id}/status`, { status });
      fetchUsers();
    } catch (err) {
      alert('Failed to update status');
    }
  };

  const filteredUsers = users.filter(u => 
    u.fullName.toLowerCase().includes(search.toLowerCase()) || 
    u.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-800">User Management</h1>
          <p className="text-xs text-slate-500">Review and manage cafeteria accounts</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative">
            <input 
              type="text" 
              placeholder="Search users..." 
              className="geometric-input w-full sm:w-64 pl-10"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-2.5" />
          </div>
          <button className="geometric-button-primary">
            <UserPlus className="w-4 h-4" />
            Add New User
          </button>
        </div>
      </header>

      {/* Stats Overview */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
        <div className="bg-white p-4 md:p-5 rounded-2xl border border-slate-200 shadow-sm">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Total Students</p>
          <h3 className="text-2xl md:text-3xl font-bold text-slate-800">{users.length}</h3>
        </div>
        <div className="bg-white p-4 md:p-5 rounded-2xl border border-slate-200 shadow-sm">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Active Accounts</p>
          <h3 className="text-2xl md:text-3xl font-bold text-emerald-500">{users.filter(u => u.status === 'ACTIVE').length}</h3>
        </div>
        <div className="bg-white p-4 md:p-5 rounded-2xl border border-slate-200 shadow-sm">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Suspended</p>
          <h3 className="text-2xl md:text-3xl font-bold text-red-400">{users.filter(u => u.status === 'SUSPENDED').length}</h3>
        </div>
        <div className="bg-sky-600 p-4 md:p-5 rounded-2xl shadow-lg shadow-sky-100 flex flex-col justify-between">
          <p className="text-[10px] font-bold text-sky-100 uppercase tracking-wider mb-1">Total Balance</p>
          <h3 className="text-2xl md:text-3xl font-bold text-white tabular-nums">${users.reduce((acc, u) => acc + u.balance, 0).toFixed(2)}</h3>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden min-h-[400px]">
        {loading ? (
          <div className="p-20 flex flex-col items-center justify-center gap-4 text-slate-400">
            <Loader2 className="w-10 h-10 animate-spin text-primary" />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left min-w-[600px]">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="px-6 py-4 text-[11px] font-bold text-slate-500 uppercase">Full Name</th>
                <th className="px-6 py-4 text-[11px] font-bold text-slate-500 uppercase">Contact Email</th>
                <th className="px-6 py-4 text-[11px] font-bold text-slate-500 uppercase">Status</th>
                <th className="px-6 py-4 text-[11px] font-bold text-slate-500 uppercase text-right">Current Balance</th>
                <th className="px-6 py-4 text-[11px] font-bold text-slate-500 uppercase text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredUsers.map((user) => (
                <tr key={user.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="font-semibold text-slate-800">{user.fullName}</div>
                    <div className="text-[10px] text-slate-400 font-mono">UID: #{user.id.toUpperCase()}</div>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">{user.email}</td>
                  <td className="px-6 py-4">
                    <select 
                      value={user.status}
                      onChange={(e) => handleUpdateStatus(user.id, e.target.value)}
                      className={clsx(
                        "text-[10px] font-bold uppercase rounded-full px-2.5 py-1 border-none cursor-pointer focus:ring-0",
                        user.status === 'ACTIVE' ? "bg-emerald-100 text-emerald-700" :
                        user.status === 'SUSPENDED' ? "bg-red-100 text-red-700" :
                        "bg-slate-100 text-slate-600"
                      )}
                    >
                      <option value="ACTIVE">Active</option>
                      <option value="INACTIVE">Inactive</option>
                      <option value="SUSPENDED">Suspended</option>
                    </select>
                  </td>
                  <td className="px-6 py-4 text-right font-mono font-bold text-slate-800">${user.balance.toFixed(2)}</td>
                  <td className="px-6 py-4 text-center space-x-1">
                    <button 
                      onClick={() => { setSelectedUser(user); setShowBalanceModal(true); setNewBalance(user.balance.toString()); }}
                      className="p-2 hover:bg-sky-100 text-secondary rounded-lg transition-colors"
                    >
                      <Wallet className="w-4 h-4" />
                    </button>
                    <button 
                      onClick={() => handleDelete(user.id)}
                      className="p-2 hover:bg-red-100 text-red-500 rounded-lg transition-colors"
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

      {/* Recharge Modal */}
      {showBalanceModal && selectedUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setShowBalanceModal(false)} />
          <div className="w-full max-w-sm bg-white rounded-3xl shadow-modal border border-slate-200 p-8 relative z-10 animate-in zoom-in-95 duration-200">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-bold">Update Balance</h2>
              <button onClick={() => setShowBalanceModal(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <form onSubmit={handleUpdateBalance} className="space-y-4">
              <div className="bg-sky-50 p-4 rounded-xl flex justify-between items-center">
                <span className="text-sm text-sky-700 font-medium">Account: {selectedUser.fullName}</span>
                <span className="text-lg font-mono font-bold text-sky-800">${selectedUser.balance.toFixed(2)}</span>
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-400 uppercase ml-1">New Amount ($)</label>
                <input 
                  type="number" 
                  step="0.01"
                  className="w-full bg-slate-100 border-none rounded-xl py-3 px-4 focus:ring-2 focus:ring-primary transition-all font-mono text-lg outline-none"
                  value={newBalance}
                  onChange={(e) => setNewBalance(e.target.value)}
                />
              </div>

              <div className="pt-4 flex gap-3">
                <button 
                  type="button"
                  onClick={() => setShowBalanceModal(false)}
                  className="flex-1 py-3 px-4 rounded-xl border border-slate-200 text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-colors"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="flex-[2] py-3 px-4 rounded-xl bg-primary text-white text-sm font-bold shadow-lg shadow-emerald-100 hover:bg-primary-hover transition-all active:scale-95"
                >
                  Confirm Recharge
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
