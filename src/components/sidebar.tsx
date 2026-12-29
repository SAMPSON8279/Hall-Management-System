import './Sidebar.css';
import logo from "../assets/Hall FixIT logo.svg"
import profilePicture from '../assets/profilePicture.jpg';
import {
  House,
  List,
  FileText,
  Settings
} from 'lucide-react';


export function Sidebar() {
  const currentPage = window.location.pathname;

  const navLinks = [
    {
      name: 'Overview',
      path: '/',
      icon: House
    },
    {
      name: 'My Complaints',
      path: '/my-complaints',
      icon: List
    },
    {
      name: 'Issue a Complaint',
      path: '/issue-complaint',
      icon: FileText
    },
    {
      name: 'Settings',
      path: '/settings',
      icon: Settings
    }
  ];

  return (
    <aside className="sidebar">

      <div className="sidebar-logo">
  <a href="/"><img src={logo} alt="Hall FixIT Logo" /></a>
  <p>RESIDENT PORTAL</p>
</div>

      <nav className="sidebar-nav">
        {navLinks.map((link) => {
          const Icon = link.icon;

          return (
            <a
              key={link.path}
              href={link.path}
              className={
                currentPage === link.path ? 'active' : ''
              }
            >
              <Icon size={20} />
              <span>{link.name}</span>
            </a>
          );
        })}
      </nav>

      <div className="sidebar-footer">
        Residence Portal
      </div>

    </aside>
  );
}