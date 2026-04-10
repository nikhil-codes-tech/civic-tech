import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Briefcase, Car, FileText, Building2 } from 'lucide-react';

function ApplicationDirectory() {
  const navigate = useNavigate();
  
  const services = [
    { title: "Shop & Establishment License", dept: "Municipal Corporation", icon: <Briefcase size={32} />, id: "shop-license" },
    { title: "Driving License Renewal", dept: "Transport Department", icon: <Car size={32} />, id: "dl-renewal" },
    { title: "Income Certificate", dept: "Revenue Department", icon: <FileText size={32} />, id: "income-cert" },
    { title: "Property Tax Registration", dept: "Municipal Corporation", icon: <Building2 size={32} />, id: "property-tax" }
  ];

  return (
    <div className="animate-fade-in">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2>Government Services Directory</h2>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '1.1rem' }}>Select a service. We will securely use your Vault documents to auto-fill the forms instantly.</p>
        </div>
        <button className="btn btn-outline" onClick={() => navigate('/dashboard')}>
           Back to Dashboard
        </button>
      </div>

      <div className="grid grid-cols-2 gap-6 mt-8">
        {services.map(srv => (
          <div key={srv.id} className="card flex-col gap-4" style={{ cursor: 'pointer' }} onClick={() => navigate(`/services/apply/${srv.id}`)}>
             <div style={{ color: 'var(--color-primary)', backgroundColor: 'var(--color-surface-hover)', padding: '1rem', width: 'fit-content', borderRadius: '50%' }}>
               {srv.icon}
             </div>
             <div>
               <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1.25rem' }}>{srv.title}</h3>
               <div style={{ color: 'var(--color-text-secondary)', fontSize: '1rem' }}>{srv.dept}</div>
             </div>
             <div style={{ marginTop: '1rem' }}>
               <button className="btn btn-primary" onClick={(e) => { e.stopPropagation(); navigate(`/services/apply/${srv.id}`); }}>
                 Apply Now
               </button>
             </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ApplicationDirectory;
