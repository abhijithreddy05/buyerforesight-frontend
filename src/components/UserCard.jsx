import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, Building2, MapPin } from 'lucide-react';
import './UserCard.css';

export default function UserCard({ user }) {
  return (
    <Link to={`/user/${user.id}`} className="user-card glass-panel animate-fade-in">
      <div className="user-card-header">
        <div className="avatar">
          {user.name.charAt(0)}
        </div>
        <div className="user-title">
          <h3>{user.name}</h3>
          <span className="username">@{user.username}</span>
        </div>
      </div>
      
      <div className="user-card-body">
        <div className="info-row">
          <Mail size={16} />
          <span>{user.email}</span>
        </div>
        <div className="info-row">
          <Phone size={16} />
          <span>{user.phone}</span>
        </div>
        <div className="info-row">
          <Building2 size={16} />
          <span>{user.company.name}</span>
        </div>
        <div className="info-row">
          <MapPin size={16} />
          <span>{user.address.city}</span>
        </div>
      </div>
    </Link>
  );
}
