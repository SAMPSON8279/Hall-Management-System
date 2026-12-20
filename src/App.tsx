import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import {Sidebar} from "./components/sidebar"
import {Dashboard} from './components/dashboard'


function App() {

 return <>
 <Sidebar></Sidebar>
 <Dashboard></Dashboard>
 </>
}

export default App
