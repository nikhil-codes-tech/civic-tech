import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, Fingerprint, ChevronRight } from 'lucide-react';

function AuthGateway({ onLogin }) {
  const [step, setStep] = useState(1);
  const [aadhaar, setAadhaar] = useState('');
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSendOtp = (e) => {
    e.preventDefault();
    if (aadhaar.length < 12) return alert("Please enter valid 12 digit Aadhaar number");
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep(2);
    }, 1000);
  };

  const handleVerifyOtp = (e) => {
    e.preventDefault();
    if (otp.length < 6) return alert("Please enter valid 6 digit OTP");
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onLogin();
      navigate('/dashboard');
    }, 1000);
  };

  return (
    <div className="flex justify-center items-center mt-8 animate-fade-in">
      <div className="card" style={{ maxWidth: '450px', width: '100%', textAlign: 'center', padding: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.5rem' }}>
          <div style={{ backgroundColor: '#EBF8FF', padding: '1rem', borderRadius: '50%' }}>
            <Shield size={48} color="var(--color-primary)" />
          </div>
        </div>
        
        <h2>Citizen Login</h2>
        <p style={{ color: 'var(--color-text-secondary)', marginBottom: '2rem' }}>
          Access your unified digital document vault.
        </p>

        {step === 1 ? (
          <form onSubmit={handleSendOtp} className="flex-col">
            <div className="form-group" style={{ textAlign: 'left' }}>
              <label className="form-label" htmlFor="aadhaar">Aadhaar Number</label>
              <input 
                id="aadhaar"
                type="text" 
                className="form-control" 
                placeholder="XXXX XXXX XXXX" 
                maxLength="12"
                value={aadhaar}
                onChange={(e) => setAadhaar(e.target.value.replace(/\D/g, ''))}
                required
              />
            </div>
            <button type="submit" className="btn btn-primary w-full" disabled={loading}>
              {loading ? <span className="animate-spin" style={{ display: 'inline-block' }}>🔄</span> : <><Fingerprint size={20} /> Generate OTP</>}
            </button>
          </form>
        ) : (
          <form onSubmit={handleVerifyOtp} className="flex-col animate-fade-in">
            <div className="form-group" style={{ textAlign: 'left' }}>
              <label className="form-label" htmlFor="otp">Enter Verification Code</label>
              <input 
                id="otp"
                type="text" 
                className="form-control" 
                placeholder="XXXXXX" 
                maxLength="6"
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                required
              />
              <span style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', marginTop: '0.5rem', display: 'block' }}>
                OTP sent to linked mobile number
              </span>
            </div>
            <button type="submit" className="btn btn-success w-full" disabled={loading}>
              {loading ? <span className="animate-spin" style={{ display: 'inline-block' }}>🔄</span> : <>Verify & Login <ChevronRight size={20} /></>}
            </button>
            <button 
              type="button" 
              className="btn btn-outline w-full mt-4" 
              style={{ fontSize: '0.9rem', padding: '0.75rem' }}
              onClick={() => setStep(1)}
              disabled={loading}
            >
              Back
            </button>
          </form>
        )}
        
        <div style={{ marginTop: '2rem', paddingTop: '1.5rem', borderTop: '1px solid var(--border-color)', fontSize: '0.85rem', color: 'var(--color-text-secondary)', fontWeight: '500' }}>
          Secured by DPDP Act 2023 Guidelines
        </div>
      </div>
    </div>
  );
}

export default AuthGateway;
