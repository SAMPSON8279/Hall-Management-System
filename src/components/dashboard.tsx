import {
  Sigma,
  CircleEllipsis,
  Wrench,
  CircleCheck
} from 'lucide-react';
import './Dashboard.css';
import { useState } from 'react';

const activeRequests = [
  {
    title: 'Desk lamp flickers',
    details: 'Room 214 · Reported Dec 21',
    status: 'In progress'
  },
  {
    title: 'Hallway light is out',
    details: 'Second floor · Visit Dec 24, 10 am–noon',
    status: 'Scheduled'
  },
  {
    title: 'Radiator stays cold',
    details: 'Room 214 · Reported Dec 20',
    status: 'Submitted'
  }
];

const maintenanceUpdates = [
  {
    title: 'Hallway repair scheduled',
    details: 'Dec 24, 10 am–noon · Second floor',
    date: 'Dec 23'
  },
  {
    title: 'Laundry card reader restored',
    details: 'The laundry room is back in service.',
    date: 'Dec 22'
  },
  {
    title: 'Desk lamp repair started',
    details: 'A technician is checking the wiring.',
    date: 'Dec 21'
  }
];

const recentRequests = [
  {
    title: 'Laundry card reader offline',
    details: 'Laundry room · Resolved Dec 22'
  },
  {
    title: 'Laundry door won’t latch',
    details: 'Laundry room · Resolved Dec 16'
  },
  {
    title: 'Closet light won’t turn on',
    details: 'Room 214 · Resolved Dec 13'
  }
];

export function Dashboard() {
  const [currentDate, setCurrentDate] = useState(
  new Date(2025, 8, 1)
);
const [selectedDate, setSelectedDate] = useState<Date | null>(null);
const year = currentDate.getFullYear();
const month = currentDate.getMonth();

const monthNames = [
  'January', 'February', 'March', 'April',
  'May', 'June', 'July', 'August',
  'September', 'October', 'November', 'December'
];

const firstDay = new Date(year, month, 1).getDay();

const daysInMonth = new Date(year, month + 1, 0).getDate();

const calendarDays = [
  ...Array(firstDay).fill(null),
  ...Array.from({ length: daysInMonth }, (_, i) => i + 1)
];

const goToPreviousMonth = () => {
  setCurrentDate(new Date(year, month - 1, 1));
};

const goToNextMonth = () => {
  setCurrentDate(new Date(year, month + 1, 1));
};

const today = new Date();

const isToday = (day: number) => {
  return (
    day === today.getDate() &&
    month === today.getMonth() &&
    year === today.getFullYear()
  );
};

const maintenanceEvents = [
  {
    title: 'Hallway repair scheduled',
    date: new Date(2025, 11, 24)
  },
  {
    title: 'Laundry card reader restored',
    date: new Date(2025, 11, 22)
  },
  {
    title: 'Desk lamp repair started',
    date: new Date(2025, 11, 21)
  }
];

const hasEvent = (day: number) => {
  return maintenanceEvents.some(event =>
    event.date.getDate() === day &&
    event.date.getMonth() === month &&
    event.date.getFullYear() === year
  );
};

const selectedEvent = maintenanceEvents.find(event =>
  selectedDate !== null &&
  event.date.getDate() === selectedDate.getDate() &&
  event.date.getMonth() === selectedDate.getMonth() &&
  event.date.getFullYear() === selectedDate.getFullYear()
);


  return (
    <div className="dashboard">

      {/* Summary cards */}
     <section className="dashboard-stats">

  <div className="stat-card">
    <div className="stat-icon total-icon">
      <Sigma size={22} />
    </div>
    <p>Total complaints</p>
    <h2>4</h2>
    <span>All reported complaints</span>
  </div>

  <div className="stat-card">
    <div className="stat-icon submitted-icon">
      <CircleEllipsis size={21} />
    </div>
    <p>Submitted</p>
    <h2>2</h2>
    <span>Waiting for assignment</span>
  </div>

  <div className="stat-card">
    <div className="stat-icon active-icon">
      <Wrench size={21} />
    </div>
    <p>Active</p>
    <h2>1</h2>
    <span>Currently being handled</span>
  </div>

  <div className="stat-card">
    <div className="stat-icon resolved-icon">
      <CircleCheck size={21} />
    </div>
    <p>Resolved</p>
    <h2>1</h2>
    <span>Successfully completed</span>
  </div>

</section>

      {/* First row */}
      <section className="dashboard-grid">

        <div className="dashboard-card">
          <h3>Active Repair Requests</h3>

          {activeRequests.map(request => (
            <div className="request-row" key={request.title}>
              <div>
                <strong>{request.title}</strong>
                <p>{request.details}</p>
              </div>

              <span className={`request-status ${request.status.toLowerCase().replace(' ', '-')}`}>
                {request.status}
              </span>
            </div>
          ))}
        </div>

        <div className="dashboard-card">
          <h3>Maintenance Updates</h3>

          {maintenanceUpdates.map(update => (
            <div className="update-row" key={update.title}>
              <span className="update-dot"></span>

              <div>
                <strong>{update.title}</strong>
                <p>{update.details}</p>
              </div>

              <span className="update-date">{update.date}</span>
            </div>
          ))}
        </div>

        {/* Second row */}
        <div className="dashboard-card">
          <h3>Recent Repair Requests</h3>

          {recentRequests.map(request => (
            <div className="request-row" key={request.title}>
              <div>
                <strong>{request.title}</strong>
                <p>{request.details}</p>
              </div>

              <span className="request-status resolved">
                Resolved
              </span>
            </div>
          ))}
        </div>

       <div className="dashboard-card calendar-card">
  <h3>Calendar</h3>

  <div className="calendar-header">

    <button
      className="calendar-arrow"
      onClick={goToPreviousMonth}
    >
      ‹
    </button>

   <div className="calendar-month">
  <select
    value={month}
    onChange={(e) => {
      setCurrentDate(
        new Date(year, Number(e.target.value), 1)
      );
    }}
  >
    {monthNames.map((name, index) => (
      <option key={name} value={index}>
        {name}
      </option>
    ))}
  </select>

  <select
    value={year}
    onChange={(e) => {
      setCurrentDate(
        new Date(Number(e.target.value), month, 1)
      );
    }}
  >
    {Array.from({ length: 21 }, (_, i) => 2020 + i).map(y => (
      <option key={y} value={y}>
        {y}
      </option>
    ))}
  </select>
</div>


  <button
      className="calendar-arrow"
      onClick={goToNextMonth}
    >
      ›
    </button>

  </div>

  <div className="calendar-weekdays">
    {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
      <span key={day}>{day}</span>
    ))}
  </div>





<div className="calendar-days">
  {calendarDays.map((day, index) => {
    const isSelected =
      day !== null &&
      selectedDate !== null &&
      day === selectedDate.getDate() &&
      month === selectedDate.getMonth() &&
      year === selectedDate.getFullYear();

      

    return (
      <span
        key={index}
        className={`
  ${day !== null && isToday(day) ? 'today' : ''}
  ${isSelected ? 'selected-day' : ''}
  ${day !== null && hasEvent(day) ? 'has-event' : ''}
`}
        onClick={() => {
          if (day !== null) {
            setSelectedDate(new Date(year, month, day));
          }
        }}
      >
        {day}
      </span>
    );
  })}
</div>
{selectedDate && (
  <p className="selected-date">
    Selected date: {selectedDate.toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    })}
  </p>
  
)
}
{selectedEvent && (
  <div className="selected-event">
    <strong>{selectedEvent.title}</strong>
  </div>
)}

</div>

      </section>
    </div>
  );
}