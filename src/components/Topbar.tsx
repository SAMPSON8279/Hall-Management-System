
import './Topbar.css';
import { Search, Bell, ChevronDown } from 'lucide-react';

export function Topbar() {
  return (
    <header className="topbar">

      <div className="topbar-title">
        <h2>Residence Portal</h2>
        <p>Manage your hostel complaints</p>
      </div>

      <div className="topbar-actions">

        <div className="topbar-search">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search complaints..."
          />
        </div>

        <button className="notification-button">
          <Bell size={20} />
          <span className="notification-dot"></span>
        </button>

        <div className="topbar-profile">
          <div className="profile-avatar">A</div>

          <div className="profile-info">
            <h4>Anna Khadija</h4>
            <p>Resident</p>
          </div>

          <ChevronDown size={17} />
        </div>

      </div>

    </header>
  );
}
