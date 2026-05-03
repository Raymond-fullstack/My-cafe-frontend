import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../lib/api';
import { UtensilsCrossed, Mail, Lock, LogIn, Loader2 } from 'lucide-react';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const { data } = await api.post('/api/auth/login', { email, password });
      login(data.token, data.user);
      
      // Redirect based on role
      if (data.user.role === 'MANAGER') navigate('/manager/users');
      else if (['STAFF', 'CASHIER'].includes(data.user.role)) navigate('/dashboard');
      else navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen auth-background flex items-center justify-center p-6">
      <div className="w-full max-w-[400px] flex flex-col gap-8">
        <div className="text-center space-y-3">
          <div className="flex justify-center mb-6">
            <div className="w-14 h-14 bg-primary rounded-2xl flex items-center justify-center text-white font-bold text-2xl shadow-lg shadow-emerald-100">C</div>
          </div>
          <h1 className="text-2xl font-bold text-slate-800 tracking-tight">Access Dining Portal</h1>
          <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Please sign in to your university account</p>
        </div>

        <div className="bg-white rounded-3xl p-8 shadow-modal border border-slate-200">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400 ml-1" htmlFor="email">
                University Email
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                <input
                  id="email"
                  type="email"
                  required
                  placeholder="name@university.edu"
                  className="geometric-input w-full pl-11 py-3"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between items-center px-1">
                <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400" htmlFor="password">
                  Security Pass
                </label>
                <Link to="#" className="text-[11px] font-bold text-secondary hover:underline">Forgot ID?</Link>
              </div>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                <input
                  id="password"
                  type="password"
                  required
                  placeholder="••••••••"
                  className="geometric-input w-full pl-11 py-3"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>

            {error && (
              <div className="p-3 rounded-xl bg-red-50 text-red-600 text-[10px] font-bold uppercase tracking-wider text-center border border-red-100">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 bg-primary text-white rounded-full font-bold flex items-center justify-center gap-2 shadow-lg shadow-emerald-100 hover:bg-primary-hover active:scale-[0.98] transition-all disabled:opacity-50"
            >
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : (
                <>
                  Enter Dashboard
                  <LogIn className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-slate-100 text-center">
            <p className="text-sm text-slate-500 font-medium">
              New student?{' '}
              <Link to="/register" className="text-secondary font-bold hover:underline">Register Account</Link>
            </p>
          </div>
        </div>
        
        <footer className="text-center text-slate-300 text-[10px] font-bold uppercase tracking-widest">
          University Dining Services Security Core
        </footer>
      </div>
    </div>
  );
}
