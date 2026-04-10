import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import ConsentModal from '../components/ConsentModal';
import { Sparkles, ArrowLeft } from 'lucide-react';

function AutoFillForm() {
  const { serviceId } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: '', dob: '', address: '', phone: '', email: ''
  });
  const [isAutoFilled, setIsAutoFilled] = useState(false);
  const [showConsent, setShowConsent] = useState(false);
  
  const serviceName = serviceId === 'shop-license' ? "Shop & Establishment License" : "Driving License Renewal";
  const departmentName = serviceId === 'shop-license' ? "Municipal Corporation" : "Transport Department";

  const triggerAutoFill = () => {
    // Simulate API fetch delay for WOW factor
    setTimeout(() => {
      setFormData({
        fullName: 'Abhishek Sharma',
        dob: '1990-05-15',
        address: 'B-402, Signature Towers, Sector 4, Navlakha, Indore, MP - 452001',
        phone: '+91 9876543210',
        email: 'abhishek.citizen@google.com' 
      });
      setIsAutoFilled(true);
    }, 1500);
  };

  useEffect(() => {
    triggerAutoFill();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowConsent(true);
  };

  const handleApprove = () => {
    setShowConsent(false);
    alert("Application Submitted Successfully! Ref ID: APP-99482");
    navigate('/dashboard');
  };

  return (
    <div className="animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto' }}>
      <button className="btn" style={{ padding: 0, marginBottom: '1.5rem', color: 'var(--color-primary)' }} onClick={() => navigate('/services')}>
        <ArrowLeft size={18} /> Back to Directory
      </button>

      <h2 style={{ marginBottom: '1.5rem' }}>Apply for {serviceName}</h2>
      
      {!isAutoFilled && (
        <div style={{ backgroundColor: '#EBF8FF', padding: '1.5rem', borderRadius: '8px', border: '1px solid #90CDF4', display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem', fontSize: '1.1rem' }}>
          <Sparkles className="animate-spin" color="var(--color-primary)" size={28} />
          <span><strong>Magic Auto-Fill in progress...</strong> Pulling verified records from your CivicVault profile.</span>
        </div>
      )}

      {isAutoFilled && (
        <div className="animate-fade-in" style={{ backgroundColor: '#F0FFF4', border: '1px solid #9AE6B4', padding: '1.5rem', borderRadius: '8px', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.75rem', color: '#22543D', fontSize: '1.1rem' }}>
          <Sparkles size={24} /> <span><strong>Form auto-filled!</strong> We securely copied your data using Aadhaar & Verification records. Please review & submit.</span>
        </div>
      )}

      <form className="card" onSubmit={handleSubmit}>
        <div className="grid grid-cols-2 gap-6">
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input type="text" className="form-control" value={formData.fullName} readOnly={!isAutoFilled} onChange={e => setFormData({...formData, fullName: e.target.value})} />
          </div>
          <div className="form-group">
            <label className="form-label">Date of Birth</label>
            <input type="date" className="form-control" value={formData.dob} readOnly={!isAutoFilled} onChange={e => setFormData({...formData, dob: e.target.value})} />
          </div>
        </div>

        <div className="form-group" style={{ marginTop: '0.5rem' }}>
          <label className="form-label">Permanent Address</label>
          <textarea className="form-control" rows="3" value={formData.address} readOnly={!isAutoFilled} onChange={e => setFormData({...formData, address: e.target.value})} />
        </div>

        <div className="grid grid-cols-2 gap-6" style={{ marginTop: '0.5rem' }}>
          <div className="form-group">
            <label className="form-label">Registered Mobile</label>
            <input type="text" className="form-control" value={formData.phone} readOnly={!isAutoFilled} onChange={e => setFormData({...formData, phone: e.target.value})} />
          </div>
          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input type="email" className="form-control" value={formData.email} readOnly={!isAutoFilled} onChange={e => setFormData({...formData, email: e.target.value})} />
          </div>
        </div>
        
        <div style={{ marginTop: '1.5rem', padding: '2rem', backgroundColor: '#F7FAFC', border: '2px dashed #CBD5E0', borderRadius: '8px', textAlign: 'center' }}>
           <strong style={{ display: 'block', marginBottom: '1rem', fontSize: '1.1rem' }}>Required Documents Are Already Included</strong>
           <div className="flex justify-center gap-4">
             <span className="badge badge-success flex items-center gap-2" style={{ padding: '0.5rem 1rem', fontSize: '1rem' }}>Aadhaar Attached via Vault</span>
             <span className="badge badge-success flex items-center gap-2" style={{ padding: '0.5rem 1rem', fontSize: '1rem' }}>Address Proof Attached via Vault</span>
           </div>
        </div>

        <div className="mt-8 text-right">
           <button type="submit" className="btn btn-primary" style={{ padding: '1rem 2.5rem', fontSize: '1.1rem' }}>
             Review & Submit Application
           </button>
        </div>
      </form>

      <ConsentModal 
        isOpen={showConsent} 
        onApprove={handleApprove} 
        onReject={() => setShowConsent(false)} 
        departmentName={departmentName} 
      />
    </div>
  );
}

export default AutoFillForm;
