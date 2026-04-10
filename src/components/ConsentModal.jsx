import React from 'react';
import { ShieldAlert, CheckSquare, XSquare } from 'lucide-react';

function ConsentModal({ isOpen, onApprove, onReject, departmentName }) {
  if (!isOpen) return null;

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
      backgroundColor: 'rgba(0,0,0,0.6)', 
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      zIndex: 1000
    }}>
      <div className="card animate-fade-in" style={{ maxWidth: '550px', width: '90%', maxHeight: '90vh', overflowY: 'auto', boxShadow: 'var(--shadow-lg)' }}>
        <div className="flex items-center gap-3 mb-4" style={{ color: 'var(--color-accent)' }}>
          <ShieldAlert size={36} />
          <h3 style={{ margin: 0, color: 'var(--color-text-primary)' }}>Review Data Access Request</h3>
        </div>
        
        <p style={{ marginBottom: '1.5rem', color: 'var(--color-text-secondary)', fontSize: '1.1rem' }}>
          <strong>{departmentName}</strong> is requesting continuous access to specific documents from your CivicVault to process your application securely.
        </p>

        <div style={{ backgroundColor: '#F7FAFC', border: '1px solid #E2E8F0', padding: '1.5rem', borderRadius: '8px', marginBottom: '1.5rem' }}>
          <h4 style={{ margin: '0 0 1rem 0', fontSize: '1.1rem' }}>Requested Documents:</h4>
          <ul style={{ paddingLeft: '1.5rem', marginBottom: '1.5rem', fontSize: '1rem' }}>
            <li style={{ marginBottom: '0.5rem' }}><strong>Aadhaar Card</strong> (Identity, Address)</li>
            <li style={{ marginBottom: '0.5rem' }}><strong>PAN Card</strong> (Financial Identity)</li>
            <li><strong>Recent Photograph</strong></li>
          </ul>
          
          <h4 style={{ margin: '0 0 0.75rem 0', fontSize: '1.1rem' }}>Purpose & Constraints:</h4>
          <div style={{ fontSize: '0.95rem', color: 'var(--color-text-secondary)', lineHeight: 1.8 }}>
            - Used exclusively for processing the current application.<br/>
            - Access automatically expires in <strong>30 days</strong>. You will be notified via SMS.<br/>
            - You may revoke access at any time from your Dashboard before expiry.
          </div>
        </div>

        <div className="flex justify-between gap-4 mt-8">
          <button className="btn btn-outline" style={{ flex: 1, padding: '1rem', fontSize: '1rem' }} onClick={onReject}>
             <XSquare size={20} style={{ marginRight: '0.5rem'}} /> Reject
          </button>
          <button className="btn btn-success" style={{ flex: 1, padding: '1rem', fontSize: '1rem' }} onClick={onApprove}>
             <CheckSquare size={20} style={{ marginRight: '0.5rem'}} /> Approve & Submit
          </button>
        </div>
      </div>
    </div>
  );
}

export default ConsentModal;
