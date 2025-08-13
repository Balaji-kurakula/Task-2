import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import TodoList from './todo/TodoList';
import { LogOut, User } from 'lucide-react';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div className="header-content">
          <div className="user-info">
            <User className="user-icon" size={20} />
            <span className="user-name">Welcome, {user?.name}!</span>
          </div>
          
          <button
            onClick={handleLogout}
            className="logout-btn"
            aria-label="Logout"
          >
            <LogOut size={20} />
            Logout
          </button>
        </div>
      </header>

      <main className="dashboard-main">
        <TodoList />
      </main>
    </div>
  );
};

export default Dashboard;