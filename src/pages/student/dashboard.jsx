import { Link, Route, Routes } from "react-router-dom"
import { useNavigate } from "react-router-dom";

export default function StudentDashBoard(){

    const navigate = useNavigate();
    
    return (
        <div className="w-full h-full flex bg-primary text-white items-center justify-center">
            <div className="w-1/5 p-7  h-full flex flex-col justify-start items-center border-r-accent border-r" >
                <img src="logo.png" className="h-15 rounded-full mb-7 "></img>
                <Link className=" hover:bg-blue-800 text-white w-full font-bold py-2 px-4 rounded mb-5" to="/StudentDashboard">Dashboard</Link>
                <Link className=" hover:bg-blue-800 text-white w-full font-bold py-2 px-4 rounded mb-5" to="/StudentDashboard/MyCourses">My Courses</Link>
                <Link className=" hover:bg-blue-800 text-white w-full font-bold py-2 px-4 rounded mb-5" to="/StudentDashboard/Assignments">Assignments</Link>
                <Link className=" hover:bg-blue-800 text-white w-full font-bold py-2 px-4 rounded mb-5" to="/StudentDashboard/Profile">Profile</Link>
            </div>



            <div className="w-4/5 h-full items-center flex flex-col" >
                <div className="w-full h-20 flex items-center justify-end px-10 border-b-accent border-b">
                    <img src="profile.png" className="h-10 mr-3.5 rounded-full"></img>
                    <p>Janagan</p>
                </div>

                <div className="w-full h-full  p-4  flex items-center justify-center">
                    <Routes>
                        <Route path="/" element={<div>Dashboard Content</div>} />
                        <Route path="/MyCourses" element={<div>My Courses Content</div>} />
                        <Route path="/Assignments" element={<div>Assignments Content</div>} />
                        <Route path="/Profile" element={<div>Profile Content</div>} />
                    </Routes>
                </div>

            </div>
        </div>
    )
} 