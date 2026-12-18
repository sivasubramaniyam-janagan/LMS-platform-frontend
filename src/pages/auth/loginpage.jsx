import { Link } from "react-router-dom";
import { useState } from "react";
import api from "../../api.js";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export default function LoginPage() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();
    
    function handleLogin() {

        if (!email || !password) {
            toast.error("Please fill in all fields.");
            return;
        }
        api.post("/Auth/Login", { email, password })
        .then((response) => {
            localStorage.setItem("token", response.data.token);
            if(response.data.role === "student"){
                navigate("/StudentDashboard");
            }

            toast.success("Login successful!");

            console.log(response.data);
            // Handle successful login, e.g., store token, redirect, etc.
        })
        .catch((error) => {
            toast.error("Login failed. Please check your credentials.");
            console.error(error);
            
        });
    }

    

    return (
    <div className="w-full h-full flex bg-[url(/bg.png)] bg-cover bg-center text-white  ">
        <div className="w-1/2 h-full flex items-center justify-center">
            <div className="flex flex-col gap-5 items-center justify-center rounded-lg p-8 backdrop-blur-sm bg-black/30 text-white border border-white">
                <h1 className="text-2xl font-semibold">Login</h1>
                <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} className="p-2 rounded-lg text-white border-white border" />
                <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} className="p-2 rounded-lg text-white border-white border" />
                <button className="bg-accent hover:bg-blue-800 text-white font-bold py-2 px-4 rounded" onClick={handleLogin}>Login</button>
                <div className="text-sm items-center justify-center flex flex-col">
                <p>forgot password? <Link className="text-blue-500" to="/Register">here</Link></p>
                <p>Does't have an account ? <Link className="text-blue-500" to="/Register">here</Link></p>
                </div>
            </div>
        </div>
        
    </div>
    )
}

