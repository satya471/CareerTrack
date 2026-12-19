import { useState, useEffect } from 'react'
import './App.css'

const API_URL = 'http://localhost:5000/api/applications'
const AUTH_URL = 'http://localhost:5000/api/auth'

const emptyForm = {
  company: '',
  role: '',
  location: '',
  date: new Date().toISOString().split('T')[0],
  status: 'Applied',
  jobType: '',
  workMode: '',
  salary: '',
  jobUrl: '',
  source: '',
  priority: 'Medium',
  followUpDate: '',
  interviewDate: '',
  contactPerson: '',
  contactEmail: '',
  tags: '',
  notes: ''
}

const statuses = [
  'Saved',
  'Applied',
  'Interview',
  'Assessment',
  'Offer',
  'Rejected',
  'Withdrawn'
]

const formatApplication = (app) => ({
  ...app,
  id: app._id,
  date: app.appliedDate
    ? app.appliedDate.split('T')[0]
    : ''
})

function App() {
  const [activePage, setActivePage] = useState("dashboard");
  // State
  const [applications, setApplications] = useState([])
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState(emptyForm)
  const [loading, setLoading] = useState(true)

  // Authentication state
  const [token, setToken] = useState(localStorage.getItem('careertrack_token') || '')
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('careertrack_user') || 'null') }
    catch { return null }
  })
  const [authMode, setAuthMode] = useState('login')
  const [authLoading, setAuthLoading] = useState(false)
  const [authError, setAuthError] = useState('')
  const [authSuccess, setAuthSuccess] = useState('')
  const [authForm, setAuthForm] = useState({ name: '', email: '', password: '', confirmPassword: '' })

 
const fetchApplications = async () => {
  if (!token) {
    setApplications([]);
    setLoading(false);
    return;
  }

  try {
    setLoading(true);

    const response = await fetch(API_URL, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    if (response.status === 401) {
      localStorage.removeItem('careertrack_token');
      localStorage.removeItem('careertrack_user');
      setToken('');
      setUser(null);
      setApplications([]);
      return;
    }

    if (!response.ok) {
      throw new Error('Unable to load applications');
    }

    const data = await response.json();
    setApplications(data.map(formatApplication));

  } catch (error) {
    console.error('Fetch error:', error);
    alert('Could not load applications. Check your backend server.');
  } finally {
    setLoading(false);
  }
};


  useEffect(() => {
  fetchApplications();
}, [token]);

  // Dashboard statistics
  const stats = {
    total: applications.length,
    applied: applications.filter(a => a.status === 'Applied').length,
    interview: applications.filter(a => a.status === 'Interview').length,
    offers: applications.filter(a => a.status === 'Offer').length,
    rejected: applications.filter(a => a.status === 'Rejected').length
  }

  // Search and status filter
  const filteredApplications = applications.filter(app => {
    const searchText = search.toLowerCase()

    const matchesSearch =
      (app.company || '').toLowerCase().includes(searchText) ||
      (app.role || '').toLowerCase().includes(searchText) ||
      (app.location || '').toLowerCase().includes(searchText)

    const matchesFilter =
      filter === 'All' || app.status === filter

    return matchesSearch && matchesFilter
  })

  // Add or update application
  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      const payload = {
        company: form.company.trim(),
        role: form.role.trim(),
        location: form.location.trim(),
        appliedDate: form.date,
        status: form.status,
        jobType: form.jobType,
        workMode: form.workMode,
        salary: form.salary.trim(),
        jobUrl: form.jobUrl.trim(),
        source: form.source.trim(),
        priority: form.priority,
        followUpDate: form.followUpDate || null,
        interviewDate: form.interviewDate || null,
        contactPerson: form.contactPerson.trim(),
        contactEmail: form.contactEmail.trim(),
        tags: form.tags
          .split(',')
          .map(tag => tag.trim())
          .filter(Boolean),
        notes: form.notes.trim()
      }

      const url = editingId
        ? `${API_URL}/${editingId}`
        : API_URL

      const response = await fetch(url, {
        method: editingId ? 'PUT' : 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(payload)
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to save application')
      }

      const savedApp = formatApplication(data)

      if (editingId) {
        setApplications(prev =>
          prev.map(app =>
            app.id === editingId ? savedApp : app
          )
        )
      } else {
        setApplications(prev => [savedApp, ...prev])
      }

      closeForm()
    } catch (error) {
      console.error('Save error:', error)
      alert(error.message || 'Unable to save application')
    }
  }

  // Open edit form
  const handleEdit = (app) => {
    setForm({
      company: app.company || '',
      role: app.role || '',
      location: app.location || '',
      date: app.date || '',
      status: app.status || 'Applied',
      jobType: app.jobType || '',
      workMode: app.workMode || '',
      salary: app.salary || '',
      jobUrl: app.jobUrl || '',
      source: app.source || '',
      priority: app.priority || 'Medium',
      followUpDate: app.followUpDate
        ? app.followUpDate.split('T')[0]
        : '',
      interviewDate: app.interviewDate
        ? app.interviewDate.split('T')[0]
        : '',
      contactPerson: app.contactPerson || '',
      contactEmail: app.contactEmail || '',
      tags: Array.isArray(app.tags)
        ? app.tags.join(', ')
        : '',
      notes: app.notes || ''
    })

    setEditingId(app.id)
    setShowForm(true)
  }

  // Delete application
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this application?'
    )

    if (!confirmed) return

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      })

      if (!response.ok) {
        throw new Error('Unable to delete application')
      }

      setApplications(prev =>
        prev.filter(app => app.id !== id)
      )
    } catch (error) {
      console.error('Delete error:', error)
      alert(error.message)
    }
  }

  // Register or log in through the Express authentication API
  const handleAuthSubmit = async (e) => {
    e.preventDefault()
    setAuthError('')
    setAuthSuccess('')

    if (authMode === 'register' && authForm.password !== authForm.confirmPassword) {
      setAuthError('Passwords do not match.')
      return
    }

    if (authMode === 'register' && authForm.password.length < 8) {
      setAuthError('Password must contain at least 8 characters.')
      return
    }

    setAuthLoading(true)
    try {
      const endpoint = authMode === 'register' ? 'register' : 'login'
      const payload = authMode === 'register'
        ? { name: authForm.name.trim(), email: authForm.email.trim(), password: authForm.password }
        : { email: authForm.email.trim(), password: authForm.password }

      const response = await fetch(`${AUTH_URL}/${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      })

      const data = await response.json().catch(() => ({}))
      if (!response.ok) {
        throw new Error(data.message || data.error || (authMode === 'register' ? 'Registration failed.' : 'Invalid email or password.'))
      }

      // Some APIs return a token on registration; otherwise ask the user to log in.
      if (data.token) {
        const signedInUser = data.user || data
        localStorage.setItem('careertrack_token', data.token)
        localStorage.setItem('careertrack_user', JSON.stringify(signedInUser))
        setToken(data.token)
        setUser(signedInUser)
        setAuthForm({ name: '', email: '', password: '', confirmPassword: '' })
      } else if (authMode === 'register') {
        setAuthMode('login')
        setAuthSuccess(data.message || 'Account created successfully. Please log in.')
        setAuthForm(prev => ({ ...prev, password: '', confirmPassword: '' }))
      } else {
        throw new Error('Login response did not include an authentication token. Check the backend login response.')
      }
    } catch (error) {
      setAuthError(error.message || 'Something went wrong. Please try again.')
    } finally {
      setAuthLoading(false)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('careertrack_token')
    localStorage.removeItem('careertrack_user')
    setToken('')
    setUser(null)
    setApplications([])
    setShowForm(false)
    setEditingId(null)
    setAuthMode('login')
    setAuthForm({ name: '', email: '', password: '', confirmPassword: '' })
    setAuthError('')
    setAuthSuccess('')
  }

  // Close and reset form
  const closeForm = () => {
    setShowForm(false)
    setEditingId(null)
    setForm({ ...emptyForm })
  }

  // Update a form field
  const updateField = (field, value) => {
    setForm(prev => ({
      ...prev,
      [field]: value
    }))
  }

  if (!token) {
    return (
      <div className="ct-auth-page">
        <style>{`
          .ct-auth-page{min-height:100vh;display:flex;align-items:center;justify-content:center;padding:28px 18px;background:#f5f6fc;font-family:Inter,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;color:#202238}
          .ct-auth-card{width:100%;max-width:440px;background:#fff;border:1px solid #e9e9f2;border-radius:20px;padding:38px;box-shadow:0 18px 55px rgba(36,30,80,.09)}
          .ct-auth-brand{display:flex;align-items:center;gap:11px;font-size:20px;font-weight:750;letter-spacing:-.5px;margin-bottom:34px}
          .ct-auth-mark{height:39px;width:39px;display:grid;place-items:center;border-radius:12px;background:linear-gradient(135deg,#7662e8,#5542c8);color:#fff;font-weight:800}
          .ct-auth-eyebrow{font-size:11px;letter-spacing:1.6px;font-weight:750;color:#7564d8;margin:0 0 10px}
          .ct-auth-title{font-size:27px;letter-spacing:-.8px;margin:0 0 8px;color:#202238}
          .ct-auth-subtitle{font-size:14px;line-height:1.6;color:#77798c;margin:0 0 25px}
          .ct-auth-field{display:block;margin:0 0 16px;font-size:13px;font-weight:650;color:#44465a}
          .ct-auth-input{box-sizing:border-box;width:100%;height:46px;margin-top:7px;border:1px solid #dedfeb;border-radius:10px;padding:0 13px;font:inherit;font-size:14px;color:#24253a;background:#fff;outline:none;transition:border .2s,box-shadow .2s}
          .ct-auth-input:focus{border-color:#7967e8;box-shadow:0 0 0 3px rgba(121,103,232,.12)}
          .ct-auth-submit{width:100%;height:47px;border:0;border-radius:10px;background:#6653d5;color:#fff;font-size:14px;font-weight:700;cursor:pointer;margin-top:7px}
          .ct-auth-submit:disabled{opacity:.65;cursor:not-allowed}
          .ct-auth-switch{text-align:center;font-size:13px;color:#77798c;margin:22px 0 0}
          .ct-auth-link{border:0;background:none;color:#6653d5;font:inherit;font-weight:750;cursor:pointer;padding:0 0 0 4px}
          .ct-auth-error{background:#fff1f1;color:#b42318;border:1px solid #ffd6d6;border-radius:9px;padding:11px 12px;font-size:13px;margin-bottom:15px}
          .ct-auth-success{background:#effaf3;color:#187344;border:1px solid #ccebd8;border-radius:9px;padding:11px 12px;font-size:13px;margin-bottom:15px}
          @media(max-width:480px){.ct-auth-card{padding:28px 22px;border-radius:16px}.ct-auth-title{font-size:24px}}
        `}</style>
        <div className="ct-auth-card">
          <div className="ct-auth-brand"><span className="ct-auth-mark">C</span><span>CareerTrack</span></div>
          <p className="ct-auth-eyebrow">JOB APPLICATION TRACKER</p>
          <h1 className="ct-auth-title">{authMode === 'login' ? 'Welcome back' : 'Create your account'}</h1>
          <p className="ct-auth-subtitle">{authMode === 'login' ? 'Sign in to manage your job search in one place.' : 'Create an account to start organizing your career journey.'}</p>

          {authError && <div className="ct-auth-error" role="alert">{authError}</div>}
          {authSuccess && <div className="ct-auth-success" role="status">{authSuccess}</div>}

          <form onSubmit={handleAuthSubmit}>
            {authMode === 'register' && (
              <label className="ct-auth-field">Full name
                <input className="ct-auth-input" type="text" placeholder="Enter your name" autoComplete="name" value={authForm.name} onChange={e => setAuthForm({ ...authForm, name: e.target.value })} required minLength={2} />
              </label>
            )}
            <label className="ct-auth-field">Email address
              <input className="ct-auth-input" type="email" placeholder="you@example.com" autoComplete="email" value={authForm.email} onChange={e => setAuthForm({ ...authForm, email: e.target.value })} required />
            </label>
            <label className="ct-auth-field">Password
              <input className="ct-auth-input" type="password" placeholder="Enter your password" autoComplete={authMode === 'login' ? 'current-password' : 'new-password'} value={authForm.password} onChange={e => setAuthForm({ ...authForm, password: e.target.value })} required minLength={8} />
            </label>
            {authMode === 'register' && (
              <label className="ct-auth-field">Confirm password
                <input className="ct-auth-input" type="password" placeholder="Re-enter your password" autoComplete="new-password" value={authForm.confirmPassword} onChange={e => setAuthForm({ ...authForm, confirmPassword: e.target.value })} required minLength={8} />
              </label>
            )}
            <button className="ct-auth-submit" type="submit" disabled={authLoading}>
              {authLoading ? 'Please wait...' : authMode === 'login' ? 'Sign in' : 'Create account'}
            </button>
          </form>

          <p className="ct-auth-switch">
            {authMode === 'login' ? "Don't have an account?" : 'Already have an account?'}
            <button type="button" className="ct-auth-link" onClick={() => { setAuthMode(authMode === 'login' ? 'register' : 'login'); setAuthError(''); setAuthSuccess('') }}>
              {authMode === 'login' ? 'Sign up' : 'Sign in'}
            </button>
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="app-layout">

      {/* Sidebar */}
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-icon">C</span>
          <span>CareerTrack</span>
        </div>

        <p className="menu-label">MENU</p>

        <nav>
  <a
    href="#dashboard"
    className={`nav-link ${activePage === "dashboard" ? "active" : ""}`}
    onClick={(event) => { event.preventDefault(); setActivePage("dashboard"); window.scrollTo({ top: 0, behavior: "auto" }); }}
  >
    <span>▦</span> Dashboard
  </a>

  <a
    href="#applications"
    className={`nav-link ${activePage === "applications" ? "active" : ""}`}
    onClick={(event) => { event.preventDefault(); setActivePage("applications"); window.scrollTo({ top: 0, behavior: "auto" }); }}
  >
    <span>▤</span> My Applications
  </a>
</nav>

        <div className="sidebar-bottom">
          <div className="profile-avatar">S</div>
          <div>
            <strong>My Workspace</strong>
            <small>{user?.name || user?.email || 'Job Seeker'}</small>
          </div>
          <button type="button" onClick={handleLogout} title="Log out" style={{ marginLeft: 'auto', border: '1px solid #e5e2f4', background: '#fff', color: '#6653d5', borderRadius: '8px', padding: '7px 10px', cursor: 'pointer', fontSize: '12px', fontWeight: 600 }}>Logout</button>
        </div>
      </aside>

      {/* Main dashboard */}
      <main className="main-content" id="dashboard">

        <header className="topbar">
          <div>
            <p className="breadcrumb">Workspace / {activePage === "dashboard" ? "Dashboard" : "My Applications"}</p>
            <h1>{activePage === "dashboard" ? "Dashboard" : "My Applications"}</h1>
          </div>

          {activePage === "applications" && (
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              <button className="primary-btn" onClick={() => setShowForm(true)}>
                + Add Application
              </button>
            </div>
          )}
        </header>

        {activePage === "dashboard" && (
          <>
        {/* Welcome section */}
        <section className="welcome-section">
          <div>
            <p className="welcome-tag">YOUR CAREER JOURNEY</p>
            <h2>Welcome back! 👋</h2>
            <p>
              Track your job applications and stay on top of your career goals.
            </p>
          </div>

          <div className="welcome-icon">💼</div>
        </section>

        {/* Statistics */}
        <section className="stats-grid">
          <div className="stat-card">
            <span className="stat-icon blue">▤</span>
            <p>Total Applications</p>
            <h2>{stats.total}</h2>
            <small>All your applications</small>
          </div>

          <div className="stat-card">
            <span className="stat-icon purple">◷</span>
            <p>Applied</p>
            <h2>{stats.applied}</h2>
            <small>Applications submitted</small>
          </div>

          <div className="stat-card">
            <span className="stat-icon orange">♧</span>
            <p>Interviews</p>
            <h2>{stats.interview}</h2>
            <small>Interview opportunities</small>
          </div>

          <div className="stat-card">
            <span className="stat-icon green">✓</span>
            <p>Offers</p>
            <h2>{stats.offers}</h2>
            <small>Offers received</small>
          </div>
        </section>
          </>
        )}

        {activePage === "applications" && (
        <>
        {/* Applications table */}
        <section className="applications-section" id="applications">
          <div className="section-heading">
            <div>
              <h2>My Applications</h2>
              <p>Manage and monitor all your job applications in one place.</p>
            </div>

            <span className="application-count">
              {filteredApplications.length} Applications
            </span>
          </div>

          <div className="toolbar">
            <input
              type="text"
              placeholder="Search company, role or location..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="search-input"
            />

            <select
              value={filter}
              onChange={e => setFilter(e.target.value)}
              className="filter-select"
            >
              <option value="All">All Status</option>

              {statuses.map(status => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>

          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>COMPANY</th>
                  <th>JOB ROLE</th>
                  <th>LOCATION</th>
                  <th>APPLIED DATE</th>
                  <th>STATUS</th>
                  <th>ACTIONS</th>
                </tr>
              </thead>

              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan="6" className="empty-state">
                      Loading applications...
                    </td>
                  </tr>
                ) : (
                  <>
                    {filteredApplications.map(app => (
                      <tr key={app.id}>
                        <td><strong>{app.company}</strong></td>
                        <td>{app.role}</td>
                        <td>{app.location || '—'}</td>
                        <td>{app.date || '—'}</td>

                        <td>
                          <span
                            className={`status ${app.status.toLowerCase()}`}
                          >
                            {app.status}
                          </span>
                        </td>

                        <td>
                          <div className="actions">
                            <button onClick={() => handleEdit(app)}>
                              Edit
                            </button>

                            <button
                              className="delete-btn"
                              onClick={() => handleDelete(app.id)}
                            >
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}

                    {filteredApplications.length === 0 && (
                      <tr>
                        <td colSpan="6" className="empty-state">
                          <div className="empty-icon">📋</div>
                          <strong>No applications found</strong>
                          <p>Add your first job application to get started.</p>

                          <button
                            className="primary-btn"
                            onClick={() => setShowForm(true)}
                          >
                            + Add Application
                          </button>
                        </td>
                      </tr>
                    )}
                  </>
                )}
              </tbody>
            </table>
          </div>
        </section>
        </>
        )}
      </main>

      {/* Add/Edit application modal */}
      {showForm && (
        <div className="modal-overlay">
          <div className="modal">

            <div className="modal-header">
              <div>
                <h2>
                  {editingId ? 'Edit Application' : 'Add Application'}
                </h2>
                <p>Enter your complete job application details.</p>
              </div>

              <button className="close-btn" onClick={closeForm}>
                ×
              </button>
            </div>

            <form onSubmit={handleSubmit}>

              <h3>Basic Information</h3>

              <label>Company Name *</label>
              <input
                required
                value={form.company}
                onChange={e => updateField('company', e.target.value)}
                placeholder="e.g. Google"
              />

              <label>Job Role *</label>
              <input
                required
                value={form.role}
                onChange={e => updateField('role', e.target.value)}
                placeholder="e.g. Software Engineer"
              />

              <label>Location</label>
              <input
                value={form.location}
                onChange={e => updateField('location', e.target.value)}
                placeholder="e.g. Hyderabad"
              />

              <label>Applied Date *</label>
              <input
                type="date"
                required
                value={form.date}
                onChange={e => updateField('date', e.target.value)}
              />

              <label>Application Status</label>
              <select
                value={form.status}
                onChange={e => updateField('status', e.target.value)}
              >
                {statuses.map(status => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>

              <h3>Job Details</h3>

              <label>Job Type</label>
              <select
                value={form.jobType}
                onChange={e => updateField('jobType', e.target.value)}
              >
                <option value="">Select job type</option>
                <option value="Full-time">Full-time</option>
                <option value="Part-time">Part-time</option>
                <option value="Internship">Internship</option>
                <option value="Contract">Contract</option>
              </select>

              <label>Work Mode</label>
              <select
                value={form.workMode}
                onChange={e => updateField('workMode', e.target.value)}
              >
                <option value="">Select work mode</option>
                <option value="On-site">On-site</option>
                <option value="Hybrid">Hybrid</option>
                <option value="Remote">Remote</option>
              </select>

              <label>Salary / Package</label>
              <input
                value={form.salary}
                onChange={e => updateField('salary', e.target.value)}
                placeholder="e.g. ₹6–8 LPA"
              />

              <label>Job Posting URL</label>
              <input
                type="url"
                value={form.jobUrl}
                onChange={e => updateField('jobUrl', e.target.value)}
                placeholder="https://company.com/careers/job"
              />

              <label>Application Source</label>
              <input
                value={form.source}
                onChange={e => updateField('source', e.target.value)}
                placeholder="e.g. LinkedIn, Naukri, Company Website"
              />

              <label>Priority</label>
              <select
                value={form.priority}
                onChange={e => updateField('priority', e.target.value)}
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>

              <h3>Interviews and Follow-ups</h3>

              <label>Interview Date</label>
              <input
                type="date"
                value={form.interviewDate}
                onChange={e => updateField('interviewDate', e.target.value)}
              />

              <label>Follow-up Date</label>
              <input
                type="date"
                value={form.followUpDate}
                onChange={e => updateField('followUpDate', e.target.value)}
              />

              <h3>Recruiter Details</h3>

              <label>Recruiter / Contact Person</label>
              <input
                value={form.contactPerson}
                onChange={e => updateField('contactPerson', e.target.value)}
                placeholder="Recruiter name"
              />

              <label>Contact Email</label>
              <input
                type="email"
                value={form.contactEmail}
                onChange={e => updateField('contactEmail', e.target.value)}
                placeholder="recruiter@example.com"
              />

              <h3>Additional Information</h3>

              <label>Tags (comma separated)</label>
              <input
                value={form.tags}
                onChange={e => updateField('tags', e.target.value)}
                placeholder="e.g. React, Fresher, Priority"
              />

              <label>Notes</label>
              <textarea
                value={form.notes}
                onChange={e => updateField('notes', e.target.value)}
                placeholder="Interview feedback, recruiter conversations, reminders..."
                rows="4"
              />

              <div className="modal-actions">
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={closeForm}
                >
                  Cancel
                </button>

                <button type="submit" className="primary-btn">
                  {editingId ? 'Save Changes' : 'Add Application'}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
