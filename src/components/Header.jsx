import React from 'react';
import { ShieldCheck, UserCircle, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

function Header({ isAuthenticated, setIsAuthenticated }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    setIsAuthenticated(false);
    navigate('/');
  };

  return (
    <header style={{ backgroundColor: 'var(--color-primary)', color: 'white', padding: '1rem 0', boxShadow: 'var(--shadow-md)' }}>
      <div className="container flex justify-between items-center">
        <div className="flex items-center gap-2" style={{ cursor: 'pointer' }} onClick={() => navigate('/')}>
          <ShieldCheck size={32} color="var(--color-accent)" />
          <div>
            <h1 style={{ color: 'white', margin: 0, fontSize: '1.5rem' }}>CivicVault</h1>
            <span style={{ fontSize: '0.85rem', opacity: 0.9 }}>Upload once. Apply everywhere.</span>
          </div>
        </div>
        
        {isAuthenticated && (
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <UserCircle size={24} />
              <span style={{ fontWeight: '600' }}>Citizen Portal</span>
            </div>
            <button 
              className="btn flex items-center gap-2" 
              style={{ padding: '0.5rem 1rem', border: '1px solid rgba(255,255,255,0.3)', color: 'white' }}
              onClick={handleLogout}
            >
              <LogOut size={16} /> Logout
            </button>
          </div>
        )}
      </div>
    </header>
  );
}

export default Header;
