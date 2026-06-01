import React, { useState, useEffect } from 'react';
import { sessionsData } from './data/sessions_data';
import { capstoneData } from './data/capstone_data';
import { solutionsData } from './data/solutions_data';

function App() {
  // 1. App Navigation State
  const [currentView, setCurrentView] = useState('overview'); // 'overview', 'session', 'playground', 'capstone', 'helper'
  const [selectedSessionIdx, setSelectedSessionIdx] = useState(0);
  
  // 2. Interactive States
  const [labsCompleted, setLabsCompleted] = useState({}); // e.g. { "0_A": true, "0_B": false }
  const [sessionTab, setSessionTab] = useState('lecture'); // 'lecture', 'lab', 'solution'
  const [selectedSolutionFileIdx, setSelectedSolutionFileIdx] = useState(0);
  const [revealedChallenges, setRevealedChallenges] = useState({}); // e.g. { 0: true }
  const [activeCapstoneTrack, setActiveCapstoneTrack] = useState('portfolio'); // 'portfolio', 'business'
  const [activeCapstoneFileIdx, setActiveCapstoneFileIdx] = useState(0);
  const [previewFile, setPreviewFile] = useState(null);
  
  const getPublicUrl = (filename) => {
    const isLocal = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
    const base = isLocal ? 'https://edgestridesweb.netlify.app' : window.location.origin;
    return `${base}/curriculum_docx/${filename}`;
  };

  // 3. Code Playground States
  const [playgroundCode, setPlaygroundCode] = useState('');
  const [playgroundTitle, setPlaygroundTitle] = useState('Sandbox');
  const [srcDoc, setSrcDoc] = useState('');

  // 4. Load presets into Playground
  const loadSessionPreset = (idx) => {
    const session = sessionsData[idx];
    setPlaygroundCode(session.code);
    setPlaygroundTitle(`${session.num} Code-Along Preset`);
    setCurrentView('playground');
  };

  const loadCapstonePreset = (trackKey, fileIdx) => {
    const file = capstoneData[trackKey].pages[fileIdx];
    setPlaygroundCode(file.code);
    setPlaygroundTitle(`${capstoneData[trackKey].title} - ${file.name}`);
    setCurrentView('playground');
  };

  // 5. Update Iframe Render Document
  useEffect(() => {
    let finalRenderCode = playgroundCode;
    
    // Inject stylesheet simulation for Capstone project template pages
    if (finalRenderCode.includes('css/global.css')) {
      const globalCssFile = capstoneData[activeCapstoneTrack].pages.find(p => p.name === 'css/global.css');
      if (globalCssFile) {
        // Substitute link tag with internal style tag
        finalRenderCode = finalRenderCode.replace(
          /<link[^>]*href="[^"]*global\.css"[^>]*>/gi,
          `<style>\n${globalCssFile.code}\n</style>`
        );
      }
    }

    // Inline CSS for session solutions inside playground or wrap HTML fragments
    const sessionMatch = playgroundTitle.match(/Session (\d+) Solution/i);
    if (sessionMatch) {
      const sIdx = parseInt(sessionMatch[1]) - 1;
      const sessionSol = solutionsData[sIdx];
      const isHtmlFragment = finalRenderCode.trim().startsWith('<') && !finalRenderCode.toLowerCase().includes('<html>');
      
      if (isHtmlFragment) {
        let cssCode = '';
        if (sessionSol) {
          sessionSol.files.forEach(f => {
            if (f.name.toLowerCase().includes('.css')) {
              cssCode += `\n${f.code}\n`;
            }
          });
        }
        finalRenderCode = `<!DOCTYPE html>
<html>
<head>
    <style>
        body { font-family: sans-serif; padding: 20px; background: #fafaf9; }
        ${cssCode}
    </style>
</head>
<body>
    ${finalRenderCode}
</body>
</html>`;
      } else if (sessionSol) {
        sessionSol.files.forEach(f => {
          if (f.name.toLowerCase().includes('.css')) {
            const baseName = f.name.split('/').pop();
            const escapedPath = f.name.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&');
            const escapedBase = baseName.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&');
            const regexPath = new RegExp(`<link[^>]*href=["'][^"']*${escapedPath}["'][^>]*>`, 'gi');
            const regexBase = new RegExp(`<link[^>]*href=["'][^"']*${escapedBase}["'][^>]*>`, 'gi');
            finalRenderCode = finalRenderCode.replace(regexPath, `<style>\n${f.code}\n</style>`);
            finalRenderCode = finalRenderCode.replace(regexBase, `<style>\n${f.code}\n</style>`);
          }
        });
      }
    }

    // If it's a CSS file (check title content or structure), wrap it in a visual rendering frame
    const isCssFile = playgroundTitle.toLowerCase().includes('.css') || (!finalRenderCode.trim().startsWith('<') && finalRenderCode.includes('{'));
    if (isCssFile) {
      finalRenderCode = `<!DOCTYPE html>
<html>
<head>
    <style>
        /* Base wrapper styles */
        .preview-header-bar {
            font-family: sans-serif;
            color: #475569;
            margin-bottom: 12px;
            border-bottom: 1px solid #e2e8f0;
            padding-bottom: 8px;
        }
        /* Rendered CSS */
        ${finalRenderCode}
    </style>
</head>
<body style="padding: 20px;">
    <div class="preview-header-bar">
        <h3>Stylesheet Sandbox Live Preview</h3>
        <p style="font-size: 0.82rem; color: #64748b; margin-top: 4px;">The CSS rules loaded are rendering visually below:</p>
    </div>

    <!-- 1. Profile Card Demo -->
    <div class="profile-card">
        <h1>Alex Johnson</h1>
        <h3>Future Software Developer</h3>
        <p>This is a profile card container styled with box model padding, border alignments, and shadow highlights.</p>
    </div>

    <!-- 2. Header and Horizontal Navigation Menu -->
    <div style="margin-top: 24px;">
        <div class="header-container">
            <span class="logo-text">Brand Logo</span>
            <nav class="nav-menu">
                <ul>
                    <li><a href="#">Home Page</a></li>
                    <li><a href="#">About Details</a></li>
                    <li><a href="#">Services</a></li>
                </ul>
            </nav>
        </div>
    </div>

    <!-- 3. Celebration Banner Demo -->
    <div class="celebration-banner" style="margin-top: 24px;">
        <h2>Graduation Celebration!</h2>
        <p>Your responsive layout styling rules apply successfully.</p>
    </div>
</body>
</html>`;
    }

    const delayDebounce = setTimeout(() => {
      setSrcDoc(finalRenderCode);
    }, 400);

    return () => clearTimeout(delayDebounce);
  }, [playgroundCode, activeCapstoneTrack, playgroundTitle]);

  // 5. Solution tab helper data and resets
  useEffect(() => {
    setSelectedSolutionFileIdx(0);
  }, [selectedSessionIdx]);

  const currentSessionSolutions = solutionsData[selectedSessionIdx];
  const solutionFiles = currentSessionSolutions ? currentSessionSolutions.files : [];
  const currentSolutionFile = solutionFiles[selectedSolutionFileIdx] || null;

  const loadSolutionToPlayground = (sessionIdx, fileIdx) => {
    const file = solutionsData[sessionIdx]?.files[fileIdx];
    if (file) {
      setPlaygroundCode(file.code);
      setPlaygroundTitle(`Session ${sessionIdx + 1} Solution - ${file.name}`);
      setCurrentView('playground');
    }
  };

  let solutionPreviewSrcDoc = '';
  if (currentSolutionFile) {
    if (currentSolutionFile.name.endsWith('.html')) {
      let code = currentSolutionFile.code;
      solutionFiles.forEach(f => {
        if (f.name.endsWith('.css')) {
          const relativePath = f.name;
          const escapedPath = relativePath.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&');
          const regex = new RegExp(`<link[^>]*href=["']${escapedPath}["'][^>]*>`, 'gi');
          code = code.replace(regex, `<style>\n${f.code}\n</style>`);
        }
      });
      solutionPreviewSrcDoc = code;
    } else if (currentSolutionFile.name.endsWith('.css')) {
      solutionPreviewSrcDoc = `<!DOCTYPE html>
<html>
<head>
    <style>${currentSolutionFile.code}</style>
</head>
<body style="font-family: sans-serif; padding: 20px; background: #fafaf9; color: #44403c;">
    <h3>Solution Stylesheet Preview: ${currentSolutionFile.name}</h3>
    <p>Below is a visual simulation rendering elements styled with your solution rules:</p>
    <hr style="margin: 15px 0; border: 1px solid #cbd5e1;">
    
    <div class="profile-card" style="margin: 20px auto; max-width: 340px; padding: 20px; border: 2px solid #003366; border-radius: 8px; background: white; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
        <h1 style="color:#003366; margin-bottom:10px; font-size: 24px;">Alex Johnson</h1>
        <h3 style="color:#003366; margin-bottom:10px; font-size: 18px;">Future Software Developer</h3>
        <p style="color:#444444; line-height:1.5; font-size: 14px;">This is a demonstration of how the CSS rule resets margins, establishes padding, and applies custom box-shadow boundaries to card grids.</p>
    </div>

    <div style="margin-top: 30px;">
        <nav>
            <ul style="list-style-type: none; background-color: #003366; padding: 10px; border-radius: 4px;">
                <li style="display: inline-block; margin-right: 15px;"><a href="#" style="color: white; text-decoration: none; font-weight: 600; font-size: 14px;">Home Page</a></li>
                <li style="display: inline-block; margin-right: 15px;"><a href="#" style="color: white; text-decoration: none; font-weight: 600; font-size: 14px;">Favorites Grid</a></li>
            </ul>
        </nav>
    </div>
</body>
</html>`;
    }
  }

  // 6. Complete Labs Counting progress
  const totalLabs = sessionsData.length * 3;
  const completedLabsCount = Object.values(labsCompleted).filter(Boolean).length;

  const toggleLab = (sessionIdx, partKey) => {
    const key = `${sessionIdx}_${partKey}`;
    setLabsCompleted(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const toggleChallenge = (idx) => {
    setRevealedChallenges(prev => ({
      ...prev,
      [idx]: !prev[idx]
    }));
  };

  return (
    <div className="app-container">
      {/* ==============================================================================
         LEFT SIDEBAR NAVIGATION
         ============================================================================== */}
      <aside className="app-sidebar">
        <div className="sidebar-logo">
          <span style={{ fontSize: '1.6rem' }}>⚡</span>
          <span className="sidebar-logo-text">EdgeStrides Learn</span>
        </div>

        <nav className="sidebar-nav">
          <div className="sidebar-nav-title">Navigation</div>
          <span 
            className={`nav-link ${currentView === 'overview' ? 'active' : ''}`}
            onClick={() => setCurrentView('overview')}
          >
            <span>🏠</span> Program Overview
          </span>
          <span 
            className={`nav-link ${currentView === 'playground' ? 'active' : ''}`}
            onClick={() => {
              if (!playgroundCode) {
                // Initialize playground with simple HTML preset
                setPlaygroundCode(sessionsData[0].code);
                setPlaygroundTitle('Sandbox Dashboard');
              }
              setCurrentView('playground');
            }}
          >
            <span>💻</span> Code Playground
          </span>
          <span 
            className={`nav-link ${currentView === 'capstone' ? 'active' : ''}`}
            onClick={() => setCurrentView('capstone')}
          >
            <span>🏆</span> Capstone Projects
          </span>
          <span 
            className={`nav-link ${currentView === 'helper' ? 'active' : ''}`}
            onClick={() => setCurrentView('helper')}
          >
            <span>✓</span> A11y &amp; W3C Checker
          </span>
          <span 
            className={`nav-link ${currentView === 'instructor' ? 'active' : ''}`}
            onClick={() => setCurrentView('instructor')}
          >
            <span>🔑</span> Instructor Resources
          </span>

          <div className="sidebar-nav-title">12 Session Curriculum</div>
          {sessionsData.map((session, idx) => (
            <span
              key={idx}
              className={`nav-link ${currentView === 'session' && selectedSessionIdx === idx ? 'active' : ''}`}
              onClick={() => {
                setSelectedSessionIdx(idx);
                setCurrentView('session');
              }}
            >
              <span className="pill" style={{ marginRight: '4px' }}>S{idx + 1}</span>
              <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {session.title}
              </span>
            </span>
          ))}
        </nav>
      </aside>

      {/* ==============================================================================
         MAIN VIEWPORT
         ============================================================================== */}
      <div className="app-content">
        <header className="app-header">
          <div className="header-page-title">
            {currentView === 'overview' && 'Program Hub'}
            {currentView === 'session' && `Week ${Math.floor(selectedSessionIdx / 2) + 1} | ${sessionsData[selectedSessionIdx].num}`}
            {currentView === 'playground' && `Sandbox | ${playgroundTitle}`}
            {currentView === 'capstone' && 'Capstone Portal'}
            {currentView === 'helper' && 'Accessibility Helper'}
          </div>
          <div className="header-meta">
            Labs: {completedLabsCount} / {totalLabs} Completed ({Math.round((completedLabsCount / totalLabs) * 100)}%)
          </div>
        </header>

        <main className="main-viewport">
          {/* ==============================================================================
             OVERVIEW PANEL
             ============================================================================== */}
          {currentView === 'overview' && (
            <div className="capstone-container">
              <div className="glass-card dashboard-welcome">
                <span className="welcome-badge">Training Hub</span>
                <h1 className="section-title">EdgeStrides Web Design Program</h1>
                <p className="section-subtitle" style={{ marginBottom: '16px' }}>
                  A complete, intensive 6-week Web Design program using **HTML5 and CSS3 only** designed for beginners aged 11–16.
                </p>
                <p style={{ color: 'var(--text-secondary)', maxWidth: '800px' }}>
                  Navigate sessions on the left sidebar to access specific learning objectives, guided lectures, and coding checklists. Open the interactive Code Playground to write layouts and preview them live.
                </p>
                <div className="welcome-actions">
                  <span className="btn btn-primary" onClick={() => { setSelectedSessionIdx(0); setCurrentView('session'); }}>
                    Launch Session 1
                  </span>
                  <span className="btn btn-secondary" onClick={() => { setPlaygroundCode(sessionsData[0].code); setPlaygroundTitle('S1 Preset'); setCurrentView('playground'); }}>
                    Open Code Playground
                  </span>
                </div>
              </div>

              <h2 className="card-title">Curriculum Grid Schedule</h2>
              <div className="dashboard-grid">
                <div className="glass-card">
                  <h3 style={{ color: 'var(--color-teal-glow)', marginBottom: '8px' }}>Weeks 1 - 2: HTML Blueprinting</h3>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                    Session 1: Structural Foundations &amp; VS Code<br />
                    Session 2: Nested Lists &amp; Text Styling<br />
                    Session 3: Links, Paths &amp; Media Assets<br />
                    Session 4: Tables &amp; Structural Semantics
                  </p>
                </div>
                <div className="glass-card">
                  <h3 style={{ color: 'var(--color-blue-glow)', marginBottom: '8px' }}>Weeks 3 - 4: Styles &amp; Flexbox</h3>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                    Session 5: HTML Forms &amp; Inputs Validation<br />
                    Session 6: CSS Box Model Spacings<br />
                    Session 7: Google Typography &amp; Color Ratios<br />
                    Session 8: Flexbox Main/Cross Axis Align
                  </p>
                </div>
                <div className="glass-card">
                  <h3 style={{ color: 'var(--color-indigo)', marginBottom: '8px' }}>Weeks 5 - 6: Responsive &amp; Publish</h3>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                    Session 9: Media Breakpoints Mobile-First<br />
                    Session 10: Multi-page global.css Resets<br />
                    Session 11: Inspector Debugging &amp; a11y Auditing<br />
                    Session 12: Hosting Launch &amp; Project Showcase
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* ==============================================================================
             SESSION COURSE VIEWER PANEL
             ============================================================================== */}
          {currentView === 'session' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {/* Tab Navigation for Session Mode */}
              <div className="tab-row" style={{ marginBottom: '8px' }}>
                <button 
                  className={`tab-btn ${sessionTab === 'lecture' ? 'active' : ''}`}
                  onClick={() => setSessionTab('lecture')}
                >
                  📖 Theory Lecture Manual
                </button>
                <button 
                  className={`tab-btn ${sessionTab === 'lab' ? 'active' : ''}`}
                  onClick={() => setSessionTab('lab')}
                >
                  🧪 Practical Labs &amp; Checklist
                </button>
                <button 
                  className={`tab-btn ${sessionTab === 'solution' ? 'active' : ''}`}
                  onClick={() => {
                    setSessionTab('solution');
                    setSelectedSolutionFileIdx(0);
                  }}
                >
                  🔑 Lab Solutions Code
                </button>
              </div>

              <div className="session-view-grid">
                {sessionTab === 'lecture' && (
                  <>
                    {/* Left Column: Theory Lecture & Code-along */}
                    <div className="session-main-panel">
                      <div className="glass-card">
                        <span className="welcome-badge" style={{ backgroundColor: 'rgba(99, 102, 241, 0.08)', color: 'var(--color-indigo)' }}>
                          {sessionsData[selectedSessionIdx].num} Theory
                        </span>
                        <h2 className="section-title">{sessionsData[selectedSessionIdx].title}</h2>
                        <p style={{ color: 'var(--color-teal-glow)', fontWeight: '600', marginBottom: '16px' }}>
                          {sessionsData[selectedSessionIdx].subtitle}
                        </p>
                        
                        <div style={{ borderTop: '1px solid var(--border-muted)', paddingTop: '16px' }}>
                          <h3 style={{ fontSize: '1.25rem', marginBottom: '12px', color: 'var(--color-teal-glow)' }}>Detailed Lecture &amp; Course Material</h3>
                          <p style={{ fontSize: '1rem', color: 'var(--text-primary)', lineHeight: '1.7', whiteSpace: 'pre-line' }}>
                            {sessionsData[selectedSessionIdx].lecture}
                          </p>
                        </div>
                      </div>

                      <div className="glass-card">
                        <h3 style={{ fontSize: '1.25rem', marginBottom: '12px' }}>Hands-On Code-Along Demonstration</h3>
                        <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '12px' }}>
                          Instructors can walk through this codebase template on the whiteboard, describing how specific tags represent content boxes. Click run to load it in sandbox.
                        </p>
                        <div className="code-box-wrapper">
                          <div className="code-box-header">
                            <span className="code-box-lang">Live Code-Along Snippet</span>
                            <div className="code-box-actions">
                              <button className="code-btn" onClick={() => navigator.clipboard.writeText(sessionsData[selectedSessionIdx].code)}>
                                Copy Code
                              </button>
                              <button className="code-btn" style={{ color: 'var(--color-teal-glow)' }} onClick={() => loadSessionPreset(selectedSessionIdx)}>
                                ⚡ Load in Playground
                              </button>
                            </div>
                          </div>
                          <pre className="code-snippet"><code>{sessionsData[selectedSessionIdx].code}</code></pre>
                        </div>
                      </div>
                    </div>

                    {/* Right Column: Objectives, notes, activities */}
                    <div className="session-side-panel">
                      <div className="glass-card">
                        <h3 style={{ fontSize: '1.1rem', marginBottom: '12px', color: 'var(--color-blue-glow)' }}>Learning Objectives</h3>
                        <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '16px' }}>
                          {sessionsData[selectedSessionIdx].objectives}
                        </p>
                        <h3 style={{ fontSize: '1.1rem', marginBottom: '12px', color: 'var(--color-blue-glow)' }}>Topics Covered</h3>
                        <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                          {sessionsData[selectedSessionIdx].topics}
                        </p>
                      </div>

                      <div className="glass-card">
                        <h3 style={{ fontSize: '1.1rem', marginBottom: '12px', color: 'var(--color-indigo)' }}>Classroom Materials</h3>
                        <ul className="styled-list" style={{ paddingLeft: '16px' }}>
                          <li style={{ fontSize: '0.88rem', marginBottom: '8px' }}><strong>Interactive Activity:</strong> {sessionsData[selectedSessionIdx].activities}</li>
                          <li style={{ fontSize: '0.88rem' }}><strong>Instructor Notes:</strong> {sessionsData[selectedSessionIdx].notes}</li>
                        </ul>
                      </div>
                    </div>
                  </>
                )}

                {sessionTab === 'lab' && (
                  <>
                    {/* Left Column: Labs */}
                    <div className="session-main-panel">
                      <div className="glass-card" style={{ borderColor: 'var(--border-glow)' }}>
                        <h3 className="lab-checklist-title">Guided Labs (60 Minutes)</h3>
                        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '16px' }}>
                          Check off tasks as you finish writing the layout configurations inside your text editor.
                        </p>
                        
                        <div className="lab-checklist">
                          {sessionsData[selectedSessionIdx].lab.split('\n\n').map((labPart, pIdx) => {
                            const partKey = String.fromCharCode(65 + pIdx); // 'A', 'B', 'C'
                            const isDone = !!labsCompleted[`${selectedSessionIdx}_${partKey}`];
                            return (
                              <div key={pIdx} className="lab-item">
                                <input 
                                  type="checkbox" 
                                  className="lab-checkbox" 
                                  checked={isDone}
                                  onChange={() => toggleLab(selectedSessionIdx, partKey)}
                                />
                                <div className="lab-item-text">
                                  <strong>{labPart.split('\n')[0]}</strong>
                                  <p style={{ fontSize: '0.8rem', marginTop: '4px', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
                                    {labPart.split('\n').slice(1).join(' ')}
                                  </p>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      <div className="glass-card">
                        <h3 style={{ fontSize: '1.25rem', marginBottom: '12px' }}>Learning Outcomes</h3>
                        <ul className="styled-list">
                          <li><strong>Expected Outcome:</strong> {sessionsData[selectedSessionIdx].outcome}</li>
                          <li style={{ marginTop: '8px' }}><strong>Homework Challenge:</strong> {sessionsData[selectedSessionIdx].homework}</li>
                        </ul>
                      </div>
                    </div>

                    {/* Right Column: Challenges */}
                    <div className="session-side-panel">
                      <div className="glass-card" style={{ borderLeft: '4px solid var(--color-rose)' }}>
                        <h3 style={{ fontSize: '1.15rem', color: 'var(--color-rose)' }}>Class Challenge</h3>
                        <p style={{ fontSize: '0.9rem', margin: '10px 0', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
                          {sessionsData[selectedSessionIdx].challenge.split('Solution:')[0]}
                        </p>
                        
                        <div className="expandable-panel">
                          <div className="expandable-header" onClick={() => toggleChallenge(selectedSessionIdx)}>
                            <span>Reveal Solution</span>
                            <span>{revealedChallenges[selectedSessionIdx] ? '▲' : '▼'}</span>
                          </div>
                          {revealedChallenges[selectedSessionIdx] && (
                            <div className="expandable-content" style={{ color: 'var(--color-teal-glow)' }}>
                              {sessionsData[selectedSessionIdx].challenge.split('Solution:')[1] || 'Solve on editor board!'}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </>
                )}

                {sessionTab === 'solution' && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', gridColumn: '1 / -1' }}>
                    <div className="glass-card" style={{ marginBottom: '0' }}>
                      <h3 style={{ fontSize: '1.25rem', marginBottom: '8px', color: 'var(--color-teal-glow)' }}>
                        🔑 Official Lab Solution Codebase
                      </h3>
                      <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '16px' }}>
                        Browse model structures conforming to W3C standards and accessibility guidelines. You can copy the code or load it into the Playground sandbox.
                      </p>

                      {solutionFiles.length > 0 ? (
                        <div className="codebase-section">
                          {solutionFiles.length > 1 && (
                            <div className="tab-row" style={{ marginBottom: '12px' }}>
                              {solutionFiles.map((file, fIdx) => (
                                <button
                                  key={fIdx}
                                  className={`tab-btn ${selectedSolutionFileIdx === fIdx ? 'active' : ''}`}
                                  onClick={() => setSelectedSolutionFileIdx(fIdx)}
                                >
                                  📄 {file.name}
                                </button>
                              ))}
                            </div>
                          )}

                          {currentSolutionFile?.noCode ? (
                            <div className="glass-card" style={{ border: '1px dashed var(--color-teal)', padding: '32px', textAlign: 'left', background: 'rgba(13, 148, 136, 0.02)', margin: '12px 0 0 0' }}>
                              <span className="welcome-badge" style={{ backgroundColor: 'rgba(20, 184, 166, 0.08)', color: 'var(--color-teal-glow)' }}>
                                🛠️ Interactive Setup / Audit Task
                              </span>
                              <h4 style={{ fontSize: '1.25rem', marginBottom: '12px', color: 'var(--text-primary)' }}>
                                {currentSolutionFile.name}
                              </h4>
                              <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginBottom: '20px', lineHeight: '1.6' }}>
                                This lab part is a hands-on activity, workspace configuration, or browser audit task. No HTML or CSS code output is required to be generated. Follow the instructions below to complete the step:
                              </p>
                              <ul className="styled-list" style={{ paddingLeft: '20px' }}>
                                {currentSolutionFile.instructions.map((step, sIdx) => (
                                  <li key={sIdx} style={{ fontSize: '0.95rem', color: 'var(--text-primary)', marginBottom: '10px' }}>
                                    {step}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ) : (
                            <div className="tab-content-panel">
                              {/* Left Pane: Code View */}
                              <div className="playground-editor-pane">
                                <div className="playground-pane-header">
                                  <span className="playground-pane-title">Solution File: {currentSolutionFile?.name}</span>
                                  <div style={{ display: 'flex', gap: '8px' }}>
                                    <button
                                      className="code-btn"
                                      onClick={() => navigator.clipboard.writeText(currentSolutionFile?.code || '')}
                                    >
                                      Copy Code
                                    </button>
                                    <button
                                      className="code-btn"
                                      style={{ color: 'var(--color-teal-glow)' }}
                                      onClick={() => loadSolutionToPlayground(selectedSessionIdx, selectedSolutionFileIdx)}
                                    >
                                      ⚡ Open in Playground
                                    </button>
                                  </div>
                                </div>
                                <textarea
                                  className="playground-code-textarea"
                                  value={currentSolutionFile?.code || ''}
                                  readOnly
                                />
                              </div>

                              {/* Right Pane: Live Iframe Preview */}
                              <div className="playground-preview-pane" style={{ border: '1px solid var(--border-muted)' }}>
                                <div className="playground-pane-header" style={{ backgroundColor: '#f1f5f9', borderBottom: '1px solid #cbd5e1' }}>
                                  <span className="playground-pane-title" style={{ color: '#475569' }}>Solution Live Output Preview</span>
                                </div>
                                <iframe
                                  className="preview-iframe"
                                  title="Solution Live Preview"
                                  srcDoc={solutionPreviewSrcDoc}
                                  sandbox="allow-scripts"
                                />
                              </div>
                            </div>
                          )}
                        </div>
                      ) : (
                        <div className="glass-card" style={{ textAlign: 'center', padding: '40px' }}>
                          <p style={{ color: 'var(--text-secondary)' }}>No solution files compiled for this session yet.</p>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ==============================================================================
             CODE PLAYGROUND PANEL
             ============================================================================== */}
          {currentView === 'playground' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div className="playground-controls">
                <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.9rem', fontWeight: '600' }}>Load Curriculum Template:</span>
                  <select 
                    className="playground-select"
                    onChange={(e) => {
                      if (e.target.value !== '') {
                        loadSessionPreset(parseInt(e.target.value));
                      }
                    }}
                    defaultValue=""
                  >
                    <option value="" disabled>-- Select Session Code-Along --</option>
                    {sessionsData.map((s, idx) => (
                      <option key={idx} value={idx}>{s.num}: {s.title}</option>
                    ))}
                  </select>
                </div>

                <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.9rem', fontWeight: '600' }}>Load Lab Solution:</span>
                  <select 
                    className="playground-select"
                    onChange={(e) => {
                      if (e.target.value !== '') {
                        const [sIdx, fIdx] = e.target.value.split('_').map(Number);
                        const file = solutionsData[sIdx]?.files[fIdx];
                        if (file) {
                          setPlaygroundCode(file.code);
                          setPlaygroundTitle(`Session ${sIdx + 1} Solution - ${file.name}`);
                        }
                      }
                    }}
                    defaultValue=""
                  >
                    <option value="" disabled>-- Select Lab Solution --</option>
                    {sessionsData.map((s, sIdx) => {
                      const currentSessionSolutions = solutionsData[sIdx];
                      const codingFiles = currentSessionSolutions 
                        ? currentSessionSolutions.files.map((file, fIdx) => ({ file, fIdx })).filter(({ file }) => !file.noCode)
                        : [];
                      
                      if (codingFiles.length === 0) return null;

                      return (
                        <optgroup key={sIdx} label={`${s.num}: ${s.title}`}>
                          {codingFiles.map(({ file, fIdx }) => (
                            <option key={fIdx} value={`${sIdx}_${fIdx}`}>
                              {file.name}
                            </option>
                          ))}
                        </optgroup>
                      );
                    })}
                  </select>
                </div>

                <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.9rem', fontWeight: '600' }}>Load Capstone Template:</span>
                  <select 
                    className="playground-select"
                    onChange={(e) => {
                      if (e.target.value !== '') {
                        const [trackKey, fileIdx] = e.target.value.split('_');
                        loadCapstonePreset(trackKey, parseInt(fileIdx));
                      }
                    }}
                    defaultValue=""
                  >
                    <option value="" disabled>-- Select Capstone File --</option>
                    <optgroup label="Personal Portfolio Website">
                      {capstoneData.portfolio.pages.map((p, idx) => (
                        <option key={idx} value={`portfolio_${idx}`}>Portfolio - {p.name}</option>
                      ))}
                    </optgroup>
                    <optgroup label="Sweet Delights Bakery Website">
                      {capstoneData.business.pages.map((p, idx) => (
                        <option key={idx} value={`business_${idx}`}>Bakery - {p.name}</option>
                      ))}
                    </optgroup>
                  </select>
                </div>
              </div>

              <div className="playground-grid">
                {/* Code Editor */}
                <div className="playground-editor-pane">
                  <div className="playground-pane-header">
                    <span className="playground-pane-title">Sandbox CSS/HTML Editor</span>
                    <button className="code-btn" onClick={() => navigator.clipboard.writeText(playgroundCode)}>
                      Copy Editor Code
                    </button>
                  </div>
                  <textarea 
                    className="playground-code-textarea"
                    value={playgroundCode}
                    onChange={(e) => setPlaygroundCode(e.target.value)}
                    placeholder="<!-- Write HTML or CSS rules here. The output displays live in the preview pane. -->"
                  />
                </div>

                {/* Iframe Preview Visualizer */}
                <div className="playground-preview-pane">
                  <div className="playground-pane-header" style={{ backgroundColor: '#f1f5f9', borderBottom: '1px solid #cbd5e1' }}>
                    <span className="playground-pane-title" style={{ color: '#475569' }}>Live Sandbox Browser Preview</span>
                  </div>
                  <iframe 
                    className="preview-iframe"
                    title="Playground Preview"
                    srcDoc={srcDoc}
                    sandbox="allow-scripts"
                  />
                </div>
              </div>
            </div>
          )}

          {/* ==============================================================================
             CAPSTONE PORTAL
             ============================================================================== */}
          {currentView === 'capstone' && (
            <div className="capstone-container">
              <div className="glass-card">
                <h1 className="section-title">Final Capstone Projects</h1>
                <p className="section-subtitle">
                  EdgeStrides students demonstrate curriculum graduation standards by building one of two project tracks starting in Week 5 (Session 10).
                </p>
                
                <div className="track-selection-row">
                  <div 
                    className={`track-card ${activeCapstoneTrack === 'portfolio' ? 'active' : ''}`}
                    onClick={() => { setActiveCapstoneTrack('portfolio'); setActiveCapstoneFileIdx(0); }}
                  >
                    <div className="track-card-title">📁 Track 1: Personal Portfolio Website</div>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{capstoneData.portfolio.desc}</p>
                  </div>
                  <div 
                    className={`track-card ${activeCapstoneTrack === 'business' ? 'active' : ''}`}
                    onClick={() => { setActiveCapstoneTrack('business'); setActiveCapstoneFileIdx(0); }}
                  >
                    <div className="track-card-title">📁 Track 2: Sweet Delights Bakery Website</div>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{capstoneData.business.desc}</p>
                  </div>
                </div>
              </div>

              {/* Codebase Viewer */}
              <div className="glass-card">
                <h2 className="card-title">Project Code Explorer</h2>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '16px' }}>
                  Explore the multi-page file templates, edit them in sandbox, or inspect page outputs.
                </p>

                <div className="codebase-section">
                  <div className="tab-row">
                    {capstoneData[activeCapstoneTrack].pages.map((p, idx) => (
                      <button 
                        key={idx}
                        className={`tab-btn ${activeCapstoneFileIdx === idx ? 'active' : ''}`}
                        onClick={() => setActiveCapstoneFileIdx(idx)}
                      >
                        {p.name}
                      </button>
                    ))}
                  </div>

                  <div className="tab-content-panel">
                    {/* Raw Code Editor Panel */}
                    <div className="playground-editor-pane">
                      <div className="playground-pane-header">
                        <span className="playground-pane-title">Template Code Source</span>
                        <div style={{ display: 'flex', gap: '8px' }}>
                          <button className="code-btn" onClick={() => navigator.clipboard.writeText(capstoneData[activeCapstoneTrack].pages[activeCapstoneFileIdx].code)}>
                            Copy Code
                          </button>
                          <button className="code-btn" style={{ color: 'var(--color-teal-glow)' }} onClick={() => loadCapstonePreset(activeCapstoneTrack, activeCapstoneFileIdx)}>
                            ⚡ Sandbox Editor
                          </button>
                        </div>
                      </div>
                      <textarea 
                        className="playground-code-textarea"
                        value={capstoneData[activeCapstoneTrack].pages[activeCapstoneFileIdx].code}
                        readOnly
                      />
                    </div>

                    {/* Preview Panel */}
                    <div className="playground-preview-pane" style={{ border: '1px solid var(--border-muted)' }}>
                      <div className="playground-pane-header" style={{ backgroundColor: '#f1f5f9', borderBottom: '1px solid #cbd5e1' }}>
                        <span className="playground-pane-title" style={{ color: '#475569' }}>Live Output Preview</span>
                      </div>
                      <iframe 
                        className="preview-iframe"
                        title="Capstone Preview"
                        srcDoc={
                          // Inject CSS stylesheet directly inside the HTML iframe preview body
                          capstoneData[activeCapstoneTrack].pages[activeCapstoneFileIdx].type === 'html' 
                            ? capstoneData[activeCapstoneTrack].pages[activeCapstoneFileIdx].code.replace(
                                /<link[^>]*href="[^"]*global\.css"[^>]*>/gi,
                                `<style>\n${capstoneData[activeCapstoneTrack].pages.find(p => p.name === 'css/global.css')?.code || ''}\n</style>`
                              )
                            : `<!DOCTYPE html><html><head><style>${capstoneData[activeCapstoneTrack].pages[activeCapstoneFileIdx].code}</style></head><body style='font-family:sans-serif;padding:20px;background:#f5f5f4;'><h3>global.css previews inside index.html pages.</h3></body></html>`
                        }
                        sandbox="allow-scripts"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ==============================================================================
             W3C / ACCESSIBILITY HELPER PANEL
             ============================================================================== */}
          {currentView === 'helper' && (
            <div className="capstone-container">
              <div className="glass-card">
                <h1 className="section-title">W3C &amp; Accessibility (A11y) Quality Check</h1>
                <p className="section-subtitle">
                  Verify your webpages conform to basic markup specifications and accessibility criteria.
                </p>

                <div className="dashboard-grid">
                  <div className="glass-card interactive">
                    <h3 style={{ color: 'var(--color-teal-glow)', marginBottom: '12px' }}>✓ W3C HTML Audit Checklist</h3>
                    <ul className="styled-list">
                      <li>Do all opening tags (e.g. <code>&lt;p&gt;</code>) have matching closing tags (e.g. <code>&lt;/p&gt;</code>)?</li>
                      <li>Are elements nested correctly (e.g. <code>&lt;strong&gt;&lt;em&gt;Text&lt;/em&gt;&lt;/strong&gt;</code>)?</li>
                      <li>Are all heading nodes sequenced (e.g. <code>&lt;h1&gt;</code> followed by <code>&lt;h2&gt;</code>)?</li>
                      <li>Are container ids unique? (Never use duplicate ids on the same page).</li>
                    </ul>
                  </div>

                  <div className="glass-card interactive">
                    <h3 style={{ color: 'var(--color-blue-glow)', marginBottom: '12px' }}>✓ Accessibility Auditing Checklist</h3>
                    <ul className="styled-list">
                      <li>Do all embedded graphics feature descriptive <code>alt</code> tags?</li>
                      <li>Are form input elements explicitly connected to <code>&lt;label&gt;</code> nodes using matching IDs?</li>
                      <li>Are color contrast ratios of text elements high enough (WCAG standard is at least 4.5:1)?</li>
                      <li>Can navigation blocks be accessed using keyboard focuses?</li>
                    </ul>
                  </div>
                </div>

                <div className="outcome-banner">
                  💡 <strong>Instructor Tip:</strong> In Session 11, students run their files through automated checkers (such as the official W3C Validator and Google Chrome DevTools Elements selector) to identify warning lines and resolve overrides. Use this helper tab as a checklist criteria panel.
                </div>
              </div>
            </div>
          )}

          {/* ==============================================================================
             INSTRUCTOR RESOURCES DOWNLOADS PANEL
             ============================================================================== */}
          {currentView === 'instructor' && (
            <div className="capstone-container">
              <div className="glass-card dashboard-welcome" style={{ background: 'linear-gradient(135deg, rgba(13, 148, 136, 0.05), rgba(99, 102, 241, 0.05))', borderColor: 'var(--border-glow)' }}>
                <span className="welcome-badge" style={{ backgroundColor: 'rgba(20, 184, 166, 0.08)', color: 'var(--color-teal-glow)' }}>
                  🔑 Portal Level: Instructor Only
                </span>
                <h1 className="section-title">Instructor Resources &amp; Downloads</h1>
                <p className="section-subtitle" style={{ marginBottom: '16px' }}>
                  Access premium compiled curriculum documents, lesson slides guides, training manuals, and W3C code handouts.
                </p>
                <p style={{ color: 'var(--text-secondary)', maxWidth: '800px', fontSize: '0.92rem' }}>
                  These compiled static resources serve as the official physical files for delivery in classrooms. Click any card to download the Microsoft Word or PowerPoint templates directly to your system.
                </p>
              </div>

              <h2 className="card-title">📖 Main Curriculum &amp; Presentation Resources</h2>
              <div className="dashboard-grid" style={{ marginBottom: '24px' }}>
                <div className="glass-card resource-card">
                  <span style={{ fontSize: '2.5rem' }}>📄</span>
                  <h3 style={{ color: 'var(--text-primary)', margin: '12px 0 6px 0', fontSize: '1.1rem' }}>Consolidated Curriculum Guide</h3>
                  <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginBottom: '16px', lineHeight: '1.5' }}>
                    The complete curriculum roadmap containing outcomes matrices, timetable breakdowns, and course specs.
                  </p>
                  <div style={{ display: 'flex', gap: '8px', marginTop: 'auto' }}>
                    <button 
                      onClick={() => setPreviewFile({ name: "Consolidated Curriculum Guide", url: getPublicUrl("EdgeStrides_Web_Design_Curriculum.docx"), downloadUrl: "/curriculum_docx/EdgeStrides_Web_Design_Curriculum.docx" })}
                      className="btn btn-primary" 
                      style={{ flex: 1, padding: '8px 4px', fontSize: '0.85rem' }}
                    >
                      👁️ View
                    </button>
                    <a 
                      href="/curriculum_docx/EdgeStrides_Web_Design_Curriculum.docx" 
                      download 
                      className="btn btn-secondary" 
                      style={{ flex: 1, padding: '8px 4px', fontSize: '0.85rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                    >
                      📥 Download
                    </a>
                  </div>
                </div>

                <div className="glass-card resource-card">
                  <span style={{ fontSize: '2.5rem' }}>📊</span>
                  <h3 style={{ color: 'var(--text-primary)', margin: '12px 0 6px 0', fontSize: '1.1rem' }}>Curriculum Presentation Slides</h3>
                  <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginBottom: '16px', lineHeight: '1.5' }}>
                    The program presentation guide containing slides representing weekly focus areas and grading metrics.
                  </p>
                  <div style={{ display: 'flex', gap: '8px', marginTop: 'auto' }}>
                    <button 
                      onClick={() => setPreviewFile({ name: "Curriculum Presentation Slides", url: getPublicUrl("EdgeStrides_Web_Design_Presentation.pptx"), downloadUrl: "/curriculum_docx/EdgeStrides_Web_Design_Presentation.pptx" })}
                      className="btn btn-primary" 
                      style={{ flex: 1, padding: '8px 4px', fontSize: '0.85rem' }}
                    >
                      👁️ View
                    </button>
                    <a 
                      href="/curriculum_docx/EdgeStrides_Web_Design_Presentation.pptx" 
                      download 
                      className="btn btn-secondary" 
                      style={{ flex: 1, padding: '8px 4px', fontSize: '0.85rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                    >
                      📥 Download
                    </a>
                  </div>
                </div>

                <div className="glass-card resource-card">
                  <span style={{ fontSize: '2.5rem' }}>📘</span>
                  <h3 style={{ color: 'var(--text-primary)', margin: '12px 0 6px 0', fontSize: '1.1rem' }}>Instructor Training Manual</h3>
                  <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginBottom: '16px', lineHeight: '1.5' }}>
                    Detailed session-by-session handbook containing scripts, objectives, code-alongs, and lab answers.
                  </p>
                  <div style={{ display: 'flex', gap: '8px', marginTop: 'auto' }}>
                    <button 
                      onClick={() => setPreviewFile({ name: "Instructor Training Manual", url: getPublicUrl("EdgeStrides_Web_Design_Training_Manual.docx"), downloadUrl: "/curriculum_docx/EdgeStrides_Web_Design_Training_Manual.docx" })}
                      className="btn btn-primary" 
                      style={{ flex: 1, padding: '8px 4px', fontSize: '0.85rem' }}
                    >
                      👁️ View
                    </button>
                    <a 
                      href="/curriculum_docx/EdgeStrides_Web_Design_Training_Manual.docx" 
                      download 
                      className="btn btn-secondary" 
                      style={{ flex: 1, padding: '8px 4px', fontSize: '0.85rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                    >
                      📥 Download
                    </a>
                  </div>
                </div>
              </div>

              <h2 className="card-title">📅 12 Session Presentation Slides (PowerPoint PPTX)</h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '16px', marginBottom: '24px' }}>
                {sessionsData.map((s, idx) => {
                  const sNumStr = String(idx + 1).padStart(2, '0');
                  const actualFilename = idx >= 5 && idx <= 8 ? `Session_${idx + 1}_Slides.pptx` : `Session_${sNumStr}_Slides.pptx`;
                  return (
                    <div key={idx} className="glass-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '16px' }}>
                      <div>
                        <div style={{ fontSize: '0.78rem', color: 'var(--color-teal-glow)', fontWeight: 'bold' }}>Session {idx + 1}</div>
                        <h4 style={{ fontSize: '0.9rem', margin: '6px 0 12px 0', color: 'var(--text-primary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                          {s.title}
                        </h4>
                      </div>
                      <div style={{ display: 'flex', gap: '6px', marginTop: '8px' }}>
                        <button 
                          onClick={() => setPreviewFile({ name: `${s.num} Slides`, url: getPublicUrl(actualFilename), downloadUrl: `/curriculum_docx/${actualFilename}` })}
                          className="btn btn-primary" 
                          style={{ flex: 1, padding: '6px 4px', fontSize: '0.75rem' }}
                        >
                          👁️ View
                        </button>
                        <a 
                          href={`/curriculum_docx/${actualFilename}`} 
                          download 
                          className="btn btn-secondary" 
                          style={{ flex: 1, padding: '6px 4px', fontSize: '0.75rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                        >
                          📥 Download
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>

              <h2 className="card-title">📂 Separate Syllabus Chapters (Microsoft Word DOCX)</h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '16px' }}>
                {[
                  { name: "01 Program Overview", file: "01_program_overview.docx", desc: "Duration, level, pedagogical principles, technical workspace setup." },
                  { name: "02 Learning Outcomes", file: "02_learning_outcomes.docx", desc: "Four pillars of cognitive, HTML, CSS, and engineering skills." },
                  { name: "03 Weekly Breakdown", file: "03_weekly_breakdown.docx", desc: "Grid schedule structure of weekly project focuses." },
                  { name: "04 Teaching Methodology", file: "04_teaching_methodology.docx", desc: "Timing constraints, code-alongs, speed-learners debuggers." },
                  { name: "05 Session-by-Session", file: "05_session_details.docx", desc: "Complete 12 lesson syllabuses including lab solutions." },
                  { name: "06 Capstone Blueprint", file: "06_final_projects.docx", desc: "Blueprints for portfolio and bakery tracks." },
                  { name: "07 Assessment Rubric", file: "07_assessment_framework.docx", desc: "Weighted metrics, participation grids, grading guidelines." },
                  { name: "08 Instructor Resources", file: "08_instructor_resources.docx", desc: "Troubleshooting cheatsheets, games, guidelines." }
                ].map((item, idx) => (
                  <div key={idx} className="glass-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '16px' }}>
                    <div>
                      <h4 style={{ fontSize: '0.95rem', color: 'var(--text-primary)', marginBottom: '6px' }}>{item.name}</h4>
                      <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '16px', lineHeight: '1.4' }}>{item.desc}</p>
                    </div>
                    <div style={{ display: 'flex', gap: '6px', marginTop: '8px' }}>
                      <button 
                        onClick={() => setPreviewFile({ name: item.name, url: getPublicUrl(item.file), downloadUrl: `/curriculum_docx/${item.file}` })}
                        className="btn btn-primary" 
                        style={{ flex: 1, padding: '6px 4px', fontSize: '0.75rem' }}
                      >
                        👁️ View
                      </button>
                      <a 
                        href={`/curriculum_docx/${item.file}`} 
                        download 
                        className="btn btn-secondary" 
                        style={{ flex: 1, padding: '6px 4px', fontSize: '0.75rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                      >
                        📥 Download
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Document/Slide Preview Iframe */}
      {previewFile && (
        <div style={{
          position: 'fixed',
          top: 0, left: 0, right: 0, bottom: 0,
          backgroundColor: 'rgba(15, 23, 42, 0.85)',
          backdropFilter: 'blur(8px)',
          zIndex: 9999,
          display: 'flex',
          flexDirection: 'column',
          padding: '24px'
        }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '16px',
            color: 'white'
          }}>
            <div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span>👁️</span> Previewing: {previewFile.name}
              </h3>
              <p style={{ fontSize: '0.85rem', color: '#cbd5e1', marginTop: '4px' }}>Loading document inside high-fidelity Microsoft Web Viewer...</p>
            </div>
            <div style={{ display: 'flex', gap: '12px' }}>
              <a 
                href={previewFile.downloadUrl} 
                download 
                className="btn btn-primary"
                style={{ fontSize: '0.85rem', padding: '8px 16px', display: 'flex', alignItems: 'center', justifyContent: 'center', textDecoration: 'none' }}
              >
                📥 Download File
              </a>
              <button 
                className="btn btn-secondary" 
                onClick={() => setPreviewFile(null)}
                style={{ fontSize: '0.85rem', padding: '8px 16px', backgroundColor: 'rgba(239, 68, 68, 0.2)', color: '#f87171', border: '1px solid rgba(239, 68, 68, 0.4)', cursor: 'pointer' }}
              >
                ❌ Close Preview
              </button>
            </div>
          </div>
          <div style={{
            flex: 1,
            borderRadius: '8px',
            overflow: 'hidden',
            backgroundColor: 'white',
            boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.3)'
          }}>
            <iframe
              title="Document Live Preview"
              src={`https://view.officeapps.live.com/op/embed.aspx?src=${encodeURIComponent(previewFile.url)}`}
              width="100%"
              height="100%"
              style={{ border: 'none' }}
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
