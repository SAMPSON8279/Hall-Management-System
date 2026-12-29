import './MaintenanceUpdates.css';
import { Wrench } from 'lucide-react';

export function MaintenanceUpdates() {
  return (
    <div className="maintenance-updates">
      <div className="section-heading">
        <Wrench size={22} />
        <h3>Maintenance Updates</h3>
      </div>

      <div className="maintenance-update">
        <div className="update-header">
          <strong>Maintenance Team</strong>
          <span>14 Jan 2026 • 2:15 PM</span>
        </div>

        <p>
          The bed legs have been repaired and the affected wooden parts
          have been treated for termites.
        </p>
      </div>

      <div className="maintenance-update">
        <div className="update-header">
          <strong>Maintenance Team</strong>
          <span>15 Jan 2026 • 10:00 AM</span>
        </div>

        <p>
          The repair has been completed and the bed is now stable.
        </p>
      </div>
    </div>
  );
}