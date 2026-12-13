import React, { useState } from 'react';

export default function IncidentModal({ isOpen, onClose, onAdd }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('low');

  if (!isOpen) return null; // Если окно закрыто, ничего не показываем

  const handleSubmit = (e) => {
    e.preventDefault();
    const newIncident = {
      id: Date.now(), // Уникальный ID на основе времени
      title,
      description,
      status: 'new', // По умолчанию новый
      priority,
      created_at: new Date().toLocaleDateString('ru-RU')
    };
    onAdd(newIncident);
    // Очищаем поля и закрываем окно
    setTitle('');
    setDescription('');
    setPriority('low');
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>Создать инцидент</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Название</label>
            <input 
              type="text" 
              value={title} 
              onChange={(e) => setTitle(e.target.value)} 
              required 
            />
          </div>
          <div className="form-group">
            <label>Описание</label>
            <textarea 
              value={description} 
              onChange={(e) => setDescription(e.target.value)} 
              required 
              rows="3"
            />
          </div>
          <div className="form-group">
            <label>Приоритет</label>
            <select value={priority} onChange={(e) => setPriority(e.target.value)}>
              <option value="low">Низкий</option>
              <option value="medium">Средний</option>
              <option value="high">Высокий</option>
            </select>
          </div>
          <div className="modal-actions">
            <button type="button" onClick={onClose} className="btn btn-cancel">Отмена</button>
            <button type="submit" className="btn">Сохранить</button>
          </div>
        </form>
      </div>
    </div>
  );
}