import React from 'react';
import { Activity, Clock, CheckCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

function ApplicationTracker() {
  const navigate = useNavigate();
  // static mock data based on MVP scope
  const apps = [
    { id: 'APP-88392', name: 'Business / Shop License', dept: 'Municipal Corp.', status: 'Submitted', date: 'Just now' },
    { id: 'APP-54112', name: 'Driving License Renewal', dept: 'Transport Dept.', status: 'Approved', date: '2 Weeks ago' },
  ];

  return (
    <div className="card w-full">
      <div className="flex justify-between items-center mb-6">
        <h3 style={{ margin: 0 }}>Application Tracker</h3>
      </div>

      <div className="flex-col gap-4">
        {apps.map((app) => (
          <div key={app.id} className="flex justify-between items-center" style={{ padding: '1rem', backgroundColor: 'var(--color-background)', borderRadius: 'var(--radius)', border: '1px solid var(--border-color)' }}>
            <div>
              <div style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', fontWeight: '600' }}>{app.id}</div>
              <h4 style={{ margin: '0.25rem 0', fontSize: '1.05rem', color: 'var(--color-text-primary)' }}>{app.name}</h4>
              <div style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>{app.dept} • {app.date}</div>
            </div>
            <div className="text-right">
              {app.status === 'Submitted' ? (
                <span className="badge" style={{ backgroundColor: '#FEFCBF', color: '#744210' }}>
                  <span className="flex items-center gap-1"><Clock size={14}/> {app.status}</span>
                </span>
              ) : (
                <span className="badge badge-success">
                  <span className="flex items-center gap-1"><CheckCircle size={14}/> {app.status}</span>
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
      
      <div style={{ marginTop: '1.5rem', textAlign: 'center' }}>
        <button className="btn btn-accent w-full flex items-center justify-center gap-2" onClick={() => navigate('/services')}>
          <Activity size={18} /> Apply for New Service
        </button>
      </div>
    </div>
  );
}

export default ApplicationTracker;
