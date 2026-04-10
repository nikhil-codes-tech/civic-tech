import React, { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header';
import AuthGateway from './pages/AuthGateway';
import Dashboard from './pages/Dashboard';
import ApplicationDirectory from './pages/ApplicationDirectory';
import AutoFillForm from './pages/AutoFillForm';
import './App.css';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  return (
    <div className="flex-col" style={{ minHeight: '100vh' }}>
      <Header isAuthenticated={isAuthenticated} setIsAuthenticated={setIsAuthenticated} />
      <main className="container App-main mt-8 mb-8 flex-grow">
        <Routes>
          <Route path="/" element={<AuthGateway onLogin={() => setIsAuthenticated(true)} />} />
          <Route path="/dashboard" element={isAuthenticated ? <Dashboard /> : <Navigate to="/" />} />
          <Route path="/services" element={isAuthenticated ? <ApplicationDirectory /> : <Navigate to="/" />} />
          <Route path="/services/apply/:serviceId" element={isAuthenticated ? <AutoFillForm /> : <Navigate to="/" />} />
        </Routes>
      </main>
      
      <footer style={{ backgroundColor: '#1A202C', color: '#A0AEC0', padding: '2rem 0', textAlign: 'center', marginTop: 'auto' }}>
         <div className="container" style={{ fontSize: '0.9rem' }}>
           <p style={{ margin: 0 }}>© 2026 CivicVault. Demo for Governance & Civic Tech Hackathon.</p>
           <p style={{ margin: '0.5rem 0 0 0' }}>Built in compliance with the DPDP Act 2023 Guidelines.</p>
         </div>
      </footer>
    </div>
  );
}

export default App;
