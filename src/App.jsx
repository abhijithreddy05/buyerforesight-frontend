import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Dashboard from './components/Dashboard';
import UserDetail from './components/UserDetail';
import { Users } from 'lucide-react';
import './App.css'; // Add CSS import

function App() {
  return (
    <div className="app-container">
      <header className="app-header">
        <div className="header-content glass-panel">
          <Link to="/" className="logo-link">
            <Users size={28} className="logo-icon" />
            <h1>Userly</h1>
          </Link>
        </div>
      </header>

      <main className="main-content">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/user/:id" element={<UserDetail />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
