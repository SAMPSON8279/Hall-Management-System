import './ComplaintInformation.css';
import { Info, Images, Check } from 'lucide-react';

export function ComplaintInformation() {
 
const progressSteps = [
  {
    title: 'Complaint Submitted',
    date: '12 Jan 2026 • 9:30 AM',
    status: 'completed'
  },
  {
    title: 'Complaint Received',
    date: '12 Jan 2026 • 10:00 AM',
    status: 'completed'
  },
  {
    title: 'Assigned to Maintenance Team',
    date: '13 Jan 2026 • 8:30 AM',
    status: 'completed'
  },
  {
    title: 'Currently Being Worked On',
    date: '14 Jan 2026 • 2:15 PM',
    status: 'current'
  },
  {
    title: 'Issue Resolved',
    date: 'Awaiting completion',
    status: 'upcoming'
  }
];


  return (
    <div className="complaint-information">

      <div className="complaint-content">

        <div className="description-section">
          <div className="section-heading">
            <Info size={22} />
            <h3>Description</h3>
          </div>

          <p>
            The legs of my bed are shaking, I believe that in no time
            they will fall apart. Also termites have gotten into them
            so they are constantly leaving sawdust around/.
          </p>
        </div>

        <div className="photos-section">
          <div className="section-heading">
            <Images size={22} />
            <h3>Attached photos</h3>
          </div>

          <div className="complaint-photos">
            <div className="photo-placeholder">Photo 1</div>
            <div className="photo-placeholder">Photo 2</div>
          </div>
        </div>

      </div>

    <h3>Progress Timeline</h3>

  <div className="progress-list">
    {progressSteps.map((step, index) => (
      <div
        className={`progress-item ${step.status}`}
        key={step.title}
      >
        <div className="progress-marker">
          {step.status === 'completed' && <Check size={17} />}
          {step.status === 'current' && (
            <span className="current-dot"></span>
          )}
        </div>

        <div className="progress-text">
          <div className="progress-title-row">
            <strong>{step.title}</strong>

            {step.status === 'current' && (
              <span className="progress-badge">In Progress</span>
            )}
          </div>

          <p>{step.date}</p>
        </div>
      </div>
    ))}
  </div>
</div>

    
  );
}