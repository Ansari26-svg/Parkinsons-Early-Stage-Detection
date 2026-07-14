# Tremor Vision Engine v4.0 (MDS Bayesian Prodromal Suite)
**Multimodal Parkinson’s Disease Tele-Neurology & Biomarker Assessment Platform**

Welcome to the **Tremor Vision Engine**, an enterprise-grade digital health application engineered for the non-invasive, objective detection of **prodromal and early-stage Parkinson's Disease (PD)**. By utilizing pure **classical digital signal processing** (`numpy`, `scipy`) and **MDS-Validated Bayesian Likelihood Ratio (LR) Mathematics**, our engine evaluates physiological biomarkers across five clinical modalities without requiring external AI APIs or GPU clusters.

---

## 🚀 Key Features & Early Detection Focus

* **1. Acoustic / Voice Analysis**: Detects sub-clinical vocal cord instability, measuring cycle-to-cycle pitch perturbation (**Jitter %**), amplitude perturbation (**Shimmer %**), and glottal turbulence (**HNR dB**).
* **2. Kinematic Spiral Drawing**: Captures high-frequency $(x, y, t)$ coordinates on HTML5 Canvas to calculate radial error (RMSE) and isolate the **4–8 Hz Parkinsonian resting/action tremor band** using Fast Fourier Transforms (FFT).
* **3. Finger Tapping Arrhythmology**: Evaluates motor timing irregularity ($CV$) and neuromuscular fatigue slope via linear regression over a 15-second alternate tapping test.
* **4. Postural Tremor Accelerometry**: Applies 4th-order zero-phase Butterworth bandpass filtering (4–6 Hz) to quantify micro-oscillations and distinguish PD tremor from benign physiological tremor.
* **5. MDS Bayesian Prodromal Suite**: Evaluates 15 validated MDS risk and protective markers across 4 clinical domains (Genetics & Family Tree, Environmental Toxins like pesticides/TBI, Protective Inverse Markers like caffeine/coffee and smoking, and Autonomic/Sleep signs like RBD and hyposmia).
* **6. Multi-Modal Risk Index (PRI)**: Synthesizes all 5 biomarkers into a unified 0–100 risk score with clinical risk stratification (Normal, Prodromal Watch, High Early-Stage Risk, Critical).

---

## 🛠️ Technology Stack
* **Backend**: Python 3.10+, FastAPI, Uvicorn, PyJWT, Passlib (Bcrypt), NumPy, SciPy.
* **Frontend**: React 18+, Vite, Tailwind CSS, Lucide Icons, Recharts / Custom Canvas UI.
* **Design System**: Glassmorphism cards, Neuro-Indigo & Bio-Emerald palettes, and a **Dark / Light / High-Contrast Clinical** theme toggle.

---

## 📦 Quickstart & Local Setup

### 1. Start the Backend Server (FastAPI)
Open a terminal in the project root and navigate to the `backend/` directory:

```bash
cd C:\Users\Ayesha Fathima\.gemini\antigravity\scratch\tremor-vision-engine\backend

# Install Python dependencies
pip install -r requirements.txt

# Start the FastAPI server with hot-reload
uvicorn server:app --reload --port 8000
```
*The backend API will be running at `http://localhost:8000`.*  
*API Documentation (Swagger UI) is available at `http://localhost:8000/docs`.*

---

### 2. Start the Frontend Application (React + Vite)
Open a second terminal window and navigate to the `frontend/` directory:

```bash
cd C:\Users\Ayesha Fathima\.gemini\antigravity\scratch\tremor-vision-engine\frontend

# Install Node modules
npm install

# Start the Vite development server
npm run dev
```
*The web application will be accessible at `http://localhost:5173`.*

---

## 🔑 Demo Credentials for Instant Evaluation
To explore the platform immediately without registering a new account, use our pre-seeded clinical evaluation account:

* **Email:** `demo@tremorvision.org`
* **Password:** `demo123`
* *Or simply click the **"One-Click Demo Login"** button on the login screen!*

---

## 📊 Performing an Early Detection Assessment

1. **Dashboard Overview**: Review the patient profile, risk gauge, and historical trends.
2. **Launch Modalities**: Click on any of the 5 assessment cards:
   * **Voice**: Click Record (or Simulate Audio) to analyze vocal perturbation.
   * **Spiral**: Use your mouse, touchpad, or stylus to trace the blue reference spiral from center to edge.
   * **Tapping**: Alternately click the Left and Right target pads (or press keyboard keys `F` and `J`) as fast and rhythmically as possible for 15 seconds.
   * **Postural Tremor**: Place your device on a table or hold steady (uses DeviceMotion on mobile/laptops or desktop steadiness simulation) for 10 seconds.
   * **Questionnaire**: Answer the 10 prodromal motor and non-motor screening questions.
3. **Generate Tele-Neurology Report**: Click **"Clinical Report"** in the sidebar to generate a comprehensive, exportable diagnostic summary with radar charts and neurologist recommendations!
