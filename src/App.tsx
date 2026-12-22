import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import {Sidebar} from "./components/sidebar"
import {Dashboard} from './components/dashboard'
import { MyComplaints } from './MyComplaints';
import { IssueComplaint } from './components/IssueComplaint';



function App() {
  const path = window.location.pathname;

  return (
    <>
      <Sidebar />

      {path === '/issue-complaint' ? (
        <IssueComplaint />
      ) : path === '/my-complaints' ? (
        <MyComplaints />
      ) : (
        <Dashboard />
      )}
    </>
  );
}

export default App;