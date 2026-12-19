import { Link } from "react-router-dom";

export default function LandingPage() {
  return (
    <div className="w-full h-full flex bg-[url(/bg.png)] bg-cover bg-center">
           
        <div className="flex flex-col items-center justify-center text-center text-white w-1/2 h-full">
            <div className="flex flex-col gap-5 items-center justify-center rounded-lg p-8">
                <h1 className="text-5xl font-bold font-serif">
                    ...Learn Without Limits...
                </h1>

                <h2 className="text-3xl font-semibold font-serif">
                    Build Your Future With Knowledge
                </h2>

                <p className="font-medium leading-relaxed max-w-xl">
                    Explore interactive courses, expand your skills, and
                    learn from anywhere. Your journey towards success starts here.
                </p>
            </div>

            <div className="flex items-center gap-5 mt-4">
                <Link
                    to="/blogs"
                    className="bg-accent hover:bg-blue-800 text-white font-bold py-3 px-6 rounded-lg transition duration-300"
                >
                    Explore Blogs
                </Link>

                <Link
                    to="/login"
                    className="bg-white text-primary hover:bg-gray-200 font-bold py-3 px-6 rounded-lg transition duration-300"
                >
                    Get Started
                </Link>
            </div>
        </div>

    </div>

  )
}