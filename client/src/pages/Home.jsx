import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiAlertCircle, FiTrendingUp } from 'react-icons/fi';
import LiveStats from '../components/LiveStats';
import './Home.css';

const Home = () => {
  // Disaster images for hero slideshow
  const disasterImages = [
    '/images/disaster1.jpg',
    '/images/disaster2.jpg',
    '/images/disaster3.jpg',
    '/images/disaster4.jpg',
    '/images/disaster5.jpg'
  ];

  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Rotate images every 1 second
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % disasterImages.length);
    }, 1000);

    return () => clearInterval(interval);
  }, [disasterImages.length]);

  const [latestNews, setLatestNews] = useState([
    {
      id: 1,
      date: '16 December 2025',
      type: 'News Release',
      title: 'New disaster preparedness guidelines released for earthquake-prone regions',
      image: '🌍',
      category: 'Earthquake'
    },
    {
      id: 2,
      date: '15 December 2025',
      type: 'News Release',
      title: 'Flood warning systems upgraded across coastal areas',
      image: '🌊',
      category: 'Flood'
    },
    {
      id: 3,
      date: '14 December 2025',
      type: 'Statement',
      title: 'Cyclone preparedness measures save thousands of lives',
      image: '🌀',
      category: 'Cyclone'
    },
    {
      id: 4,
      date: '13 December 2025',
      type: 'News Release',
      title: 'Fire safety awareness campaign launched nationwide',
      image: '🔥',
      category: 'Fire'
    }
  ]);

  const [emergencies, setEmergencies] = useState([
    {
      id: 1,
      title: 'Earthquake Alert',
      location: 'Pacific Ring',
      status: 'Active',
      image: '🌍'
    },
    {
      id: 2,
      title: 'Flood Warning',
      location: 'Coastal Regions',
      status: 'Monitoring',
      image: '🌊'
    },
    {
      id: 3,
      title: 'Cyclone Watch',
      location: 'Bay of Bengal',
      status: 'Active',
      image: '🌀'
    },
    {
      id: 4,
      title: 'Fire Risk',
      location: 'Forest Areas',
      status: 'High',
      image: '🔥'
    }
  ]);

  return (
    <div className="home">
      {/* Hero Banner */}
      <div 
        className="hero-banner"
        style={{
          backgroundImage: `url(${disasterImages[currentImageIndex]})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1>Disaster Management & Preparedness</h1>
          <p>Empowering communities with knowledge and resources to prepare for, respond to, and recover from disasters</p>
          <Link to="/disasters" className="hero-btn">
            Learn More
          </Link>
        </div>
      </div>

      <div className="container">
        {/* Live Statistics */}
        <LiveStats />

        {/* Latest News Section */}
        <section className="section">
          <div className="section-header">
            <h2>Latest News</h2>
            <Link to="/disasters" className="view-all">
              All <FiArrowRight />
            </Link>
          </div>
          <div className="card-grid">
            {latestNews.map((news) => (
              <div key={news.id} className="card">
                <div className="card-image" style={{ 
                  background: `linear-gradient(135deg, var(--primary-blue), var(--dark-blue))`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '80px'
                }}>
                  {news.image}
                </div>
                <div className="card-body">
                  <div className="card-date">{news.date} | {news.type}</div>
                  <h3 className="card-title">{news.title}</h3>
                  <span className="badge">{news.category}</span>
                  <Link to={`/disasters/${news.category.toLowerCase()}`} className="read-more">
                    Read more →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Latest on Emergencies */}
        <section className="section">
          <div className="section-header">
            <h2>Latest on Emergencies</h2>
            <Link to="/alerts" className="view-all">
              All <FiArrowRight />
            </Link>
          </div>
          <div className="card-grid">
            {emergencies.map((emergency) => (
              <div key={emergency.id} className="card emergency-card">
                <div className="card-image" style={{ 
                  background: `linear-gradient(135deg, var(--primary-blue), var(--dark-blue))`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '80px'
                }}>
                  {emergency.image}
                </div>
                <div className="card-body">
                  <h3 className="card-title">{emergency.title}</h3>
                  <p className="card-text">{emergency.location}</p>
                  <span className={`status-badge ${emergency.status.toLowerCase()}`}>
                    {emergency.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Quick Actions */}
        <section className="section">
          <div className="section-header">
            <h2>Quick Actions</h2>
          </div>
          <div className="quick-actions">
            <Link to="/checklist" className="action-card">
              <div className="action-icon">✓</div>
              <h3>Preparedness Checklist</h3>
              <p>Create your personalized emergency checklist</p>
            </Link>
            <Link to="/quiz" className="action-card">
              <div className="action-icon">📝</div>
              <h3>Take Quiz</h3>
              <p>Test your disaster readiness knowledge</p>
            </Link>
            <Link to="/report" className="action-card">
              <div className="action-icon">📸</div>
              <h3>Report Incident</h3>
              <p>Report disasters and emergencies</p>
            </Link>
            <Link to="/volunteers" className="action-card">
              <div className="action-icon">🤝</div>
              <h3>Volunteer</h3>
              <p>Join our volunteer network</p>
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Home;


