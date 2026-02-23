import React, { useState, useEffect } from 'react';
import {
  calculateNameMatch,
  calculateZodiacMatch,
  zodiacSigns,
  getLoveSummary,
  calculateFlamesMatch,
  flamesMap
} from './utils/loveLogic';
import { supabase } from './supabaseClient';

const App = () => {
  const [mode, setMode] = useState('names'); // 'names', 'zodiac', 'bioscan', or 'flames'
  const [input1, setInput1] = useState('');
  const [input2, setInput2] = useState('');
  const [calculating, setCalculating] = useState(false);
  const [result, setResult] = useState(null);
  const [scanning, setScanning] = useState(false);

  const handleCalculate = () => {
    if (mode !== 'bioscan' && (!input1 || !input2)) return;

    setCalculating(true);
    setResult(null);

    // Build suspense
    setTimeout(async () => {
      let score = 0;
      if (mode === 'names') {
        score = calculateNameMatch(input1, input2);
      } else if (mode === 'zodiac') {
        score = calculateZodiacMatch(input1, input2);
      } else if (mode === 'flames') {
        score = calculateFlamesMatch(input1, input2);
      } else {
        score = 80 + Math.floor(Math.random() * 20); // High vibes for bioscan
      }

      setResult(score);
      setCalculating(false);

      // Save to Supabase (optional, non-blocking)
      try {
        await supabase.from('matches').insert([
          {
            name1: input1 || 'User 1',
            name2: input2 || 'User 2',
            mode: mode,
            result: score.toString(),
            created_at: new Date().toISOString()
          }
        ]);
      } catch (err) {
        console.error('Supabase error:', err);
      }
    }, 2500);
  };

  const reset = () => {
    setResult(null);
    setInput1('');
    setInput2('');
  };

  return (
    <>
      <div className="bg-hearts">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="heart-particle"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 10}s`,
              fontSize: `${Math.random() * 2 + 1}rem`
            }}
          >
            ❤️
          </div>
        ))}
      </div>

      <header style={{ textAlign: 'center', marginBottom: '1rem' }}>
        <h1 style={{ fontSize: '3rem', color: 'var(--deep-purple)' }}>Amora</h1>
        <p style={{ opacity: 0.8, fontWeight: 300 }}>Love Compatibility Engine</p>
      </header>

      <main className="amora-card">
        {!result && !calculating && (
          <div className="fade-in">
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '2rem' }}>
              {['names', 'zodiac', 'bioscan', 'flames'].map((m) => (
                <button
                  key={m}
                  className={`amora-btn ${mode === m ? '' : 'amora-btn-secondary'}`}
                  onClick={() => { setMode(m); reset(); }}
                  style={{ flex: '1 1 45%', padding: '0.8rem', fontSize: '0.9rem', textTransform: 'capitalize' }}
                >
                  {m === 'bioscan' ? 'Bio-Scan' : m === 'flames' ? 'FLAMES' : m}
                </button>
              ))}
            </div>

            {mode === 'names' || mode === 'flames' ? (
              <>
                <input
                  type="text"
                  placeholder="Your Name"
                  className="neumorphic-input"
                  value={input1}
                  onChange={(e) => setInput1(e.target.value)}
                />
                <input
                  type="text"
                  placeholder="Their Name"
                  className="neumorphic-input"
                  value={input2}
                  onChange={(e) => setInput2(e.target.value)}
                />
              </>
            ) : mode === 'zodiac' ? (
              <>
                <select
                  className="neumorphic-input"
                  value={input1}
                  onChange={(e) => setInput1(e.target.value)}
                >
                  <option value="">Your Sign</option>
                  {zodiacSigns.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
                <select
                  className="neumorphic-input"
                  value={input2}
                  onChange={(e) => setInput2(e.target.value)}
                >
                  <option value="">Their Sign</option>
                  {zodiacSigns.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </>
            ) : (
              <div style={{ textAlign: 'center', padding: '1rem 0' }}>
                <p style={{ marginBottom: '1.5rem', opacity: 0.8 }}>Place both fingers on the heart to sync vibes.</p>
                <div
                  className={`pulse ${scanning ? 'active-scan' : ''}`}
                  style={{
                    fontSize: '4rem',
                    cursor: 'pointer',
                    userSelect: 'none',
                    margin: '0 auto 1.5rem',
                    width: '100px',
                    height: '100px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: 'var(--bg-color)',
                    borderRadius: '50%',
                    boxShadow: scanning ? 'var(--shadow-inset)' : 'var(--shadow-light)'
                  }}
                  onMouseDown={() => setScanning(true)}
                  onMouseUp={() => { setScanning(false); handleCalculate(); }}
                  onTouchStart={() => setScanning(true)}
                  onTouchEnd={() => { setScanning(false); handleCalculate(); }}
                >
                  🧬
                </div>
                {scanning && <div className="floating">Syncing...</div>}
              </div>
            )}

            {mode !== 'bioscan' && (
              <button
                className="amora-btn"
                style={{ background: 'var(--gold)' }}
                onClick={handleCalculate}
                disabled={!input1 || !input2}
              >
                Check {mode === 'flames' ? 'FLAMES' : 'Compatibility'} ✨
              </button>
            )}
          </div>
        )}

        {calculating && (
          <div style={{ textAlign: 'center', padding: '3rem 0' }}>
            <div style={{ fontSize: '5rem', marginBottom: '1rem' }} className="pulse">❤️</div>
            <h2 className="floating">Analyzing Vibes...</h2>
            <div style={{ marginTop: '2rem', height: '4px', background: '#eee', borderRadius: '2px', overflow: 'hidden' }}>
              <div style={{ width: '60%', height: '100%', background: 'var(--primary-pink)', animation: 'progress 2s linear infinite' }}></div>
            </div>
          </div>
        )}

        {result !== null && !calculating && (
          <div style={{ textAlign: 'center' }} className="fade-in">
            {mode === 'flames' ? (
              <div style={{ padding: '1rem 0' }}>
                <div style={{ fontSize: '6rem', marginBottom: '1rem' }}>{flamesMap[result].emoji}</div>
                <h2 style={{ fontSize: '2.5rem', color: flamesMap[result].color, marginBottom: '0.5rem' }}>{flamesMap[result].label}</h2>
                <p style={{ opacity: 0.7, marginBottom: '2rem' }}>The FLAMES have spoken!</p>
              </div>
            ) : (
              <div style={{ position: 'relative', display: 'inline-block', marginBottom: '2rem' }}>
                <div style={{ fontSize: '6rem', fontWeight: 800, color: 'var(--deep-purple)' }}>{result}%</div>
                <div style={{ fontSize: '2rem', position: 'absolute', top: '-10px', right: '-30px' }}>💝</div>
              </div>
            )}

            {mode !== 'flames' && <h2 style={{ marginBottom: '2rem', color: 'var(--deep-purple)' }}>{getLoveSummary(result)}</h2>}

            <button className="amora-btn" onClick={reset}>
              Try Again 🔄
            </button>
            <button className="amora-btn amora-btn-secondary" style={{ marginTop: '1rem' }}>
              Share Result 📸
            </button>
          </div>
        )}
      </main>

      <div className="footer-disclaimer">
        For entertainment purposes only. This app does not provide real relationship advice.
      </div>

      <style>{`
        .fade-in { animation: fadeIn 0.5s ease-out; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes progress { from { transform: translateX(-100%); } to { transform: translateX(200%); } }
      `}</style>
    </>
  );
};

export default App;
