import React from 'react';

export default function IncidentCard({ incident }) {
  const statusClass = `status-badge status-${incident.status}`;
  const statusText = incident.status === 'new' ? 'Новый' : incident.status === 'in_progress' ? 'В работе' : 'Закрыт';
  
  const priorityClass = incident.priority === 'high' ? 'priority-high' : incident.priority === 'medium' ? 'priority-medium' : 'priority-low';
  const priorityText = incident.priority === 'high' ? 'Высокий' : incident.priority === 'medium' ? 'Средний' : 'Низкий';

  return (
    <div className="card">
      <div className="card-header">
        <h3 className="card-title">{incident.title}</h3>
        <span className={statusClass}>{statusText}</span>
      </div>
      <p className="card-desc">{incident.description}</p>
      <div className="card-footer">
        <span>Приоритет: <span className={priorityClass}>{priorityText}</span></span>
        <span>Дата: {incident.created_at}</span>
      </div>
    </div>
  );
}