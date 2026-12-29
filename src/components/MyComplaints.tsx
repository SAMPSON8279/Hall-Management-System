
import { useState } from 'react';
import './MyComplaints.css';

type Complaint = {
  id: string;
  category: string;
  date: string;
  description: string;
  status: 'Pending' | 'In progress' | 'Completed';
};

const complaints: Complaint[] = [
  {
    id: 'MR-0431',
    category: 'Electrical',
    date: '24 Nov 2026',
    description: 'Ceiling light above Bed 2 not working.',
    status: 'Pending'
  },
  {
    id: 'MR-0431',
    category: 'Furniture',
    date: '24 Nov 2026',
    description: 'Ceiling light above Bed 2 not working.',
    status: 'In progress'
  },
  {
    id: 'MR-0431',
    category: 'Water',
    date: '24 Nov 2026',
    description: 'Ceiling light above Bed 2 not working.',
    status: 'Completed'
  },
  {
    id: 'MR-0431',
    category: 'Sanitary',
    date: '24 Nov 2026',
    description: 'Ceiling light above Bed 2 not working.',
    status: 'Completed'
  }
];

export function MyComplaints() {
  const [filter, setFilter] = useState('All');
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const filteredComplaints =
    filter === 'All'
      ? complaints
      : complaints.filter(
          complaint => complaint.status === filter
        );

  return (
    <main className="complaints-page">

      <h1>My complaints</h1>

      <div className="complaints-toolbar">

        <div className="filter-container">
          <button
            className="filter-button"
            onClick={() => setDropdownOpen(!dropdownOpen)}
          >
            {filter}
            <span className="filter-arrow">⌄</span>
          </button>

          {dropdownOpen && (
            <div className="filter-menu">
              {['All', 'Pending', 'In progress', 'Completed'].map(option => (
                <button
                  key={option}
                  onClick={() => {
                    setFilter(option);
                    setDropdownOpen(false);
                  }}
                >
                  {option}
                </button>
              ))}
            </div>
          )}
        </div>

        <button className="add-complaint">+</button>

      </div>

      <div className="complaints-list">

        {filteredComplaints.map((complaint, index) => (
          <div className="complaint-row" key={index}>

            <span>{complaint.id}</span>

            <span>{complaint.category}</span>

            <span>{complaint.date}</span>

            <span className="complaint-description">
              {complaint.description}
            </span>

            <span className={`status ${complaint.status.toLowerCase().replace(' ', '-')}`}>
              {complaint.status}
            </span>

            <button
  className="view-complaint"
  onClick={() => {
    window.location.href = `/complaint-details?id=${complaint.id}`;
  }}
>
  ›
</button>

          </div>
        ))}

      </div>

    </main>
  );
}
