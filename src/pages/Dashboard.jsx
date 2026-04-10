import React from 'react';
import DocumentVault from '../components/DocumentVault';
import ApplicationTracker from '../components/ApplicationTracker';

function Dashboard() {
  return (
    <div className="animate-fade-in flex-col gap-6">
      <div style={{ marginBottom: '1rem' }}>
        <h2>Welcome to Citizen Portal</h2>
        <p style={{ color: 'var(--color-text-secondary)', fontSize: '1.1rem' }}>
          Manage your sensitive documents and track applications seamlessly in one place.
        </p>
      </div>
      
      <div className="grid grid-cols-2 gap-6" style={{ alignItems: 'start' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
           <DocumentVault />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
           <ApplicationTracker />
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
