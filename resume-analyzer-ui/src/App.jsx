import { useState } from 'react'
import './App.css'

function App() {
  const [file, setFile] = useState(null)
  const [jobDesc, setJobDesc] = useState('')
  const [analysis, setAnalysis] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0]
    if (selectedFile && selectedFile.type === 'application/pdf') {
      setFile(selectedFile)
      setError(null)
    } else {
      setError('Please select a PDF file')
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!file) {
      setError('Please select a resume file')
      return
    }

    setLoading(true)
    setError(null)

    const formData = new FormData()
    formData.append('resume', file)
    if (jobDesc.trim()) {
      formData.append('jobDescription', jobDesc)
    }

    try {
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5678/webhook/resume-analyze'
      const response = await fetch(apiUrl, {
        method: 'POST',
        body: formData
      })

      if (!response.ok) throw new Error('Analysis failed')

      const data = await response.json()
      setAnalysis(data.resume_analysis)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const resetAnalysis = () => {
    setAnalysis(null)
    setFile(null)
    setJobDesc('')
  }

  return (
    <div className="app">
      {/* Hero Header */}
      <header className="hero">
        <div className="hero-bg"></div>
        <div className="hero-content">
          <div className="logo">
            <svg width="60" height="60" viewBox="0 0 60 60" fill="none">
              <circle cx="30" cy="30" r="28" fill="url(#gradient)" />
              <path d="M30 15L35 25H25L30 15Z" fill="white" />
              <rect x="20" y="28" width="20" height="3" rx="1.5" fill="white" />
              <rect x="15" y="35" width="30" height="3" rx="1.5" fill="white" />
              <rect x="18" y="42" width="24" height="3" rx="1.5" fill="white" />
              <defs>
                <linearGradient id="gradient" x1="0" y1="0" x2="60" y2="60">
                  <stop offset="0%" stopColor="#667eea" />
                  <stop offset="100%" stopColor="#764ba2" />
                </linearGradient>
              </defs>
            </svg>
          </div>
          <h1>AI Resume Analyzer</h1>
          <p>Transform your resume with AI-powered insights and career guidance</p>
        </div>
      </header>

      <main className="container">
        {!analysis ? (
          <div className="upload-section fade-in">
            <div className="upload-card">
              <div className="card-header">
                <h2>📄 Upload Your Resume</h2>
                <p>Get instant AI-powered analysis and personalized career recommendations</p>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="file-upload-area">
                  <label htmlFor="file-input" className={`file-drop-zone ${file ? 'has-file' : ''}`}>
                    {!file ? (
                      <>
                        <div className="upload-icon">
                          <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
                            <path d="M32 16V48M16 32H48" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/>
                          </svg>
                        </div>
                        <h3>Click to upload or drag and drop</h3>
                        <p>PDF file only (Max 10MB)</p>
                      </>
                    ) : (
                      <>
                        <div className="file-success">
                          <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                            <circle cx="24" cy="24" r="22" fill="#10b981" opacity="0.2"/>
                            <path d="M14 24L20 30L34 16" stroke="#10b981" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        </div>
                        <h3>{file.name}</h3>
                        <p>Click to change file</p>
                      </>
                    )}
                  </label>
                  <input
                    id="file-input"
                    type="file"
                    accept=".pdf"
                    onChange={handleFileChange}
                    style={{ display: 'none' }}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="job-desc">
                    <span className="label-icon">💼</span>
                    Job Description (Optional)
                  </label>
                  <textarea
                    id="job-desc"
                    value={jobDesc}
                    onChange={(e) => setJobDesc(e.target.value)}
                    placeholder="Paste the job description here to get a match score and targeted recommendations..."
                    rows="8"
                  />
                </div>

                {error && (
                  <div className="alert alert-error">
                    <span>⚠️</span> {error}
                  </div>
                )}

                <button type="submit" className="btn-primary" disabled={!file || loading}>
                  {loading ? (
                    <>
                      <span className="spinner"></span>
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <span>✨</span>
                      Analyze Resume
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        ) : (
          <div className="results-section fade-in">
            <div className="results-header">
              <div>
                <h2>Analysis Results</h2>
                <p>Here's your comprehensive resume analysis</p>
              </div>
              <button onClick={resetAnalysis} className="btn-secondary">
                ← Analyze Another
              </button>
            </div>

            {/* Overall Rating */}
            <div className="rating-card">
              <div className="rating-score">
                <div className="score-circle">
                  <svg width="120" height="120">
                    <circle cx="60" cy="60" r="54" fill="none" stroke="#e5e7eb" strokeWidth="8"/>
                    <circle 
                      cx="60" cy="60" r="54" fill="none" 
                      stroke="url(#scoreGradient)" 
                      strokeWidth="8"
                      strokeDasharray={`${analysis.overallRating * 33.9} 339`}
                      strokeLinecap="round"
                      transform="rotate(-90 60 60)"
                    />
                    <text x="60" y="70" textAnchor="middle" fontSize="32" fontWeight="bold" fill="#1f2937">
                      {analysis.overallRating}/10
                    </text>
                    <defs>
                      <linearGradient id="scoreGradient">
                        <stop offset="0%" stopColor="#667eea"/>
                        <stop offset="100%" stopColor="#764ba2"/>
                      </linearGradient>
                    </defs>
                  </svg>
                </div>
                <div className="rating-info">
                  <h3>Overall Rating</h3>
                  <p>{analysis.summary}</p>
                </div>
              </div>
            </div>

            {/* Contact Info */}
            {analysis.contact && (
              <div className="card">
                <h3>👤 Contact Information</h3>
                <div className="info-grid">
                  {analysis.contact.name && <div className="info-item"><strong>Name:</strong> {analysis.contact.name}</div>}
                  {analysis.contact.email && <div className="info-item"><strong>Email:</strong> {analysis.contact.email}</div>}
                  {analysis.contact.phone && <div className="info-item"><strong>Phone:</strong> {analysis.contact.phone}</div>}
                  {analysis.contact.location && <div className="info-item"><strong>Location:</strong> {analysis.contact.location}</div>}
                </div>
              </div>
            )}

            {/* Career Guidance */}
            {analysis.careerGuidance && (
              <div className="card gradient-card">
                <h3>🎯 Career Guidance</h3>
                <div className="best-fit">
                  <div className="fit-badge">Best Fit</div>
                  <h4>{analysis.careerGuidance.bestFit?.career}</h4>
                  <p>{analysis.careerGuidance.bestFit?.reason}</p>
                </div>
                {analysis.careerGuidance.topCareerPaths && (
                  <div className="career-paths">
                    <h5>Top Career Paths:</h5>
                    <div className="pill-container">
                      {analysis.careerGuidance.topCareerPaths.map((path, idx) => (
                        <span key={idx} className="pill">{path}</span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Job Match Analysis */}
            {analysis.jobMatchAnalysis && analysis.jobMatchAnalysis.matchPercentage > 0 && (
              <div className="card match-card">
                <h3>🎯 Job Match Analysis</h3>
                <div className="match-score-display">
                  <div className="match-percent">
                    <span className="percent-value">{analysis.jobMatchAnalysis.matchPercentage}%</span>
                    <span className="percent-label">Match Score</span>
                  </div>
                  <div className="hiring-chance">
                    <span className="chance-badge">{analysis.jobMatchAnalysis.hiringChance}</span>
                    <p>Hiring Chance</p>
                  </div>
                </div>
                {analysis.jobMatchAnalysis.matchedRequirements?.length > 0 && (
                  <div className="requirements">
                    <h5>✅ Matched Requirements</h5>
                    <ul>
                      {analysis.jobMatchAnalysis.matchedRequirements.map((req, idx) => (
                        <li key={idx}>{req}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}

            {/* Skills */}
            {analysis.skillGapAnalysis && (
              <div className="card">
                <h3>💪 Skills Analysis</h3>
                <div className="skills-section">
                  {analysis.skillGapAnalysis.strongSkills?.length > 0 && (
                    <div className="skill-category">
                      <h5>Strong Skills</h5>
                      <div className="pill-container">
                        {analysis.skillGapAnalysis.strongSkills.map((skill, idx) => (
                          <span key={idx} className="pill success">{skill}</span>
                        ))}
                      </div>
                    </div>
                  )}
                  {analysis.skillGapAnalysis.missingSkills?.length > 0 && (
                    <div className="skill-category">
                      <h5>Skills to Develop</h5>
                      <div className="pill-container">
                        {analysis.skillGapAnalysis.missingSkills.map((skill, idx) => (
                          <span key={idx} className="pill warning">{skill}</span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Learning Roadmap */}
            {analysis.learningRoadmap && (
              <div className="card">
                <h3>📚 Learning Roadmap</h3>
                <div className="timeline">
                  {Object.entries(analysis.learningRoadmap).map(([month, data], idx) => (
                    <div key={idx} className="timeline-item">
                      <div className="timeline-marker">{idx + 1}</div>
                      <div className="timeline-content">
                        <h5>{data.focus}</h5>
                        {data.topics && (
                          <ul>
                            {data.topics.map((topic, i) => (
                              <li key={i}>{topic}</li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Resume Improvements */}
            {analysis.resumeImprovements && (
              <div className="card">
                <h3>✨ Improvement Tips</h3>
                <div className="improvements-grid">
                  {analysis.resumeImprovements.formatSuggestions?.length > 0 && (
                    <div className="improvement-section">
                      <h5>📝 Format</h5>
                      <ul>
                        {analysis.resumeImprovements.formatSuggestions.map((tip, idx) => (
                          <li key={idx}>{tip}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {analysis.resumeImprovements.contentImprovements?.length > 0 && (
                    <div className="improvement-section">
                      <h5>📄 Content</h5>
                      <ul>
                        {analysis.resumeImprovements.contentImprovements.map((tip, idx) => (
                          <li key={idx}>{tip}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      <footer className="footer">
        <p>Powered by AI • Made with ❤️</p>
      </footer>
    </div>
  )
}

export default App
