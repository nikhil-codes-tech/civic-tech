import React, { useState } from 'react';
import { Upload, FileText, CheckCircle, AlertCircle } from 'lucide-react';

function DocumentVault() {
  const [documents, setDocuments] = useState([
    { id: 1, name: 'Aadhaar Card', type: 'Identity', status: 'Verified', date: '2026-01-10' },
    { id: 2, name: 'PAN Card', type: 'Identity', status: 'Verified', date: '2026-02-15' },
    { id: 3, name: 'Electricity Bill', type: 'Address Proof', status: 'Expiring Soon', date: '2025-10-05' },
  ]);

  const handleUpload = () => {
    alert("In this hackathon MVP, document upload is simulated.");
    setDocuments([...documents, { id: 4, name: 'Driving License', type: 'Identity', status: 'Pending Review', date: new Date().toISOString().split('T')[0] }]);
  };

  return (
    <div className="card w-full">
      <div className="flex justify-between items-center mb-6">
        <h3 style={{ margin: 0 }}>My Document Vault</h3>
        <button className="btn btn-primary" onClick={handleUpload}>
          <Upload size={18} /> Upload New
        </button>
      </div>

      <div className="flex-col gap-4">
        {documents.map((doc) => (
          <div key={doc.id} className="flex justify-between items-center" style={{ padding: '1rem', border: '1px solid var(--border-color)', borderRadius: 'var(--radius)' }}>
            <div className="flex items-center gap-4">
              <div style={{ padding: '0.5rem', backgroundColor: 'var(--color-surface-hover)', borderRadius: '50%' }}>
                <FileText size={24} color="var(--color-primary)" />
              </div>
              <div>
                <h4 style={{ margin: 0, fontSize: '1.1rem' }}>{doc.name}</h4>
                <div style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', marginTop: '0.25rem' }}>
                  Type: {doc.type} • Uploaded: {doc.date}
                </div>
              </div>
            </div>
            <div>
              {doc.status === 'Verified' ? (
                <span className="badge badge-success flex items-center gap-1"><CheckCircle size={14} /> {doc.status}</span>
              ) : doc.status === 'Expiring Soon' ? (
                <span className="badge badge-warning flex items-center gap-1"><AlertCircle size={14} /> {doc.status}</span>
              ) : (
                <span className="badge badge-primary">{doc.status}</span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default DocumentVault;
