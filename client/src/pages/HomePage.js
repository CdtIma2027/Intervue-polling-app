import React from 'react';
import { Link } from 'react-router-dom';
import '../App.css'; 

function HomePage() {
  return (
    <div className="card">
      <h1>Live Polling System</h1>
      <p>Please select your role to get started.</p>
      <div>
        <Link to="/teacher">
          <button className="figma-button">I am a Teacher</button>
        </Link>
        <Link to="/student">
          <button className="figma-button">I am a Student</button>
        </Link>
      </div>
    </div>
  );
}
export default HomePage;