import React, { useState } from 'react';
import { useAuth } from '../lib/auth';
import { Activity, ShieldAlert, Zap, Lock, Mail, ArrowRight, Sparkles } from 'lucide-react';

export default function Login({ onSwitchToRegister }) {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password);
    } catch (err) {
      setError(err.response?.data?.detail || 'Login failed. Please check credentials.');
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = async () => {
    setError('');
    setLoading(true);
    try {
      await login('demo@tremorvision.org', 'demo123');
    } catch (err) {
      setError('Demo account error. Make sure backend is running on port 8000!');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-neuro-900 via-[#0d1322] to-neuro-900 relative overflow-hidden">
      {/* Background Decorative Glows */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-neuro-indigo/20 rounded-full blur-3xl pointer-events-none animate-pulse-slow" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-neuro-cyan/20 rounded-full blur-3xl pointer-events-none animate-pulse-slow" />

      <div className="w-full max-w-md glass-panel p-8 relative z-10 border border-neuro-700/80 shadow-2xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-neuro-indigo to-neuro-cyan flex items-center justify-center mx-auto mb-4 shadow-lg shadow-neuro-indigo/30 animate-float">
            <Activity className="w-9 h-9 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Tremor Vision Engine v4.0</h1>
          <p className="text-sm text-neuro-400 mt-1">
            Multimodal Tele-Neurology & Early PD Detection Suite
          </p>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="mb-6 p-3.5 bg-rose-500/10 border border-rose-500/30 rounded-xl flex items-center gap-3 text-rose-400 text-sm">
            <ShieldAlert className="w-5 h-5 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* One-Click Demo Button */}
        <button
          type="button"
          onClick={handleDemoLogin}
          disabled={loading}
          className="w-full mb-6 py-3 bg-gradient-to-r from-emerald-600/80 to-teal-600/80 hover:from-emerald-600 hover:to-teal-600 border border-emerald-500/40 rounded-xl text-white font-semibold flex items-center justify-center gap-2.5 shadow-lg shadow-emerald-500/20 transition-all active:scale-95 group"
        >
          <Sparkles className="w-5 h-5 text-yellow-300 animate-spin" style={{ animationDuration: '4s' }} />
          <span>One-Click Demo Evaluation Login</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>

        <div className="relative flex py-3 items-center mb-6">
          <div className="flex-grow border-t border-neuro-800"></div>
          <span className="flex-shrink mx-4 text-xs font-semibold text-neuro-500 uppercase">Or sign in with email</span>
          <div className="flex-grow border-t border-neuro-800"></div>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-neuro-300 mb-1.5">Email Address</label>
            <div className="relative">
              <Mail className="w-5 h-5 text-neuro-500 absolute left-3.5 top-3" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="doctor@neurology.org"
                className="input-field pl-11"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-neuro-300 mb-1.5">Password</label>
            <div className="relative">
              <Lock className="w-5 h-5 text-neuro-500 absolute left-3.5 top-3" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="input-field pl-11"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full py-3 mt-2 font-semibold text-base"
          >
            {loading ? 'Authenticating...' : 'Sign In to Command Center'}
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-neuro-400">
          New patient or clinical evaluator?{' '}
          <button
            onClick={onSwitchToRegister}
            className="text-neuro-cyan hover:text-white font-medium underline transition-colors"
          >
            Register Account
          </button>
        </div>
      </div>
    </div>
  );
}
