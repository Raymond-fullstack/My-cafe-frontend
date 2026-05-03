import { useEffect, useState } from 'react';
import api from '../lib/api';
import { 
  UserCircle, 
  Mail, 
  Shield, 
  Calendar, 
  IdCard, 
  Wallet,
  Activity,
  History,
  Settings,
  Bell,
  Terminal,
  Loader2,
  CheckCircle2
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Profile() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const { data } = await api.get('/api/auth/me');
        setProfile(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  if (loading) return <div className="flex justify-center items-center h-64"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div>;

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-800">My Profile</h1>
          <p className="text-xs text-slate-500">Manage your personal information and preferences</p>
        </div>
        <button className="geometric-button-primary w-fit">
          <Settings className="w-4 h-4" />
          Edit Profile
        </button>
      </header>

      <div className="grid grid-cols-12 gap-6">
        {/* Main Info Card */}
        <div className="col-span-12 lg:col-span-8 geometric-card p-8">
          <div className="flex flex-col md:flex-row gap-8 items-start">
            <div className="relative group">
              <div className="w-32 h-32 rounded-3xl bg-secondary-container flex items-center justify-center text-secondary font-black text-4xl shadow-inner group-hover:scale-105 transition-transform">
                {profile?.fullName[0]}
              </div>
              <div className="absolute -bottom-2 -right-2 p-2 bg-white rounded-xl shadow-lg border border-slate-100 cursor-pointer hover:bg-slate-50 transition-colors">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              </div>
            </div>

            <div className="flex-1 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-12">
                <div className="space-y-1">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Full Name</p>
                  <p className="font-semibold text-slate-800">{profile?.fullName}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Email Designation</p>
                  <p className="font-semibold text-slate-800">{profile?.email}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Account Status</p>
                  <span className="inline-block bg-primary/10 text-primary-hover px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase transition-all">
                    {profile?.status}
                  </span>
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Account Role</p>
                  <p className="font-semibold text-slate-800">{profile?.role}</p>
                </div>
              </div>

              <div className="pt-6 border-t border-slate-100 flex flex-wrap gap-4">
                <div className="px-4 py-3 bg-slate-50 rounded-xl flex items-center gap-3">
                  <IdCard className="w-5 h-5 text-slate-400" />
                  <div>
                    <p className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Student ID</p>
                    <p className="font-bold text-sm text-slate-700">#{profile?.id.toUpperCase()}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Balance Widget */}
        <div className="col-span-12 lg:col-span-4 bg-sky-600 rounded-2xl p-8 shadow-lg shadow-sky-100 text-white relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-2xl transition-transform duration-500 group-hover:scale-110"></div>
          
          <div className="relative z-10 space-y-8 h-full flex flex-col justify-between">
            <div className="flex justify-between items-start">
              <div className="bg-white/20 p-3 rounded-xl">
                <Wallet className="w-6 h-6" />
              </div>
              <span className="text-[10px] font-bold border border-white/40 px-2 py-0.5 rounded-full uppercase tracking-widest">Active Balance</span>
            </div>
            
            <div>
              <label className="text-[10px] font-bold uppercase tracking-widest opacity-60 mb-1 block">Account Balance</label>
              <p className="text-5xl font-bold tabular-nums">${profile?.balance.toFixed(2)}</p>
            </div>

            <button className="w-full py-4 bg-white text-secondary rounded-xl font-bold shadow-lg shadow-sky-900/10 hover:scale-[1.02] active:scale-[0.98] transition-all">
              Top Up Credits
            </button>
          </div>
        </div>

        {/* Action Grid */}
        <div className="col-span-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="geometric-card p-6 flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-slate-50 rounded-xl text-slate-400">
                <Bell className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-sm">Notifications</h4>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">Manage your alerts for low balance and dining hall promotions.</p>
            <button className="mt-auto text-secondary text-xs font-bold flex items-center gap-2 hover:translate-x-1 transition-transform">
              Configure alerts <History className="w-3 h-3 rotate-180" />
            </button>
          </div>

          <div className="geometric-card p-6 flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-slate-50 rounded-xl text-slate-400">
                <Terminal className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-sm">System Log</h4>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-slate-50 border border-slate-100 rounded-xl">
                <div className="flex items-center gap-2 overflow-hidden">
                  <span className="text-[10px] font-mono text-slate-500 truncate">TOKEN_VERIFIED</span>
                </div>
                <span className="text-[9px] font-bold bg-emerald-100 text-emerald-700 px-1.5 py-0.5 rounded uppercase">Success</span>
              </div>
            </div>
            <p className="text-[10px] text-slate-400 font-medium">Session ends in 8h</p>
          </div>

          <div className="geometric-card p-6 flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-slate-50 rounded-xl text-slate-400">
                <Shield className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-sm">Privacy & Security</h4>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">Your data is stored securely using industry-standard hashing and encryption protocols.</p>
            <button className="mt-auto text-secondary text-xs font-bold flex items-center gap-2 hover:translate-x-1 transition-transform">
              Security settings <History className="w-3 h-3 rotate-180" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
