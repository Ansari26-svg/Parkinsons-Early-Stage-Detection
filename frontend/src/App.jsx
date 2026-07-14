import React, { useState, useEffect } from 'react';
import api from './lib/api';
import { AuthProvider, useAuth } from './lib/auth';
import { ThemeProvider } from './lib/theme';
import Layout from './components/Layout';

import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import ReportView from './pages/ReportView';

import VoiceModule from './components/VoiceModule';
import SpiralModule from './components/SpiralModule';
import TappingModule from './components/TappingModule';
import PosturalModule from './components/PosturalModule';
import QuestionnaireModule from './components/QuestionnaireModule';
import ScreeningModule from './components/ScreeningModule';
import VideoModule from './components/VideoModule';

function MainApp() {
  const { user, loading } = useAuth();
  const [authMode, setAuthMode] = useState('login'); // 'login' | 'register'
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sessionModalities, setSessionModalities] = useState({});

  useEffect(() => {
    if (user) {
      api.get('/assessments').then(res => {
        if (res.data && res.data.length > 0 && res.data[0].modalities) {
          setSessionModalities(res.data[0].modalities);
        }
      }).catch(err => console.error('Could not load baseline modalities:', err));
    }
  }, [user]);

  if (loading) {
    return (
      <div className="min-h-screen bg-neuro-900 flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-neuro-indigo to-neuro-cyan animate-spin flex items-center justify-center" />
          <span className="text-sm font-semibold text-neuro-300">Loading Tremor Vision Engine v4.0...</span>
        </div>
      </div>
    );
  }

  if (!user) {
    return authMode === 'login' ? (
      <Login onSwitchToRegister={() => setAuthMode('register')} />
    ) : (
      <Register onSwitchToLogin={() => setAuthMode('login')} />
    );
  }

  const handleModuleComplete = async (modId, data) => {
    console.log(`Completed ${modId}:`, data);
    const updated = { ...sessionModalities, [modId]: data };
    if (modId === 'questionnaire' || modId === 'mds_prodromal') {
      updated.questionnaire = data;
      updated.mds_prodromal = data;
    }
    setSessionModalities(updated);

    // Automatically save dynamic session to backend history so scores update instantly!
    try {
      const payload = {
        voice_res: updated.voice || null,
        spiral_res: updated.spiral || null,
        tapping_res: updated.tapping || null,
        postural_res: updated.postural || null,
        questionnaire_res: updated.questionnaire || null,
        mds_res: updated.mds_prodromal || null,
        screening_res: updated.screening || null,
        video_res: updated.video || null
      };
      await api.post('/assessments', payload);
      console.log('Dynamic assessment auto-saved to history!');
    } catch (err) {
      console.error('Failed to auto-save assessment:', err);
    }
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard setActiveTab={setActiveTab} />;
      case 'screening':
        return <ScreeningModule onComplete={handleModuleComplete} setActiveTab={setActiveTab} />;
      case 'video':
        return <VideoModule onComplete={handleModuleComplete} setActiveTab={setActiveTab} />;
      case 'voice':
        return <VoiceModule onComplete={handleModuleComplete} setActiveTab={setActiveTab} />;
      case 'spiral':
        return <SpiralModule onComplete={handleModuleComplete} setActiveTab={setActiveTab} />;
      case 'tapping':
        return <TappingModule onComplete={handleModuleComplete} setActiveTab={setActiveTab} />;
      case 'postural':
        return <PosturalModule onComplete={handleModuleComplete} setActiveTab={setActiveTab} />;
      case 'questionnaire':
        return <QuestionnaireModule onComplete={handleModuleComplete} setActiveTab={setActiveTab} />;
      case 'report':
        return <ReportView setActiveTab={setActiveTab} />;
      default:
        return <Dashboard setActiveTab={setActiveTab} />;
    }
  };

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
      {renderContent()}
    </Layout>
  );
}

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }
  componentDidCatch(error, errorInfo) {
    console.error("Clinical Engine Error Boundary Caught:", error, errorInfo);
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-neuro-900 flex items-center justify-center p-6 text-neuro-100 font-sans">
          <div className="max-w-lg w-full bg-neuro-800/90 border-2 border-rose-500/50 rounded-2xl p-8 shadow-2xl text-center">
            <div className="w-16 h-16 rounded-2xl bg-rose-500/20 text-rose-400 border border-rose-500/30 flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl font-bold">⚠</span>
            </div>
            <h2 className="text-xl font-bold text-white mb-2">Engine Session Recovery</h2>
            <p className="text-xs text-neuro-300 mb-4 leading-relaxed">
              The clinical interface encountered a temporary synchronization hiccup. We have preserved your diagnostic telemetry.
            </p>
            {this.state.error && (
              <div className="mb-6 p-3.5 rounded-xl bg-black/80 border border-rose-500/40 text-left overflow-auto max-h-48 shadow-inner text-xs font-mono">
                <div className="font-bold text-rose-400 pb-1.5 border-b border-rose-500/30 mb-1.5 break-all">
                  {this.state.error.toString()}
                </div>
                <div className="text-[10px] text-neuro-300 whitespace-pre-wrap leading-relaxed">
                  {this.state.errorInfo?.componentStack || this.state.error.stack || ""}
                </div>
              </div>
            )}
            <div className="space-y-3">
              <button
                onClick={() => {
                  this.setState({ hasError: false, error: null });
                  window.location.reload();
                }}
                className="w-full py-3 bg-gradient-to-r from-neuro-indigo to-neuro-cyan hover:from-indigo-600 hover:to-cyan-500 text-white font-bold rounded-xl shadow-lg shadow-neuro-indigo/30 transition-all text-sm flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>🔄 Return to Command Center</span>
              </button>
              <button
                onClick={() => {
                  localStorage.clear();
                  sessionStorage.clear();
                  this.setState({ hasError: false, error: null });
                  window.location.reload();
                }}
                className="w-full py-2.5 bg-neuro-900/80 hover:bg-rose-500/20 text-rose-400 hover:text-rose-300 border border-rose-500/30 rounded-xl transition-all text-xs font-semibold cursor-pointer"
              >
                ⚡ Full System Reset & Clear Cache
              </button>
            </div>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <ErrorBoundary>
          <MainApp />
        </ErrorBoundary>
      </AuthProvider>
    </ThemeProvider>
  );
}
