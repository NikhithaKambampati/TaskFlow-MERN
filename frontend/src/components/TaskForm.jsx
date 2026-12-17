import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';

const emptyForm = { title: '', description: '', priority: 'Medium', status: 'Pending', dueDate: '' };

export default function TaskForm({ initialTask, onClose, onSave, saving }) {
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState('');

  useEffect(() => {
    if (initialTask) setForm({
      title: initialTask.title || '',
      description: initialTask.description || '',
      priority: initialTask.priority || 'Medium',
      status: initialTask.status || 'Pending',
      dueDate: initialTask.dueDate ? initialTask.dueDate.slice(0, 10) : ''
    });
  }, [initialTask]);

  function change(event) {
    setForm(current => ({ ...current, [event.target.name]: event.target.value }));
  }

  async function submit(event) {
    event.preventDefault();
    if (!form.title.trim()) return setError('Please enter a task title.');
    if (form.title.trim().length > 100) return setError('Title must be 100 characters or fewer.');
    setError('');
    try {
      await onSave({ ...form, title: form.title.trim(), dueDate: form.dueDate || null });
    } catch (err) { setError(err.message); }
  }

  return (
    <div className="modal-backdrop" onMouseDown={e => e.target === e.currentTarget && onClose()}>
      <section className="modal" role="dialog" aria-modal="true" aria-labelledby="form-title">
        <div className="modal-head">
          <div><span className="eyebrow">TASK DETAILS</span><h2 id="form-title">{initialTask ? 'Edit task' : 'Create a task'}</h2></div>
          <button className="icon-btn" onClick={onClose} aria-label="Close"><X size={19}/></button>
        </div>
        <form onSubmit={submit} className="task-form">
          <label>Task title <span className="required">*</span>
            <input autoFocus name="title" value={form.title} onChange={change} maxLength="100" placeholder="e.g. Finish project documentation" />
          </label>
          <label>Description
            <textarea name="description" value={form.description} onChange={change} maxLength="1000" rows="3" placeholder="Add a few details..." />
          </label>
          <div className="form-grid">
            <label>Priority
              <select name="priority" value={form.priority} onChange={change}>
                <option>Low</option><option>Medium</option><option>High</option>
              </select>
            </label>
            <label>Status
              <select name="status" value={form.status} onChange={change}>
                <option>Pending</option><option>In Progress</option><option>Completed</option>
              </select>
            </label>
          </div>
          <label>Due date
            <input type="date" name="dueDate" value={form.dueDate} onChange={change} />
          </label>
          {error && <p className="form-error" role="alert">{error}</p>}
          <div className="form-actions">
            <button type="button" className="btn btn-quiet" onClick={onClose}>Cancel</button>
            <button className="btn btn-primary" disabled={saving}>{saving ? 'Saving...' : initialTask ? 'Save changes' : 'Create task'}</button>
          </div>
        </form>
      </section>
    </div>
  );
}
