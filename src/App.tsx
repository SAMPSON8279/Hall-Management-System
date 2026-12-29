
import './App.css';

import { Sidebar } from './components/sidebar';
import { Dashboard } from './components/dashboard';
import { MyComplaints } from './components/MyComplaints';
import { IssueComplaint } from './components/IssueComplaint';
import { Topbar } from './components/Topbar';
import { ComplaintDetails } from './pages/ComplaintDetails';

function App() {
  const path = window.location.pathname;

  return (
    <>
      <Sidebar />

      <div className="main-area">
        <Topbar />

        <main>
          {path === '/' && <Dashboard/>}

          {path === '/my-complaints' && <MyComplaints />}

          {path === '/issue-complaint' && <IssueComplaint />}

          {path === '/complaint-details' && <ComplaintDetails />}
        </main>
      </div>
    </>
  );
}

export default App;
