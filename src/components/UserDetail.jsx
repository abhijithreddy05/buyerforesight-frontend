import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { 
  ArrowLeft, Mail, Phone, Globe, MapPin, 
  Building2, Briefcase, Hash, User
} from 'lucide-react';
import './UserDetail.css';

export default function UserDetail() {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`https://jsonplaceholder.typicode.com/users/${id}`);
        setUser(response.data);
        setError(null);
      } catch (err) {
        setError("Could not load user details. They might not exist.");
      } finally {
        setLoading(false);
      }
    };
    
    fetchUser();
  }, [id]);

  if (loading) return <div className="loader" />;
  if (error) return (
    <div className="error-container">
      <div className="error-message">{error}</div>
      <Link to="/" className="back-link btn-primary">Back to Dashboard</Link>
    </div>
  );
  if (!user) return null;

  return (
    <div className="user-detail-page animate-fade-in">
      <div className="detail-header">
        <Link to="/" className="back-link">
          <ArrowLeft size={20} />
          Back to Directory
        </Link>
      </div>

      <div className="profile-container glass-panel">
        <div className="profile-header">
          <div className="profile-avatar">
            {user.name.charAt(0)}
          </div>
          <div className="profile-title">
            <h2>{user.name}</h2>
            <span className="profile-username">@{user.username} <span className="id-badge">ID: {user.id}</span></span>
          </div>
        </div>

        <div className="profile-grid">
          {/* Contact Info */}
          <div className="info-section">
            <h3 className="section-title">
              <User size={18} /> Contact Information
            </h3>
            <div className="info-card">
              <div className="detail-row">
                <Mail className="icon" size={18} />
                <div className="detail-content">
                  <span className="label">Email</span>
                  <a href={`mailto:${user.email}`} className="value link">{user.email}</a>
                </div>
              </div>
              <div className="detail-row">
                <Phone className="icon" size={18} />
                <div className="detail-content">
                  <span className="label">Phone</span>
                  <a href={`tel:${user.phone.split(' ')[0]}`} className="value link">{user.phone}</a>
                </div>
              </div>
              <div className="detail-row">
                <Globe className="icon" size={18} />
                <div className="detail-content">
                  <span className="label">Website</span>
                  <a href={`http://${user.website}`} target="_blank" rel="noopener noreferrer" className="value link">
                    {user.website}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Company Info */}
          <div className="info-section">
            <h3 className="section-title">
              <Building2 size={18} /> Company Details
            </h3>
            <div className="info-card">
              <div className="detail-row">
                <Briefcase className="icon" size={18} />
                <div className="detail-content">
                  <span className="label">Company Name</span>
                  <span className="value font-medium">{user.company.name}</span>
                </div>
              </div>
              <div className="detail-row">
                <Hash className="icon" size={18} />
                <div className="detail-content">
                  <span className="label">Catchphrase</span>
                  <span className="value italic">"{user.company.catchPhrase}"</span>
                </div>
              </div>
              <div className="detail-row">
                <ArrowLeft className="icon opacity-0" size={18} />
                <div className="detail-content">
                  <span className="label">Business Strategy</span>
                  <span className="value">{user.company.bs}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Address Info */}
          <div className="info-section full-width">
            <h3 className="section-title">
              <MapPin size={18} /> Address
            </h3>
            <div className="info-card address-card">
              <div className="address-details">
                <div className="detail-row">
                  <div className="detail-content">
                    <span className="label">Street</span>
                    <span className="value">{user.address.street}, {user.address.suite}</span>
                  </div>
                </div>
                <div className="detail-row">
                  <div className="detail-content">
                    <span className="label">City</span>
                    <span className="value font-medium">{user.address.city}</span>
                  </div>
                </div>
                <div className="detail-row">
                  <div className="detail-content">
                    <span className="label">Zipcode</span>
                    <span className="value">{user.address.zipcode}</span>
                  </div>
                </div>
              </div>
              
              <div className="map-placeholder">
                <MapPin size={32} className="map-icon" />
                <span>Lat: {user.address.geo.lat}</span>
                <span>Lng: {user.address.geo.lng}</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
