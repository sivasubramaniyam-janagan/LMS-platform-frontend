import { Route, Routes } from "react-router-dom";
import Header from "../../components/header";
import LandingPage from "./landingpage";

export default function Homepage() {
  return (
    <div className="w-full h-full bg-background  ">
      <Header />
      <Routes>
        <Route path="/" element={<LandingPage/>} />
        <Route path="/Blogs " element={<div>Blogs Page</div>} />
        <Route path="/ContactUs" element={<div>Contact Us Page</div>} />
        <Route path="/AboutUs" element={<div>About Us Page</div>} />
      </Routes>
    </div>

  )
}