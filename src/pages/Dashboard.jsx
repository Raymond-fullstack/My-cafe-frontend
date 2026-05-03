import { useAuth } from '../context/AuthContext';
import { 
  History, 
  ArrowUpRight, 
  ArrowDownLeft, 
  ChefHat, 
  CreditCard,
  Target,
  ArrowRight
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { clsx } from 'clsx';

export default function Dashboard() {
  const { user } = useAuth();

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header className="flex items-end justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-800">Dashboard Overview</h1>
          <p className="text-xs text-slate-500">Welcome back, {user?.fullName.split(' ')[0]}!</p>
        </div>
        <p className="hidden sm:block text-[10px] font-bold text-slate-400 uppercase tracking-wider">May 01, 2026</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6">
        {/* Main Stats */}
        <div className="col-span-1 md:col-span-4 geometric-card p-6 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="w-12 h-12 bg-emerald-500 rounded-xl flex items-center justify-center text-white">
              <ChefHat className="w-6 h-6" />
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Meal Credits</p>
              <h3 className="text-xl md:text-3xl font-bold text-slate-800">Active Plan</h3>
            </div>
          </div>
          <Link to="/profile" className="mt-8 text-secondary font-bold text-xs flex items-center gap-2 hover:translate-x-1 transition-transform">
            View My Account <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="col-span-1 md:col-span-4 geometric-card p-6 border-none bg-sky-600 text-white shadow-lg shadow-sky-100">
          <p className="text-[10px] font-bold uppercase tracking-wider opacity-60">Available Balance</p>
          <div className="mt-4">
             <h3 className="text-3xl md:text-4xl font-bold tabular-nums">$142.50</h3>
             <p className="text-xs font-medium opacity-80 mt-2 text-sky-50">Ready for use today</p>
          </div>
          <div className="mt-6 flex gap-2">
            <div className="bg-white/20 p-2 rounded-lg">
              <CreditCard className="w-4 h-4" />
            </div>
            <span className="text-xs font-bold self-center">North Hall Cafe</span>
          </div>
        </div>

        <div className="col-span-1 md:col-span-4 geometric-card p-6">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Monthly Usage</p>
          <div className="mt-4 flex items-end gap-3">
            <h3 className="text-3xl md:text-4xl font-bold text-slate-800">72%</h3>
            <span className="text-emerald-500 text-xs font-bold mb-1 flex items-center gap-1">
              <ArrowUpRight className="w-3 h-3" />
              On Track
            </span>
          </div>
          <div className="mt-6 h-2 w-full bg-slate-100 rounded-full overflow-hidden">
            <div className="h-full bg-primary rounded-full" style={{ width: '72%' }}></div>
          </div>
        </div>

        {/* Transactions */}
        <div className="col-span-1 md:col-span-12 bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden min-h-[300px]">
          <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
            <h3 className="text-sm font-bold text-slate-700 flex items-center gap-2">
              <History className="w-4 h-4 text-emerald-500" />
              Recent Dining Activity
            </h3>
            <button className="text-[10px] font-bold text-secondary uppercase hover:underline">Full Statement</button>
          </div>
          <div className="divide-y divide-slate-50 overflow-x-auto">
            <div className="min-w-[500px]">
              {[
                { label: 'North Hall Commons', type: 'Meal', amount: '-$12.50', time: 'Today, 12:45 PM', status: 'Active' },
                { label: 'The Hub Coffee', type: 'Snack', amount: '-$5.75', time: 'Yesterday, 09:15 AM', status: 'Active' },
                { label: 'Student Wallet Recharge', type: 'Deposit', amount: '+$50.00', time: 'Oct 24, 2025', status: 'Completed' },
              ].map((tx, i) => (
                <div key={i} className="flex px-6 py-4 items-center gap-4 hover:bg-slate-50/50 transition-colors group">
                  <div className={clsx(
                    "w-10 h-10 rounded-xl flex items-center justify-center transition-transform group-hover:scale-105",
                    tx.amount.startsWith('+') ? "bg-emerald-50 text-emerald-600" : "bg-slate-100 text-slate-400"
                  )}>
                    {tx.amount.startsWith('+') ? <ArrowUpRight className="w-5 h-5" /> : <ChefHat className="w-5 h-5" />}
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-slate-800 text-sm">{tx.label}</p>
                    <p className="text-[10px] text-slate-400 font-medium">{tx.time}</p>
                  </div>
                  <div className="text-right">
                    <p className={clsx(
                      "font-bold font-mono",
                      tx.amount.startsWith('+') ? "text-emerald-600" : "text-slate-800"
                    )}>{tx.amount}</p>
                    <span className={clsx(
                      "text-[9px] font-bold uppercase px-2 py-0.5 rounded-full",
                      tx.status === 'Completed' ? "bg-emerald-100 text-emerald-700" : "bg-sky-100 text-sky-700"
                    )}>{tx.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
