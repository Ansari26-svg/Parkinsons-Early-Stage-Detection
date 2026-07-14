import React, { useState } from 'react';
import { useAuth } from '../lib/auth';
import { Activity, ShieldAlert, User, Lock, Mail, Calendar, ArrowLeft } from 'lucide-react';

export default function Register({ onSwitchToLogin }) {
  const { register } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [age, setAge] = useState(60);
  const [gender, setGender] = useState('Male');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await register(email, password, name, parseInt(age), gender);
    } catch (err) {
      setError(err.response?.data?.detail || 'Registration failed. Try another email.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-neuro-900 via-[#0d1322] to-neuro-900 relative overflow-hidden">
      <div className="w-full max-w-md glass-panel p-8 relative z-10 border border-neuro-700/80 shadow-2xl">
        <button
          onClick={onSwitchToLogin}
          className="flex items-center gap-1.5 text-xs text-neuro-400 hover:text-white mb-6 transition-colors"
        >
          <ArrowLeft size={16} />
          <span>Back to Login</span>
        </button>

        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold text-white tracking-tight">Create Patient / Evaluator Account</h1>
          <p className="text-sm text-neuro-400 mt-1">
            Enroll in Tremor Vision Early Detection Suite
          </p>
        </div>

        {error && (
          <div className="mb-6 p-3.5 bg-rose-500/10 border border-rose-500/30 rounded-xl flex items-center gap-3 text-rose-400 text-sm">
            <ShieldAlert className="w-5 h-5 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-neuro-300 mb-1.5">Full Name / Clinical Identifier</label>
            <div className="relative">
              <User className="w-5 h-5 text-neuro-500 absolute left-3.5 top-3" />
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Dr. Arthur Hastings / Patient #1029"
                className="input-field pl-11"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-neuro-300 mb-1.5">Email Address</label>
            <div className="relative">
              <Mail className="w-5 h-5 text-neuro-500 absolute left-3.5 top-3" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="evaluator@tremorvision.org"
                className="input-field pl-11"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-neuro-300 mb-1.5">Age</label>
              <div className="relative">
                <Calendar className="w-5 h-5 text-neuro-500 absolute left-3.5 top-3" />
                <input
                  type="number"
                  min="18"
                  max="110"
                  required
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  className="input-field pl-11"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-neuro-300 mb-1.5">Gender</label>
              <select
                value={gender}
                onChange={(e) => setGender(e.target.value)}
                className="input-field"
              >
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-neuro-300 mb-1.5">Password</label>
            <div className="relative">
              <Lock className="w-5 h-5 text-neuro-500 absolute left-3.5 top-3" />
              <input
                type="password"
                required
                minLength="6"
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
            className="btn-primary w-full py-3 mt-4 font-semibold text-base"
          >
            {loading ? 'Registering...' : 'Enroll & Launch Platform'}
          </button>
        </form>
      </div>
    </div>
  );
}
