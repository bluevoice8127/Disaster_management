import React, { useState, useEffect } from 'react';
import { FiAlertCircle, FiBell, FiMapPin, FiClock } from 'react-icons/fi';
import './Alerts.css';

const Alerts = () => {
  const [alerts, setAlerts] = useState([
    {
      id: 1,
      type: 'Flood Warning',
      severity: 'high',
      location: 'Coastal Regions',
      message: 'Heavy rainfall expected in coastal areas. Evacuation may be required.',
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
      active: true
    },
    {
      id: 2,
      type: 'Earthquake Alert',
      severity: 'medium',
      location: 'Pacific Ring',
      message: 'Seismic activity detected. Stay alert and be prepared.',
      timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000),
      active: true
    },
    {
      id: 3,
      type: 'Cyclone Watch',
      severity: 'high',
      location: 'Bay of Bengal',
      message: 'Cyclone forming in Bay of Bengal. Monitor updates closely.',
      timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000),
      active: true
    }
  ]);

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'high':
        return 'var(--red)';
      case 'medium':
        return 'var(--orange)';
      case 'low':
        return 'var(--yellow)';
      default:
        return 'var(--text-light)';
    }
  };

  const formatTime = (date) => {
    const hours = Math.floor((Date.now() - date) / (1000 * 60 * 60));
    if (hours < 1) return 'Just now';
    if (hours === 1) return '1 hour ago';
    return `${hours} hours ago`;
  };

  return (
    <div className="alerts-page">
      <div className="page-header">
        <div className="container">
          <h1>Emergency Alerts</h1>
          <p>Stay informed about active emergencies and warnings</p>
        </div>
      </div>

      <div className="container">
        <div className="alerts-list">
          {alerts.map((alert) => (
            <div
              key={alert.id}
              className={`alert-card ${alert.severity} ${alert.active ? 'active' : ''}`}
              style={{ borderLeftColor: getSeverityColor(alert.severity) }}
            >
              <div className="alert-header">
                <div className="alert-type">
                  <FiAlertCircle className="alert-icon" />
                  <h3>{alert.type}</h3>
                </div>
                <span
                  className="severity-badge"
                  style={{ backgroundColor: getSeverityColor(alert.severity) }}
                >
                  {alert.severity.toUpperCase()}
                </span>
              </div>
              <div className="alert-body">
                <p className="alert-message">{alert.message}</p>
                <div className="alert-meta">
                  <span className="meta-item">
                    <FiMapPin /> {alert.location}
                  </span>
                  <span className="meta-item">
                    <FiClock /> {formatTime(alert.timestamp)}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="alert-settings">
          <h2>Alert Preferences</h2>
          <div className="settings-card">
            <label className="setting-item">
              <input type="checkbox" defaultChecked />
              <span>Email notifications</span>
            </label>
            <label className="setting-item">
              <input type="checkbox" defaultChecked />
              <span>SMS notifications</span>
            </label>
            <label className="setting-item">
              <input type="checkbox" defaultChecked />
              <span>In-app notifications</span>
            </label>
            <label className="setting-item">
              <input type="checkbox" />
              <span>High severity alerts only</span>
            </label>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Alerts;


