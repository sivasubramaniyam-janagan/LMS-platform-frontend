import './App.css'
import { Route, Routes } from 'react-router-dom'
import Homepage from './pages/homepage.jsx'
import LoginPage from './pages/auth/loginpage.jsx'
import RegisterPage from './pages/auth/register.jsx'
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import StudentDashBoard from './pages/student/dashboard.jsx'

function App() {

  return (
    <div className="h-screen  flex flex-col items-center justify-center ">
      <ToastContainer position="top-center" autoClose={2000} theme="light"/>
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/Login" element={<LoginPage />} />
        <Route path="/Register" element={<RegisterPage />} />
        <Route path="/StudentDashboard/*" element={<StudentDashBoard/>} />

      </Routes>
    </div>
  )
}

export default App
