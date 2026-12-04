import React from 'react';
import { useAuth } from '../context/AuthContext';

export default function Dashboard() {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow-sm p-4 flex justify-between items-center">
        <h1 className="text-xl font-bold text-blue-600">Incident Tracker</h1>
        <div className="flex items-center gap-4">
          <span className="text-sm text-gray-600">{user?.email} ({user?.role})</span>
          <button onClick={logout} className="text-red-500 hover:text-red-700 font-medium">
            Выйти
          </button>
        </div>
      </header>

      <main className="p-8 max-w-6xl mx-auto">
        <h2 className="text-2xl font-bold mb-4">Список инцидентов</h2>
        <div className="bg-white p-6 rounded-lg shadow">
          <p className="text-gray-500">Здесь скоро появится таблица с инцидентами.</p>
        </div>
      </main>
    </div>
  );
}