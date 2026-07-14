import React, { useState } from 'react';
import { 
  ClipboardCheck, ShieldCheck, AlertTriangle, ArrowRight, 
  User, Clock, Pill, CheckCircle2, Activity, Sparkles, HeartPulse, FileText 
} from 'lucide-react';
import confetti from 'canvas-confetti';

export default function ScreeningModule({ onComplete, setActiveTab }) {
  const [age, setAge] = useState(62);
  const [sex, setSex] = useState('Male');
  const [hand, setHand] = useState('Right');
  const [medState, setMedState] = useState('OFF');
  
  // Exclusionary criteria
  const [dbsActive, setDbsActive] = useState(false);
  const [acuteStroke, setAcuteStroke] = useState(false);
  const [essentialTremor, setEssentialTremor] = useState(false);
  const [caffeineRecent, setCaffeineRecent] = useState(false);
  
  const [submitted, setSubmitted] = useState(false);
  const [result, setResult] = useState(null);

  const handleVerify = (e) => {
    e.preventDefault();
    
    // Calculate triage status & recommendations
    let warnings = [];
    let status = "Ready to Proceed (Clear Physiological Baseline)";
    let score = 100;
    
    if (acuteStroke) {
      warnings.push({
        title: "Arthritis / Past Stroke / Joint Pain",
        layman: "Because you have joint stiffness or a past stroke, if your drawing or tapping is slightly slow during the test, our AI knows it is from your joints/muscles—not Parkinson's disease!",
        doctor: "Severe acute cerebrovascular or musculoskeletal comorbidity reported. Kinematic scores (Spiral/Tapping) may reflect orthopaedic/structural impairment rather than dopaminergic deficit."
      });
      status = "Ready to Proceed (Note: Other Health Factors Present)";
      score -= 25;
    }
    if (dbsActive) {
      warnings.push({
        title: "Implanted Brain Pacemaker (DBS)",
        layman: "Because your brain pacemaker is turned on, your hand shaking will naturally be calmed down by the device during the test.",
        doctor: "Active Deep Brain Stimulation (DBS) detected. High-frequency electrical suppression will artificially lower 4-8 Hz tremor energy."
      });
      status = "Ready to Proceed (Note: Brain Pacemaker Active)";
      score -= 15;
    }
    if (essentialTremor) {
      warnings.push({
        title: "Known Essential Tremor (Benign Shaking)",
        layman: "Because you already have benign hereditary hand shaking, our AI will specifically check the speed difference between harmless shaking and Parkinson's tremor.",
        doctor: "Known Essential Tremor (ET) diagnosis. Differentiation between 6-12 Hz postural ET and 4-8 Hz resting Parkinsonian tremor will be prioritized by FFT analysis."
      });
      status = "Ready to Proceed (Note: Other Health Factors Present)";
    }
    if (caffeineRecent) {
      warnings.push({
        title: "Recent Coffee, Energy Drinks, or Alcohol",
        layman: "Because you had coffee, tea, or alcohol recently, your hands or voice might temporarily be a little jittery or calmer than usual.",
        doctor: "Recent caffeine/stimulant intake (<4 hours). Autonomic tremor amplitude and vocal shimmer may exhibit transient physiological attenuation or rebound."
      });
      status = "Ready to Proceed (Note: Other Health Factors Present)";
    }

    let laymanSummary = "You are in great shape to begin! No interfering health conditions or stimulants were reported. Our AI will evaluate your voice and hand steadiness against a clean physiological baseline.";
    if (warnings.length > 0) {
      laymanSummary = "You are ready for your checkup! Since you noted other health conditions (like joint pain, arthritis, a brain pacemaker, or drinking coffee recently), our AI has automatically adjusted its calculations so those things do not cause a false alarm on your Parkinson's score.";
    }

    const screeningData = {
      age: parseInt(age, 10) || 60,
      sex,
      dominant_hand: hand,
      levodopa_state: medState,
      levodopa_label: medState === 'OFF' ? 'OFF State (Unmedicated >12h / Baseline)' : medState === 'ON' ? 'ON State (Medicated / 1-4h post-dose)' : 'Drug-Naïve / Control',
      exclusions: {
        dbs_active: dbsActive,
        acute_stroke_or_arthritis: acuteStroke,
        essential_tremor_dx: essentialTremor,
        recent_caffeine: caffeineRecent
      },
      triage_status: status,
      layman_summary: laymanSummary,
      readiness_score: score,
      warnings,
      timestamp: new Date().toISOString()
    };

    setResult(screeningData);
    setSubmitted(true);
    if (onComplete) onComplete('screening', screeningData);
    
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.7 }
    });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fadeIn">
      {/* Header Card */}
      <div className="glass-panel p-6 md:p-8 border-l-4 border-l-neuro-cyan bg-gradient-to-r from-neuro-900 to-neuro-800/80">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-neuro-indigo to-neuro-cyan flex items-center justify-center shadow-lg shadow-neuro-cyan/20 shrink-0">
              <ClipboardCheck className="w-8 h-8 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-neuro-cyan">
                <span>MDS-UPDRS Standardized Clinical Pipeline</span>
                <span className="bg-neuro-indigo/20 text-neuro-300 px-2 py-0.5 rounded border border-neuro-indigo/30">Step 0 of 6</span>
              </div>
              <h2 className="text-2xl font-extrabold text-white mt-1">
                Patient Clinical Pre-Screening & Levodopa Intake Protocol
              </h2>
              <p className="text-xs text-neuro-300 mt-1">
                Establish baseline demographic variables, exclusionary orthopedic triage, and mandatory dopaminergic ON/OFF medication status before testing.
              </p>
            </div>
          </div>
          <div className="hidden sm:flex flex-col items-end shrink-0">
            <span className="text-[10px] font-bold text-neuro-400 uppercase">MDS Item Grade</span>
            <span className="text-lg font-black text-emerald-400">Step 0 Ready</span>
          </div>
        </div>
      </div>

      {!submitted ? (
        <form onSubmit={handleVerify} className="space-y-6">
          {/* Section 1: Demographics */}
          <div className="glass-panel p-6 border border-neuro-700/80 space-y-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2 border-b border-neuro-800 pb-3">
              <User className="w-5 h-5 text-neuro-cyan" />
              <span>1. Demographics & Physiological Baseline</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-neuro-300 mb-1.5">Patient Age (Years)</label>
                <input 
                  type="number" 
                  min="18" 
                  max="110" 
                  value={age} 
                  onChange={(e) => setAge(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-neuro-900 border border-neuro-700 text-white font-semibold text-sm focus:outline-none focus:border-neuro-cyan"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-neuro-300 mb-1.5">
                  Biological Sex <span className="text-neuro-400 font-normal">(For physiological baseline)</span>
                </label>
                <select 
                  value={sex} 
                  onChange={(e) => setSex(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-neuro-900 border border-neuro-700 text-white font-semibold text-sm focus:outline-none focus:border-neuro-cyan"
                >
                  <option value="Male">Male (Baseline prior odds: 1.5x)</option>
                  <option value="Female">Female (Baseline prior odds: 1.0x)</option>
                  <option value="Other">Other / Intersex</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-neuro-300 mb-1.5">
                  Dominant Hand <span className="text-amber-400 font-normal">(The hand you normally write/eat with)</span>
                </label>
                <select 
                  value={hand} 
                  onChange={(e) => setHand(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-neuro-900 border border-neuro-700 text-white font-semibold text-sm focus:outline-none focus:border-neuro-cyan"
                >
                  <option value="Right">Right Hand (You write with your right hand)</option>
                  <option value="Left">Left Hand (You write with your left hand)</option>
                  <option value="Ambidextrous">Ambidextrous (You use both hands equally)</option>
                </select>
              </div>
            </div>
          </div>

          {/* Section 2: Levodopa Med State */}
          <div className="glass-panel p-6 border border-neuro-700/80 space-y-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2 border-b border-neuro-800 pb-3">
              <Pill className="w-5 h-5 text-purple-400" />
              <span>2. Mandatory Dopaminergic Medication State (MDS Trial Protocol)</span>
            </h3>
            <p className="text-xs text-amber-300 font-medium leading-relaxed bg-neuro-900/80 p-3 rounded-xl border border-neuro-800">
              💡 <strong className="text-white">What does this mean?</strong> Are you currently taking Parkinson's disease medications (like Levodopa, Sinemet, or Dopamine Agonists)? Please select your current medication state below so the AI can evaluate you accurately:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
              <div 
                onClick={() => setMedState('OFF')}
                className={`p-4 rounded-xl border-2 cursor-pointer transition-all flex flex-col justify-between ${
                  medState === 'OFF' ? 'bg-rose-500/10 border-rose-500 text-white shadow-lg shadow-rose-500/10' : 'bg-neuro-900/60 border-neuro-800 text-neuro-400 hover:border-neuro-700'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-rose-400">"OFF" State (Baseline)</span>
                  <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${medState === 'OFF' ? 'border-rose-500 bg-rose-500' : 'border-neuro-600'}`}>
                    {medState === 'OFF' && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                  </div>
                </div>
                <div className="text-xs font-semibold text-white mb-1">Unmedicated &gt; 12 Hours</div>
                <p className="text-[11px] text-neuro-300 leading-snug">
                  <strong>Layman meaning:</strong> You have NOT taken Parkinson's medication in the past 12 hours. This shows your natural baseline.
                </p>
              </div>

              <div 
                onClick={() => setMedState('ON')}
                className={`p-4 rounded-xl border-2 cursor-pointer transition-all flex flex-col justify-between ${
                  medState === 'ON' ? 'bg-emerald-500/10 border-emerald-500 text-white shadow-lg shadow-emerald-500/10' : 'bg-neuro-900/60 border-neuro-800 text-neuro-400 hover:border-neuro-700'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">"ON" State (Medicated)</span>
                  <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${medState === 'ON' ? 'border-emerald-500 bg-emerald-500' : 'border-neuro-600'}`}>
                    {medState === 'ON' && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                  </div>
                </div>
                <div className="text-xs font-semibold text-white mb-1">1–4 Hours Post-Levodopa</div>
                <p className="text-[11px] text-neuro-300 leading-snug">
                  <strong>Layman meaning:</strong> You took your Parkinson's medication 1 to 4 hours ago. This checks how well the medicine is working.
                </p>
              </div>

              <div 
                onClick={() => setMedState('NAIVE')}
                className={`p-4 rounded-xl border-2 cursor-pointer transition-all flex flex-col justify-between ${
                  medState === 'NAIVE' ? 'bg-blue-500/10 border-blue-500 text-white shadow-lg shadow-blue-500/10' : 'bg-neuro-900/60 border-neuro-800 text-neuro-400 hover:border-neuro-700'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-blue-400">Drug-Naïve / Control</span>
                  <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${medState === 'NAIVE' ? 'border-blue-500 bg-blue-500' : 'border-neuro-600'}`}>
                    {medState === 'NAIVE' && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                  </div>
                </div>
                <div className="text-xs font-semibold text-white mb-1">No History of Levodopa</div>
                <p className="text-[11px] text-neuro-300 leading-snug">
                  <strong>Layman meaning:</strong> You do NOT have Parkinson's disease, or you have never taken Parkinson's medication in your life.
                </p>
              </div>
            </div>
          </div>

          {/* Section 3: Exclusionary Triage Checklist */}
          <div className="glass-panel p-6 border border-neuro-700/80 space-y-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2 border-b border-neuro-800 pb-3">
              <AlertTriangle className="w-5 h-5 text-amber-400" />
              <span>3. Exclusionary Triage & Confounding Comorbidities</span>
            </h3>
            <p className="text-xs text-neuro-300">
              💡 <strong className="text-white">What does this mean?</strong> Check any boxes below if they apply to you. These are health conditions or habits (like drinking coffee) that might temporarily affect your hand steadiness or voice during the test:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <label className="flex items-start gap-3 p-3.5 rounded-xl bg-neuro-900/80 border border-neuro-800 cursor-pointer hover:border-neuro-700 transition-all">
                <input 
                  type="checkbox" 
                  checked={dbsActive} 
                  onChange={(e) => setDbsActive(e.target.checked)}
                  className="mt-0.5 rounded text-neuro-cyan focus:ring-0 w-4 h-4 bg-neuro-800 border-neuro-600"
                />
                <div className="text-xs">
                  <span className="font-bold text-white block">Active Deep Brain Stimulation (DBS)</span>
                  <span className="text-amber-300/90 block mt-0.5">👉 Do you have an implanted brain pacemaker / neuro-stimulator?</span>
                  <span className="text-neuro-400 text-[10px] mt-0.5 block">Medical note: Electrical stimulation suppresses 4-8 Hz tremor energy.</span>
                </div>
              </label>

              <label className="flex items-start gap-3 p-3.5 rounded-xl bg-neuro-900/80 border border-neuro-800 cursor-pointer hover:border-neuro-700 transition-all">
                <input 
                  type="checkbox" 
                  checked={acuteStroke} 
                  onChange={(e) => setAcuteStroke(e.target.checked)}
                  className="mt-0.5 rounded text-neuro-cyan focus:ring-0 w-4 h-4 bg-neuro-800 border-neuro-600"
                />
                <div className="text-xs">
                  <span className="font-bold text-white block">Acute Stroke / Severe Upper-Limb Arthritis</span>
                  <span className="text-amber-300/90 block mt-0.5">👉 Do you have severe joint arthritis, stiffness, or past stroke in your arms?</span>
                  <span className="text-neuro-400 text-[10px] mt-0.5 block">Medical note: Orthopedic impairment affects kinematic drawing/tapping speed.</span>
                </div>
              </label>

              <label className="flex items-start gap-3 p-3.5 rounded-xl bg-neuro-900/80 border border-neuro-800 cursor-pointer hover:border-neuro-700 transition-all">
                <input 
                  type="checkbox" 
                  checked={essentialTremor} 
                  onChange={(e) => setEssentialTremor(e.target.checked)}
                  className="mt-0.5 rounded text-neuro-cyan focus:ring-0 w-4 h-4 bg-neuro-800 border-neuro-600"
                />
                <div className="text-xs">
                  <span className="font-bold text-white block">Known Diagnosis of Essential Tremor (ET)</span>
                  <span className="text-amber-300/90 block mt-0.5">👉 Have you been diagnosed with benign hereditary hand shaking?</span>
                  <span className="text-neuro-400 text-[10px] mt-0.5 block">Medical note: FFT analysis will differentiate 6-12 Hz ET from 4-8 Hz PD tremor.</span>
                </div>
              </label>

              <label className="flex items-start gap-3 p-3.5 rounded-xl bg-neuro-900/80 border border-neuro-800 cursor-pointer hover:border-neuro-700 transition-all">
                <input 
                  type="checkbox" 
                  checked={caffeineRecent} 
                  onChange={(e) => setCaffeineRecent(e.target.checked)}
                  className="mt-0.5 rounded text-neuro-cyan focus:ring-0 w-4 h-4 bg-neuro-800 border-neuro-600"
                />
                <div className="text-xs">
                  <span className="font-bold text-white block">Recent Caffeine / Alcohol Intake (&lt; 4h)</span>
                  <span className="text-amber-300/90 block mt-0.5">👉 Have you had coffee, tea, energy drinks, or alcohol in the last 4 hours?</span>
                  <span className="text-neuro-400 text-[10px] mt-0.5 block">Medical note: Stimulants or sedatives cause temporary physiological tremor damping.</span>
                </div>
              </label>
            </div>
          </div>

          <button
            type="submit"
            className="btn-primary w-full py-4 text-base font-bold shadow-xl shadow-neuro-cyan/20 flex items-center justify-center gap-2"
          >
            <ShieldCheck className="w-5 h-5" />
            <span>Verify Clinical Triage & Generate Clearance Certificate</span>
          </button>
        </form>
      ) : (
        <div className="space-y-6 animate-fadeIn">
          {/* Triage Certificate Card */}
          <div className="glass-panel p-6 md:p-8 border-2 border-emerald-500/50 bg-gradient-to-br from-neuro-900 via-neuro-900 to-emerald-950/30">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-neuro-800 pb-6 mb-6">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 shrink-0">
                  <CheckCircle2 className="w-9 h-9" />
                </div>
                <div>
                  <div className="text-xs font-bold text-emerald-400 uppercase tracking-widest flex items-center gap-1.5">
                    <Sparkles size={14} />
                    <span>MDS-UPDRS Step 0 Triage Certificate</span>
                  </div>
                  <h3 className="text-xl font-extrabold text-white mt-1">
                    {result.triage_status}
                  </h3>
                  <p className="text-xs text-neuro-300 mt-0.5">
                    Patient demographic profile and physiological baseline locked for multi-modal signal evaluation.
                  </p>
                </div>
              </div>
              
              <div className="px-5 py-3 rounded-xl bg-neuro-900/90 border border-neuro-700 self-stretch md:self-auto flex md:flex-col justify-between items-center md:items-end">
                <span className="text-xs text-neuro-400 font-bold">MDS Step 0 Readiness</span>
                <span className="text-2xl font-black text-emerald-400">{result.readiness_score}%</span>
              </div>
            </div>

            {/* PROMINENT LAYMAN SUMMARY BOX FOR SENIORS & NON-MEDICOS */}
            <div className="mb-6 p-4 rounded-xl bg-gradient-to-r from-emerald-500/20 via-blue-500/20 to-purple-500/20 border-2 border-emerald-500/40 text-xs text-white shadow-lg">
              <div className="flex items-center gap-2 font-bold text-emerald-400 uppercase tracking-wider mb-1.5 text-sm">
                <Sparkles size={18} className="text-amber-400 shrink-0" />
                <span>👴 What Does This Mean For You? (Simple Summary for Patients &amp; Seniors)</span>
              </div>
              <p className="text-sm text-neuro-100 font-medium leading-relaxed">
                {result.layman_summary}
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              <div className="p-3.5 rounded-xl bg-neuro-900/60 border border-neuro-800">
                <span className="text-[11px] text-neuro-400 uppercase block">Patient Age / Sex</span>
                <span className="text-sm font-bold text-white mt-0.5 block">{result.age} Yrs | {result.sex}</span>
              </div>
              <div className="p-3.5 rounded-xl bg-neuro-900/60 border border-neuro-800">
                <span className="text-[11px] text-neuro-400 uppercase block">Dominant Hand</span>
                <span className="text-sm font-bold text-white mt-0.5 block">{result.dominant_hand} Hand</span>
              </div>
              <div className="p-3.5 rounded-xl bg-neuro-900/60 border border-neuro-800">
                <span className="text-[11px] text-neuro-400 uppercase block">Medication State</span>
                <span className="text-sm font-bold text-purple-400 mt-0.5 block">{result.levodopa_state} State</span>
              </div>
              <div className="p-3.5 rounded-xl bg-neuro-900/60 border border-neuro-800">
                <span className="text-[11px] text-neuro-400 uppercase block">Health Notes / Alerts</span>
                <span className={`text-sm font-bold mt-0.5 block ${result.warnings && result.warnings.length > 0 ? 'text-amber-400' : 'text-emerald-400'}`}>
                  {result.warnings ? result.warnings.length : 0} Note(s)
                </span>
              </div>
            </div>

            {result.warnings && result.warnings.length > 0 && (
              <div className="p-5 rounded-2xl bg-amber-500/10 border border-amber-500/30 space-y-3 mb-6">
                <div className="flex items-center gap-2 text-amber-400 font-bold text-sm uppercase tracking-wider">
                  <AlertTriangle size={18} />
                  <span>Health Conditions Noted (Simple Explanation &amp; Doctor Notes)</span>
                </div>
                <div className="grid grid-cols-1 gap-3">
                  {result.warnings.map((w, idx) => (
                    <div key={idx} className="p-3.5 rounded-xl bg-neuro-900/90 border border-neuro-800 space-y-1.5">
                      <div className="font-bold text-white text-xs flex items-start gap-2">
                        <span className="text-amber-400 shrink-0 mt-0.5">👉 {w.title || 'Note'}:</span>
                        <span className="text-emerald-300 font-normal leading-relaxed">{w.layman || w}</span>
                      </div>
                      {w.doctor && (
                        <div className="text-[11px] text-neuro-400 italic bg-neuro-950/60 p-2 rounded border border-neuro-800/80 leading-snug">
                          <strong className="text-neuro-300 not-italic">🔬 Neurologist Protocol Note: </strong> {w.doctor}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="p-4 rounded-xl bg-neuro-900/80 border border-neuro-700/80 space-y-2 text-xs text-neuro-300 leading-relaxed">
              <div>
                <span className="font-bold text-amber-300">👴 What this means for your medicine: </span>
                <span>Our AI has calibrated all your upcoming checkups based on the fact that your medication state is <strong className="text-white">{result.levodopa_label}</strong>.</span>
              </div>
              <div className="pt-2 border-t border-neuro-800 text-[11px] text-neuro-400 italic">
                <span className="font-bold text-neuro-300 not-italic">🔬 Doctor / Clinical Note: </span>
                All subsequent classical signal processing algorithms (FFT Tremor Power, Autocorrelation HNR, Cadence Decay, and Accelerometer RMS) will now be calibrated against this patient's <span className="text-neuro-200 font-semibold">{result.levodopa_label}</span> profile.
              </div>
            </div>
          </div>

          <div className="flex justify-between items-center pt-2">
            <button
              onClick={() => setSubmitted(false)}
              className="btn-secondary px-6 py-3 text-xs font-semibold"
            >
              <span>Edit Screening Data</span>
            </button>

            <button
              onClick={() => setActiveTab && setActiveTab('video')}
              className="btn-primary px-8 py-4 text-base font-bold shadow-xl shadow-neuro-cyan/30 animate-bounce flex items-center gap-2"
            >
              <span>Continue to Step 1: Webcam Video AI Detection ➔</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
