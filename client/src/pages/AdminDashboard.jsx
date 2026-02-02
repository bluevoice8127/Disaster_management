import React from 'react';
import './AdminDashboard.css';

const AdminDashboard = () => {
  return (
    <div className="admin-page">
      <div className="page-header">
        <div className="container">
          <h1>Admin Dashboard</h1>
          <p>Manage users, content, and analytics</p>
        </div>
      </div>
      <div className="container">
        <p>Admin dashboard coming soon...</p>
        <>
        <button className="btn btn-primary">Add Disaster</button> 
        <button className="btn btn-primary">Add Resource</button>   
        <button className="btn btn-primary">Add Volunteer</button>   
        <button className="btn btn-primary">Add User</button>   
        <button className="btn btn-primary">Add Admin</button>   
        <button className="btn btn-primary">Add News</button>   
        <button className="btn btn-primary">Add Event</button>   
        <button className="btn btn-primary">Add Gallery</button>   
        <button className="btn btn-primary">Add Donation</button>   
        <button className="btn btn-primary">Add Feedback</button>   
        <button className="btn btn-primary">Add Report</button>   
        <button className="btn btn-primary">Add Complaint</button>   
        <button className="btn btn-primary">Add Suggestion</button>       
        </>
      </div>
    </div>
  );
};

export default AdminDashboard;
