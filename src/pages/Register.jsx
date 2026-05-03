import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../lib/api';
import { UtensilsCrossed, User, Phone, Mail, Lock, UserPlus, Loader2 } from 'lucide-react';

export default function Register() {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    if (formData.password.length < 8) {
      return setError('Password must be at least 8 characters long.');
    }

    setLoading(true);
    try {
      await api.post('/api/auth/register', formData);
      navigate('/login', { state: { message: 'Registration successful! Please login.' } });
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.id]: e.target.value }));
  };

  return (
    <div className="min-h-screen auth-background flex items-center justify-center p-6">
      <div className="w-full max-w-[420px] flex flex-col gap-8">
        <div className="text-center space-y-3">
          <div className="flex justify-center mb-6">
            <div className="w-14 h-14 bg-primary rounded-2xl flex items-center justify-center text-white font-bold text-2xl shadow-lg shadow-emerald-100">C</div>
          </div>
          <h1 className="text-2xl font-bold text-slate-800 tracking-tight">Create Dining Account</h1>
          <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Join our university food network today</p>
        </div>

        <div className="bg-white rounded-3xl p-8 shadow-modal border border-slate-200">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400 ml-1" htmlFor="fullName">Full Name</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                <input
                  id="fullName"
                  type="text"
                  required
                  placeholder="John Doe"
                  className="geometric-input w-full pl-11 py-3"
                  value={formData.fullName}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400 ml-1" htmlFor="phone">Phone Number</label>
              <div className="relative">
                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                <input
                  id="phone"
                  type="tel"
                  required
                  placeholder="+1 (555) 000-0000"
                  className="geometric-input w-full pl-11 py-3"
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400 ml-1" htmlFor="email">University Email</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                <input
                  id="email"
                  type="email"
                  required
                  placeholder="student@university.edu"
                  className="geometric-input w-full pl-11 py-3"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400 ml-1" htmlFor="password">Security Key</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                <input
                  id="password"
                  type="password"
                  required
                  placeholder="••••••••"
                  className="geometric-input w-full pl-11 py-3 text-sm focus:ring-4 focus:ring-primary/10 focus:border-primary outline-none transition-all"
                  value={formData.password}
                  onChange={handleChange}
                />
              </div>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter px-1">Security requirement: min 8 chars</p>
            </div>

            {error && (
              <div className="p-3 rounded-xl bg-red-50 text-red-600 text-[10px] font-bold uppercase tracking-wider text-center border border-red-100">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full mt-4 py-3.5 bg-primary text-white rounded-full font-bold flex items-center justify-center gap-2 shadow-lg shadow-emerald-100 hover:bg-primary-hover active:scale-[0.98] transition-all disabled:opacity-50"
            >
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : (
                <>
                  Create Account
                  <UserPlus className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          <footer className="mt-8 pt-6 border-t border-slate-100 text-center">
            <p className="text-sm text-slate-500 font-medium">
              Already enrolled?{' '}
              <Link to="/login" className="text-secondary font-bold hover:underline">Sign in instead</Link>
            </p>
          </footer>
        </div>
      </div>
    </div>
  );
}
