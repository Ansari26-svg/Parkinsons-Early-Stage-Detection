import urllib.request, json, numpy as np

sr = 44100
t = np.linspace(0, 3.0, sr*3)
f0 = 154.0 + 8.0 * np.sin(2*np.pi*5.5*t)
samples = (0.5 * np.sin(2*np.pi*f0*t) * (1 + 0.3*np.sin(2*np.pi*4.8*t))).tolist()

try:
    login = urllib.request.urlopen(urllib.request.Request(
        'http://localhost:8000/api/auth/login',
        data=json.dumps({'email':'demo@tremorvision.org', 'password':'demo123'}).encode(),
        headers={'Content-Type':'application/json'}
    )).read()
    token = json.loads(login)['access_token']

    data = json.dumps({'audio_samples': samples, 'sample_rate': sr, 'simulated_mode': False}).encode()
    req = urllib.request.Request(
        'http://localhost:8000/api/analyze/voice',
        data=data,
        headers={'Content-Type': 'application/json', 'Authorization': f'Bearer {token}'}
    )
    res = json.loads(urllib.request.urlopen(req).read().decode('utf-8'))
    print("SUCCESS:")
    print('RISK_SCORE:', res['risk_score'], 'STATUS:', res['status'])
except Exception as e:
    print("FAILED:", e)
    if hasattr(e, 'read'):
        print("DETAIL:", e.read().decode())
