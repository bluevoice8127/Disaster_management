import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Disasters from './pages/Disasters';
import DisasterDetail from './pages/DisasterDetail';
import Relief from './pages/Relief';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import Checklist from './pages/Checklist';
import Quiz from './pages/Quiz';
import Alerts from './pages/Alerts';
import Resources from './pages/Resources';
import Volunteers from './pages/Volunteers';
import Forum from './pages/Forum';
import ReportIncident from './pages/ReportIncident';
import AdminDashboard from './pages/AdminDashboard';
import './App.css';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/disasters" element={<Disasters />} />
          <Route path="/disasters/:type" element={<DisasterDetail />} />
          <Route path="/relief" element={<Relief />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/checklist" element={<Checklist />} />
          <Route path="/quiz" element={<Quiz />} />
          <Route path="/alerts" element={<Alerts />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/volunteers" element={<Volunteers />} />
          <Route path="/forum" element={<Forum />} />
          <Route path="/report" element={<ReportIncident />} />
          <Route path="/admin" element={<AdminDashboard />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;

