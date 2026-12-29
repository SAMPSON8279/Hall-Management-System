import './ComplaintHeader.css';
import { ChevronLeft, Sofa, CheckCircle } from 'lucide-react';

export function ComplaintHeader() {
  return (
    <>
     

      <div className="complaint-card">
        <div className="complaint-card-header">
          <div>
            <span className="complaint-number">Complaint #009</span>

            <div className="complaint-title">
              <h2>Broken Bed</h2>

              <div className="complaint-category">
                <Sofa size={20} />
                <span>Furniture</span>
              </div>
            </div>
          </div>

          <div className="resolved-status">
            <CheckCircle size={22} />
            <span>Resolved</span>
          </div>
        </div>
      </div>
    </>
  );
}