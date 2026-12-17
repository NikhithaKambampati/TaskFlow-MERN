import React from 'react';
import { CalendarDays, Check, Circle, Clock3, MoreHorizontal, Pencil, Trash2 } from 'lucide-react';

export default function TaskCard({ task, onEdit, onDelete, onStatus }) {
  const date = task.dueDate ? new Date(task.dueDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' }) : 'No due date';
  const overdue = task.dueDate && new Date(task.dueDate) < new Date(new Date().toDateString()) && task.status !== 'Completed';
  return (
    <article className={`task-card ${task.status === 'Completed' ? 'is-complete' : ''}`}>
      <button className={`check-btn ${task.status === 'Completed' ? 'checked' : ''}`} onClick={() => onStatus(task)} aria-label={task.status === 'Completed' ? 'Mark pending' : 'Mark completed'}>
        {task.status === 'Completed' ? <Check size={15}/> : <Circle size={19}/>}
      </button>
      <div className="task-main">
        <div className="task-title-row"><h3>{task.title}</h3><span className={`priority priority-${task.priority.toLowerCase()}`}>{task.priority}</span></div>
        {task.description && <p className="task-description">{task.description}</p>}
        <div className="task-meta">
          <span className={overdue ? 'overdue' : ''}><CalendarDays size={14}/>{date}{overdue ? ' · Overdue' : ''}</span>
          <span><Clock3 size={14}/>{task.status}</span>
        </div>
      </div>
      <div className="task-actions">
        <button className="icon-btn" onClick={() => onEdit(task)} aria-label="Edit task"><Pencil size={16}/></button>
        <button className="icon-btn danger-hover" onClick={() => onDelete(task)} aria-label="Delete task"><Trash2 size={16}/></button>
      </div>
    </article>
  );
}
