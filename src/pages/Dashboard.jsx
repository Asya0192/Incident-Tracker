import React, { useState, useMemo, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import IncidentCard from '../components/IncidentCard';
import IncidentModal from '../components/IncidentModal';

export default function Dashboard() {
  const { user, logout } = useAuth();
  const [incidents, setIncidents] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  const fetchIncidents = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/incidents');
      const data = await response.json();
      setIncidents(data);
      setLoading(false);
    } catch (error) {
      console.error('Ошибка при загрузке данных:', error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchIncidents();
  }, []);

  const handleAddIncident = async (newIncidentData) => {
    try {
      const response = await fetch('http://localhost:5000/api/incidents', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newIncidentData)
      });

      if (response.ok) {
        const savedIncident = await response.json();
        setIncidents([savedIncident, ...incidents]);
        setIsModalOpen(false);
      } else {
        alert('Ошибка при сохранении инцидента');
      }
    } catch (error) {
      console.error('Ошибка:', error);
      alert('Сервер не отвечает');
    }
  };

  const handleStatusChange = async (incidentId, newStatus) => {
    try {
      const response = await fetch(`http://localhost:5000/api/incidents/${incidentId}/status`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      });

      if (response.ok) {
        setIncidents(incidents.map(inc => 
          inc.id === incidentId ? { ...inc, status: newStatus } : inc
        ));
      } else {
        alert('Ошибка при обновлении статуса');
      }
    } catch (error) {
      console.error(error);
    }
  };

  const filteredIncidents = useMemo(() => {
    return incidents.filter(inc => {
      const title = inc.title || '';
      const desc = inc.description || '';
      
      const matchesSearch = title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            desc.toLowerCase().includes(searchTerm.toLowerCase());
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
          {loading ? (
            <p style={{textAlign: 'center'}}>Загрузка...</p>
          ) : filteredIncidents.length === 0 ? (
            <p style={{textAlign: 'center', color: '#666'}}>Инциденты не найдены.</p>
          ) : (
            filteredIncidents.map(inc => (
              <IncidentCard 
                key={inc.id} 
                incident={inc} 
                isAdmin={user?.role === 'admin'} 
                onStatusChange={handleStatusChange} 
              />
            ))
          )}
        </div>
      </main>

      <IncidentModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onAdd={handleAddIncident} 
      />
    </div>
  );
}