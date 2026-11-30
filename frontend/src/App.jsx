import { useEffect, useState } from 'react';
import { BrowserRouter, Link, Navigate, NavLink, Route, Routes, useNavigate, useParams } from 'react-router-dom';
import { ArrowRight, Briefcase, Copy, ExternalLink, FolderKanban, Code2, Globe, LogOut, Mail, MapPin, Plus, Sparkles, Trash2, UserRound } from 'lucide-react';
import { api } from './api';
import { AuthProvider, useAuth } from './AuthContext';
import './App.css';

function Logo() {
  return <Link className="brand" to="/"><span className="brand-mark">F</span><span>FreelanceFolio</span></Link>;
}

function Navbar() {
  const { user, logout } = useAuth();
  return <header className={`nav${user ? ' nav-authenticated' : ''}`}><Logo /><nav className="nav-links" aria-label="Main navigation">{user ? <><NavLink to="/dashboard">Dashboard</NavLink><NavLink to="/profile">Profile</NavLink><NavLink to="/projects">Projects</NavLink><button className="icon-button" onClick={logout} aria-label="Log out"><LogOut size={18} /></button></> : <><a href="/#features">Features</a><Link className="button button-ghost" to="/login">Log in</Link><Link className="button button-primary" to="/register">Create portfolio</Link></>}</nav></header>;
}

function Landing() {
  return <><Navbar /><main><section className="hero-section"><div className="eyebrow"><Sparkles size={15} /> Your work, beautifully presented</div><h1>Turn your experience into a portfolio people remember.</h1><p className="hero-copy">Create a polished professional page, organize your best projects, and share one link everywhere.</p><div className="hero-actions"><Link className="button button-primary button-large" to="/register">Build my portfolio <ArrowRight size={18} /></Link><Link className="button button-secondary button-large" to="/login">View dashboard</Link></div></section><section className="feature-grid" id="features"><article><UserRound /><h2>Professional profile</h2><p>Present your headline, story, skills, education, and experience with clarity.</p></article><article><FolderKanban /><h2>Project showcase</h2><p>Organize your strongest work with images, technologies, and direct links.</p></article><article><ExternalLink /><h2>One public link</h2><p>Publish a focused portfolio and share it from your resume, email, or social profile.</p></article></section></main><footer><Logo /><p>Build a professional presence, without the busywork.</p></footer></>;
}

function AuthPage({ mode }) {
  const { user, login, register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  if (user) return <Navigate to="/dashboard" replace />;
  const submit = async (event) => {
    event.preventDefault();
    setBusy(true); setError('');
    try {
      if (mode === 'register') await register(form.name, form.email, form.password);
      else await login(form.email, form.password);
      navigate('/dashboard');
    } catch (err) { setError(err.message); }
    finally { setBusy(false); }
  };
  return <main className="auth-layout"><Link className="auth-back" to="/">← FreelanceFolio</Link><form className="auth-card" onSubmit={submit}><div className="eyebrow">{mode === 'register' ? 'Start for free' : 'Welcome back'}</div><h1>{mode === 'register' ? 'Create your portfolio' : 'Log in to your account'}</h1>{mode === 'register' && <label>Full name<input required minLength="2" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Alex Morgan" /></label>}<label>Email address<input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" /></label><label>Password<input required type="password" minLength={mode === 'register' ? 8 : 1} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder={mode === 'register' ? 'At least 8 characters' : 'Your password'} /></label>{error && <div className="form-error" role="alert">{error}</div>}<button className="button button-primary button-full" disabled={busy}>{busy ? 'Please wait…' : mode === 'register' ? 'Create account' : 'Log in'} <ArrowRight size={18} /></button><p className="auth-switch">{mode === 'register' ? 'Already have an account?' : 'New to FreelanceFolio?'} <Link to={mode === 'register' ? '/login' : '/register'}>{mode === 'register' ? 'Log in' : 'Create one'}</Link></p></form></main>;
}

function Protected({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="loading-screen">Loading…</div>;
  return user ? children : <Navigate to="/login" replace />;
}

function AppShell({ children }) {
  return <><Navbar /><main className="app-shell">{children}</main></>;
}

function Dashboard() {
  const { user } = useAuth();
  const [data, setData] = useState(null);
  useEffect(() => { api('/api/portfolio/me').then(setData).catch(() => {}); }, []);
  const portfolio = data?.portfolio;
  const projects = data?.projects || [];
  const profileStarted = Boolean(portfolio?.headline || portfolio?.bio || portfolio?.location || portfolio?.skills?.length);
  const complete = [portfolio?.headline, portfolio?.bio, portfolio?.location, portfolio?.skills?.length, projects.length].filter(Boolean).length;
  const publicUrl = portfolio?.published ? `${window.location.origin}/u/${portfolio.username}` : '';
  return <AppShell><div className="page-heading"><div><div className="eyebrow">Overview</div><h1>Welcome, {user.name.split(' ')[0]}</h1></div><div className="dashboard-actions"><Link className="button button-secondary" to="/profile"><UserRound size={18} /> {profileStarted ? 'Edit profile' : 'Add profile'}</Link><Link className="button button-primary" to="/projects"><Plus size={18} /> Add project</Link></div></div><section className="stat-grid"><article><span>Profile completion</span><strong>{Math.round((complete / 5) * 100)}%</strong><div className="progress"><i style={{ width: `${(complete / 5) * 100}%` }} /></div></article><article><span>Projects</span><strong>{projects.length}</strong><p>Showcased work</p></article><article><span>Portfolio status</span><strong>{portfolio?.published ? 'Published' : 'Draft'}</strong><p>{portfolio?.published ? 'Visible publicly' : 'Only you can view it'}</p></article></section>{publicUrl && <section className="panel public-link-panel"><div><span>Public portfolio link</span><strong>{publicUrl}</strong></div><div><a className="button button-secondary" href={`/u/${portfolio.username}`} target="_blank" rel="noreferrer">View <ExternalLink size={16} /></a><button className="button button-primary" type="button" onClick={() => navigator.clipboard.writeText(publicUrl).catch(() => {})}><Copy size={16} /> Copy link</button></div></section>}<section className="panel"><div className="panel-heading"><div><h2>Recent projects</h2><p>Your latest work</p></div><Link to="/projects">Manage <ArrowRight size={16} /></Link></div>{projects.length ? <div className="project-list">{projects.slice(0, 4).map((project) => <article key={project._id}><span className="project-icon"><Briefcase size={20} /></span><div><h3>{project.title}</h3><p>{project.technologies?.join(' · ') || 'No technologies added'}</p></div>{project.projectLink && <a href={project.projectLink} target="_blank" rel="noreferrer" aria-label={`Open ${project.title}`}><ExternalLink size={17} /></a>}</article>)}</div> : <div className="empty-state"><FolderKanban /><h3>No projects yet</h3><p>Add your first project to start building your portfolio.</p><Link className="button button-secondary" to="/projects">Create project</Link></div>}</section></AppShell>;
}

function ProfilePage() {
  const [form, setForm] = useState({ username: '', headline: '', bio: '', location: '', skills: '', profileImage: '', contactEmail: '', socialLinks: { github: '', linkedin: '' }, published: false });
  const [status, setStatus] = useState('');
  const [linkStatus, setLinkStatus] = useState('');
  useEffect(() => { api('/api/profile').then(({ portfolio }) => { if (portfolio) setForm({ ...portfolio, skills: (portfolio.skills || []).join(', '), socialLinks: { github: portfolio.socialLinks?.github || '', linkedin: portfolio.socialLinks?.linkedin || '' } }); }).catch(() => {}); }, []);
  const save = async (event) => {
    event.preventDefault(); setStatus('');
    try {
      const payload = { ...form, skills: form.skills.split(',').map((skill) => skill.trim()).filter(Boolean) };
      await api('/api/profile', { method: 'PUT', body: JSON.stringify(payload) });
      setStatus('Profile saved');
      setLinkStatus(payload.published ? 'Your public portfolio link is ready' : '');
    } catch (error) { setStatus(error.message); }
  };
  const publicUrl = form.published && form.username ? `${window.location.origin}/u/${form.username}` : '';
  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(publicUrl);
      setLinkStatus('Link copied');
    } catch {
      setLinkStatus('Copy failed. Select the link manually.');
    }
  };
  return <AppShell><div className="page-heading"><div><div className="eyebrow">Portfolio</div><h1>Profile details</h1></div>{form.published && <a className="button button-secondary" href={`/u/${form.username}`} target="_blank" rel="noreferrer">View public page <ExternalLink size={17} /></a>}</div><form className="form-grid" onSubmit={save}><section className="panel"><h2>Public identity</h2><label>Unique username<div className="input-prefix"><span>/u/</span><input required value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value.toLowerCase() })} /></div></label><label>Professional headline<input value={form.headline} onChange={(e) => setForm({ ...form, headline: e.target.value })} placeholder="Product designer & frontend developer" /></label><label>About you<textarea rows="5" value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} placeholder="Tell people what you do and what makes your work useful…" /></label><label>Location<input value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} placeholder="Mumbai, India" /></label><label>Skills <small>Separate with commas</small><input value={form.skills} onChange={(e) => setForm({ ...form, skills: e.target.value })} placeholder="React, Figma, Branding" /></label></section><section className="panel"><h2>Contact & links</h2><label>Contact email<input type="email" value={form.contactEmail} onChange={(e) => setForm({ ...form, contactEmail: e.target.value })} /></label><label>GitHub<input value={form.socialLinks.github} onChange={(e) => setForm({ ...form, socialLinks: { ...form.socialLinks, github: e.target.value } })} placeholder="https://github.com/you" /></label><label>LinkedIn<input value={form.socialLinks.linkedin} onChange={(e) => setForm({ ...form, socialLinks: { ...form.socialLinks, linkedin: e.target.value } })} placeholder="https://linkedin.com/in/you" /></label><label className="toggle-row"><input type="checkbox" checked={form.published} onChange={(e) => setForm({ ...form, published: e.target.checked })} /><span><strong>Publish portfolio</strong><small>Make it visible at /u/{form.username}</small></span></label></section>{publicUrl && <section className="panel public-link-panel full-width"><div><span>Shareable public link</span><strong>{publicUrl}</strong></div><button className="button button-primary" type="button" onClick={copyLink}><Copy size={16} /> Copy link</button></section>}<div className="form-actions"><span className={status === 'Profile saved' ? 'success-text' : ''}>{status || linkStatus}</span><button className="button button-primary" type="submit">Save & publish</button></div></form></AppShell>;
}

function ProjectsPage() {
  const empty = { title: '', description: '', technologies: '', projectLink: '', githubLink: '' };
  const [projects, setProjects] = useState([]);
  const [form, setForm] = useState(empty);
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState('');
  const load = () => api('/api/projects').then(({ projects }) => setProjects(projects)).catch((err) => setError(err.message));
  useEffect(() => { load(); }, []);
  const submit = async (event) => {
    event.preventDefault(); setError('');
    const payload = { ...form, technologies: form.technologies.split(',').map((item) => item.trim()).filter(Boolean) };
    try {
      if (editing) await api(`/api/projects/${editing}`, { method: 'PUT', body: JSON.stringify(payload) });
      else await api('/api/projects', { method: 'POST', body: JSON.stringify(payload) });
      setForm(empty); setEditing(null); load();
    } catch (err) { setError(err.message); }
  };
  const edit = (project) => {
    setEditing(project._id);
    setForm({ title: project.title, description: project.description || '', technologies: (project.technologies || []).join(', '), projectLink: project.projectLink || '', githubLink: project.githubLink || '' });
  };
  const remove = async (id) => {
    if (!window.confirm('Delete this project?')) return;
    await api(`/api/projects/${id}`, { method: 'DELETE' });
    load();
  };
  return (
    <AppShell>
      <div className="page-heading"><div><div className="eyebrow">Work</div><h1>Projects</h1></div></div>
      <div className="projects-layout">
        <form className="panel project-form" onSubmit={submit}>
          <h2>{editing ? 'Edit project' : 'Add project'}</h2>
          {error && <div className="form-error">{error}</div>}
          <label>Project title<input required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Analytics dashboard" /></label>
          <label>Description<textarea rows="4" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="What problem did it solve?" /></label>
          <label>Technologies <small>Separate with commas</small><input value={form.technologies} onChange={(e) => setForm({ ...form, technologies: e.target.value })} placeholder="React, Node.js, MongoDB" /></label>
          <label>Live project URL<input type="url" value={form.projectLink} onChange={(e) => setForm({ ...form, projectLink: e.target.value })} placeholder="https://" /></label>
          <label>GitHub URL<input type="url" value={form.githubLink} onChange={(e) => setForm({ ...form, githubLink: e.target.value })} placeholder="https://github.com/" /></label>
          <div className="form-actions">
            {editing && <button type="button" className="button button-ghost" onClick={() => { setEditing(null); setForm(empty); }}>Cancel</button>}
            <button className="button button-primary" type="submit">{editing ? 'Save changes' : 'Add project'}</button>
          </div>
        </form>
        <section className="panel project-gallery">
          <h2>Your work <span>{projects.length}</span></h2>
          {projects.length ? <div className="gallery">{projects.map((project) => <article key={project._id}>
            <div className="project-card-body">
              <h3>{project.title}</h3><p>{project.description}</p>
              <div className="tag-row">{project.technologies?.map((tech) => <span key={tech}>{tech}</span>)}</div>
              <div className="card-actions">
                <button className="button button-ghost" onClick={() => edit(project)}>Edit</button>
                <button className="icon-button danger" onClick={() => remove(project._id)} aria-label={`Delete ${project.title}`}><Trash2 size={17} /></button>
                {project.projectLink && <a className="icon-button" href={project.projectLink} target="_blank" rel="noreferrer" aria-label="Open live project"><ExternalLink size={17} /></a>}
              </div>
            </div>
          </article>)}</div> : <div className="empty-state"><FolderKanban /><h3>No projects yet</h3><p>Your saved projects will appear here.</p></div>}
        </section>
      </div>
    </AppShell>
  );
}

function PublicPortfolio() {
  const { username } = useParams();
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  useEffect(() => { api(`/api/portfolio/${username}`).then(setData).catch((err) => setError(err.message)); }, [username]);
  if (error) return <main className="public-state"><div className="eyebrow">Portfolio unavailable</div><h1>{error}</h1><Link className="button button-primary" to="/">Go to FreelanceFolio</Link></main>;
  if (!data) return <div className="loading-screen">Loading portfolio…</div>;
  const { portfolio, projects, user } = data;
  const name = user?.name || 'Freelancer';
  const initials = name.split(/\s+/).map((part) => part[0]).join('').slice(0, 2).toUpperCase();
  return <main className="public-page"><nav className="public-nav"><Logo /><div>{portfolio.location && <span><MapPin size={15} /> {portfolio.location}</span>}</div></nav><header className="public-hero"><div><div className="eyebrow">Available for select projects</div><h1>{portfolio.headline || 'Independent professional'}</h1><p>{portfolio.bio || 'A professional portfolio focused on thoughtful, useful work.'}</p><div className="public-actions">{portfolio.contactEmail && <a className="button button-primary" href={`mailto:${portfolio.contactEmail}`}><Mail size={17} /> Get in touch</a>}</div></div><div className="profile-identity">{portfolio.profileImage ? <img className="profile-image" src={portfolio.profileImage} alt={`${name}'s profile`} /> : <div className="profile-monogram">{initials}</div>}<h2 className="profile-name">{name}</h2></div></header>{portfolio.skills?.length > 0 && <section className="public-section"><h2>Skills</h2><div className="tag-row large">{portfolio.skills.map((skill) => <span key={skill}>{skill}</span>)}</div></section>}<section className="public-section"><h2>Selected work</h2>{projects.length ? <div className="public-projects">{projects.map((project) => <article key={project._id}><div><h3>{project.title}</h3><p>{project.description}</p><div className="public-links">{project.projectLink && <a href={project.projectLink} target="_blank" rel="noreferrer">Live <ExternalLink size={15} /></a>}{project.githubLink && <a href={project.githubLink} target="_blank" rel="noreferrer"><Code2 size={15} /> Code</a>}</div></div></article>)}</div> : <p className="muted">No published projects yet.</p>}</section><footer className="public-footer"><Logo /><div>{portfolio.socialLinks?.github && <a href={portfolio.socialLinks.github} aria-label="Code repository"><Code2 size={19} /></a>}{portfolio.socialLinks?.linkedin && <a href={portfolio.socialLinks.linkedin} aria-label="LinkedIn"><Globe size={19} /></a>}</div></footer></main>;
}

function App() {
  return <BrowserRouter><AuthProvider><Routes><Route path="/" element={<Landing />} /><Route path="/login" element={<AuthPage mode="login" />} /><Route path="/register" element={<AuthPage mode="register" />} /><Route path="/dashboard" element={<Protected><Dashboard /></Protected>} /><Route path="/profile" element={<Protected><ProfilePage /></Protected>} /><Route path="/projects" element={<Protected><ProjectsPage /></Protected>} /><Route path="/u/:username" element={<PublicPortfolio />} /><Route path="*" element={<Navigate to="/" replace />} /></Routes></AuthProvider></BrowserRouter>;
}

export default App;
