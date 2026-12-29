
import './ComplaintInformation.css';
import { Info, Images, Check, ChartNoAxesColumnIncreasing } from 'lucide-react';

export function ComplaintInformation() {
  const progressSteps = [
    {
      title: 'Complaint Submitted',
      date: '12 Jan 2026 • 9:30 AM'
    },
    {
      title: 'Complaint Received',
      date: '12 Jan 2026 • 10:00 AM'
    },
    {
      title: 'Assigned to Maintenance Team',
      date: '13 Jan 2026 • 8:30 AM'
    },
    {
      title: 'Currently Being Worked On',
      date: '14 Jan 2026 • 2:15 PM'
    },
    {
      title: 'Issue Resolved',
      date: 'Completed'
    }
  ];

  return (
    <div className="complaint-information">

      {/* LEFT SIDE */}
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

      {/* RIGHT SIDE */}
      <div className="progress-card">

        <div className="progress-heading">
          <ChartNoAxesColumnIncreasing size={22} />
          <h3>Progress Timeline</h3>
        </div>

        <div className="progress-list">

          {progressSteps.map((step) => (
            <div className="progress-item completed" key={step.title}>

              <div className="progress-marker">
                <Check size={17} />
              </div>

              <div className="progress-text">
                <strong>{step.title}</strong>
                <p>{step.date}</p>
              </div>

            </div>
          ))}

        </div>
      </div>

    </div>
  );
}
