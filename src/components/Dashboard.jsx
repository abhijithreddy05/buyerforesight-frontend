import React, { useState, useMemo } from 'react';
import { useUsers } from '../hooks/useUsers';
import { Search, ArrowUpDown, ChevronDown, ChevronUp } from 'lucide-react';
import UserCard from './UserCard';
import './Dashboard.css';

export default function Dashboard() {
  const { users, loading, error } = useUsers();
  const [searchQuery, setSearchQuery] = useState('');
  const [sortConfig, setSortConfig] = useState({ key: 'name', direction: 'asc' });

  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const filteredAndSortedUsers = useMemo(() => {
    let result = [...users];

    if (searchQuery) {
      const lowerQuery = searchQuery.toLowerCase();
      result = result.filter(
        (u) =>
          u.name.toLowerCase().includes(lowerQuery) ||
          u.email.toLowerCase().includes(lowerQuery)
      );
    }

    if (sortConfig.key) {
      result.sort((a, b) => {
        let aValue = a[sortConfig.key];
        let bValue = b[sortConfig.key];

        if (sortConfig.key === 'company') {
          aValue = a.company.name;
          bValue = b.company.name;
        }

        if (aValue < bValue) return sortConfig.direction === 'asc' ? -1 : 1;
        if (aValue > bValue) return sortConfig.direction === 'asc' ? 1 : -1;
        return 0;
      });
    }

    return result;
  }, [users, searchQuery, sortConfig]);

  if (loading) return <div className="loader" />;
  if (error) return <div className="error-message">Error: {error}</div>;

  return (
    <div className="dashboard animate-fade-in">
      <div className="dashboard-controls glass-panel">
        <div className="search-bar">
          <Search size={20} className="search-icon" />
          <input
            type="text"
            placeholder="Search by name or email..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        
        <div className="sort-controls">
          <span className="sort-label">Sort by:</span>
          <button 
            className={`sort-btn ${sortConfig.key === 'name' ? 'active' : ''}`}
            onClick={() => handleSort('name')}
          >
            Name 
            {sortConfig.key === 'name' && (sortConfig.direction === 'asc' ? <ChevronUp size={16}/> : <ChevronDown size={16}/>)}
            {sortConfig.key !== 'name' && <ArrowUpDown size={16}/>}
          </button>
          <button 
            className={`sort-btn ${sortConfig.key === 'company' ? 'active' : ''}`}
            onClick={() => handleSort('company')}
          >
            Company
            {sortConfig.key === 'company' && (sortConfig.direction === 'asc' ? <ChevronUp size={16}/> : <ChevronDown size={16}/>)}
            {sortConfig.key !== 'company' && <ArrowUpDown size={16}/>}
          </button>
        </div>
      </div>

      <div className="users-grid">
        {filteredAndSortedUsers.length > 0 ? (
          filteredAndSortedUsers.map((user) => (
            <UserCard key={user.id} user={user} />
          ))
        ) : (
          <div className="no-results">No users found matching your search.</div>
        )}
      </div>
    </div>
  );
}
