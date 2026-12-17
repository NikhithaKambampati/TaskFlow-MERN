import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Activity, ArrowUpRight, CheckCircle2, CircleDashed, ClipboardList, LayoutDashboard, ListTodo, Plus, Search, Sparkles, Target } from 'lucide-react';
import { taskApi } from './services/api.js';
import TaskCard from './components/TaskCard.jsx';
import TaskForm from './components/TaskForm.jsx';

const filters = ['All tasks', 'Pending', 'In Progress', 'Completed'];

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('All tasks');
  const [priority, setPriority] = useState('All priorities');
  const [modal, setModal] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [toast, setToast] = useState('');

  const loadTasks = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const params = {};
      if (search.trim()) params.search = search.trim();
      if (status !== 'All tasks') params.status = status;
      if (priority !== 'All priorities') params.priority = priority;
      const result = await taskApi.list(params);
      setTasks(result.data || []);
    } catch (err) { setError(err.message); }
    finally { setLoading(false); }
  }, [search, status, priority]);

  useEffect(() => { loadTasks(); }, [loadTasks]);

  const stats = useMemo(() => ({
    total: tasks.length,
    pending: tasks.filter(t => t.status === 'Pending').length,
    progress: tasks.filter(t => t.status === 'In Progress').length,
    completed: tasks.filter(t => t.status === 'Completed').length
  }), [tasks]);

  function notify(message) {
    setToast(message);
    window.setTimeout(() => setToast(''), 2600);
  }

  async function saveTask(data) {
    setSaving(true);
    try {
      if (modal?.task) await taskApi.update(modal.task._id, data);
      else await taskApi.create(data);
      setModal(null);
      notify(modal?.task ? 'Task updated successfully.' : 'Task created successfully.');
      await loadTasks();
    } finally { setSaving(false); }
  }

  async function deleteTask(task) {
    if (!window.confirm(`Delete "${task.title}"? This cannot be undone.`)) return;
    try { await taskApi.remove(task._id); notify('Task deleted.'); await loadTasks(); }
    catch (err) { setError(err.message); }
  }

  async function toggleStatus(task) {
    const next = task.status === 'Completed' ? 'Pending' : 'Completed';
    try { await taskApi.update(task._id, { status: next }); notify(next === 'Completed' ? 'Nice work — task completed!' : 'Task moved to pending.'); await loadTasks(); }
    catch (err) { setError(err.message); }
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#"><span className="brand-mark"><Target size={21}/></span><span>taskflow<span className="brand-dot">.</span></span></a>
        <div className="side-label">WORKSPACE</div>
        <button className="nav-item active"><LayoutDashboard size={18}/>Overview</button>
        <button className="nav-item" onClick={() => { setStatus('All tasks'); setPriority('All priorities'); }}><ListTodo size={18}/>All tasks</button>
        <div className="side-label side-label-spaced">YOUR FILTERS</div>
        {filters.slice(1).map((f, i) => <button key={f} className={`nav-item ${status === f ? 'selected' : ''}`} onClick={() => setStatus(f)}><span className={`filter-dot dot-${i}`}/>{f}</button>)}
        <div className="sidebar-bottom">
          <div className="tip-card"><span className="tip-icon"><Sparkles size={17}/></span><strong>Small steps add up.</strong><p>Keep your focus on what matters today.</p></div>
          <div className="profile"><div className="avatar">TF</div><div><strong>My workspace</strong><span>Personal planner</span></div></div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar"><div className="breadcrumb">Workspace <span>/</span> Overview</div><div className="topbar-right"><span className="live-dot"/>All changes saved</div></header>
        <section className="welcome">
          <div><span className="eyebrow"><Activity size={13}/> YOUR PRODUCTIVITY SPACE</span><h1>Make today <span>count.</span></h1><p>A clear mind starts with an organized plan. What will you get done?</p></div>
          <button className="btn btn-primary add-top" onClick={() => setModal({ task: null })}><Plus size={17}/>New task</button>
        </section>

        <section className="stats-grid" aria-label="Task statistics">
          <Stat icon={<ClipboardList size={19}/>} label="Total tasks" value={stats.total} tone="purple"/>
          <Stat icon={<CircleDashed size={19}/>} label="Pending" value={stats.pending} tone="amber"/>
          <Stat icon={<Activity size={19}/>} label="In progress" value={stats.progress} tone="blue"/>
          <Stat icon={<CheckCircle2 size={19}/>} label="Completed" value={stats.completed} tone="green"/>
        </section>

        <section className="tasks-section">
          <div className="section-heading"><div><span className="eyebrow">YOUR WORK</span><h2>Tasks <span className="count-pill">{tasks.length}</span></h2></div><div className="section-note"><ArrowUpRight size={15}/>One task at a time</div></div>
          <div className="toolbar">
            <div className="search-box"><Search size={17}/><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search your tasks..." aria-label="Search tasks"/></div>
            <select value={status} onChange={e => setStatus(e.target.value)} aria-label="Filter by status"><option>All tasks</option><option>Pending</option><option>In Progress</option><option>Completed</option></select>
            <select value={priority} onChange={e => setPriority(e.target.value)} aria-label="Filter by priority"><option>All priorities</option><option>Low</option><option>Medium</option><option>High</option></select>
          </div>
          {error && <div className="error-banner" role="alert">{error}<button onClick={loadTasks}>Try again</button></div>}
          {loading ? <div className="loading-state">Loading your tasks...</div> :
            tasks.length ? <div className="task-list">{tasks.map(task => <TaskCard key={task._id} task={task} onEdit={task => setModal({ task })} onDelete={deleteTask} onStatus={toggleStatus}/>)}</div> :
            <div className="empty-state"><div className="empty-icon"><ClipboardList size={25}/></div><h3>{search || status !== 'All tasks' || priority !== 'All priorities' ? 'No matching tasks' : 'Your list is a blank canvas'}</h3><p>{search || status !== 'All tasks' || priority !== 'All priorities' ? 'Try changing your search or filters.' : 'Add your first task and turn your plans into progress.'}</p>{!search && status === 'All tasks' && priority === 'All priorities' && <button className="btn btn-primary" onClick={() => setModal({ task: null })}><Plus size={16}/>Create your first task</button>}</div>
          }
        </section>
        <footer className="footer"><span>TaskFlow <b>·</b> Built to help you focus</span><span>{stats.completed} of {stats.total} tasks completed</span></footer>
      </main>
      {modal && <TaskForm initialTask={modal.task} onClose={() => setModal(null)} onSave={saveTask} saving={saving}/>}
      {toast && <div className="toast"><CheckCircle2 size={17}/>{toast}</div>}
    </div>
  );
}

function Stat({ icon, label, value, tone }) {
  return <article className="stat-card"><div className={`stat-icon ${tone}`}>{icon}</div><div><span>{label}</span><strong>{value}</strong></div><div className="stat-spark">✳</div></article>;
}
