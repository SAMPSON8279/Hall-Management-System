
import { ArrowLeft } from 'lucide-react';
import { ComplaintHeader } from '../components/ComplaintHeader';
import { ComplaintInformation } from '../components/ComplaintInformation';
import './ComplaintDetails.css';

export function ComplaintDetails() {
  return (
    <div className="complaint-details-page">

      <a href="/my-complaints" className="back-link">
        <ArrowLeft size={22} />
        <span>Back to My Complaints</span>
      </a>

      <div className="complaint-main-card">
        <ComplaintHeader />
        <ComplaintInformation />
      </div>

    </div>
  );
}
