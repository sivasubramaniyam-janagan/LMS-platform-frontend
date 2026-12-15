import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import LandingPage from './pages/landingpage.jsx'
import './App.css'
import { Route, Routes } from 'react-router-dom'

function App() {

  return (
    <div className="h-screen flex w-screen items-center justify-center bg-gradient-to-r from-[#1e3a8a] to-[#2563eb]">
      <Routes>
        <Route path="/" element={<LandingPage />} />

      </Routes>
    </div>
  )
}

export default App
