import React, { useState, useMemo } from 'react';
import { useAuth } from '../context/AuthContext';
import IncidentCard from '../components/IncidentCard';
import IncidentModal from '../components/IncidentModal'; // Подключили модалку

const initialIncidents = [
  { id: 1, title: 'Не работает принтер', description: 'Не печатает документы, выдает ошибку.', status: 'new', priority: 'medium', created_at: '2026-11-18' },
  { id: 2, title: 'Упал сервер', description: 'Сервер не отвечает, сайт недоступен.', status: 'in_progress', priority: 'high', created_at: '2026-11-17' },
  { id: 3, title: 'Забыл пароль', description: 'Нужно восстановить доступ к почте.', status: 'closed', priority: 'low', created_at: '2026-11-16' },
];

export default function Dashboard() {
  const { user, logout } = useAuth();
  const [incidents, setIncidents] = useState(initialIncidents);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  
  const [isModalOpen, setIsModalOpen] = useState(false); 

  const filteredIncidents = useMemo(() => {
    return incidents.filter(inc => {
      const matchesSearch = inc.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            inc.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = filterStatus === 'all' || inc.status === filterStatus;
      return matchesSearch && matchesStatus;
    });
  }, [incidents, searchTerm, filterStatus]);

  return (
    <div>
      <header>
        <h1>Incident Tracker</h1>
        <div className="user-info">
          <span>{user?.email} ({user?.role})</span>
          <button onClick={logout} className="btn btn-danger">Выйти</button>
        </div>
      </header>

      <main>
        <div className="dashboard-header">
          <h2>Список инцидентов</h2>
          {}
          <button className="btn" onClick={() => setIsModalOpen(true)}>+ Создать инцидент</button>
        </div>

        <div className="filters">
          <input 
            type="text" 
            placeholder="Поиск по названию или описанию..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
            <option value="all">Все статусы</option>
            <option value="new">Новые</option>
            <option value="in_progress">В работе</option>
            <option value="closed">Закрытые</option>
          </select>
        </div>

        <div>
          {filteredIncidents.length === 0 ? (
            <p style={{textAlign: 'center', color: '#666'}}>Инциденты не найдены.</p>
          ) : (
            filteredIncidents.map(inc => (
              <IncidentCard key={inc.id} incident={inc} />
            ))
          )}
        </div>
      </main>

      {}
      <IncidentModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onAdd={(newIncident) => setIncidents([newIncident, ...incidents])} 
      />
    </div>
  );
}