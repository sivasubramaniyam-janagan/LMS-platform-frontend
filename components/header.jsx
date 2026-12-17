import { Link } from "react-router-dom";

export default function Header() {
    return (
        <header className="bg-accent text-white p-4 flex w-full h-20 lg:h-28 items-center justify-center relative">

        <Link to="/">
            <div className="absolute left-9 top-0  h-full lg:w-[250px] flex items-center justify-center">
                <img src="logo.png" className="h-15 rounded-full "></img>
            </div>
        </Link>

        <div className="flex flex-col items-center justify-center gap-1">
            <h1 className="text-3xl font-semibold ">
                Made it simple Acadamy
            </h1>
            <p>Leaen at your own pace.</p>
        </div>


        <Link to="Login">
            <div className="absolute right-9 top-0  h-full  flex items-center justify-center "> 
                <button className="font-semibold bg-primary p-3.5 rounded-4xl hover:text-gray-100 hover:font-light ">Login</button>
            </div>
        </Link>   

        </header>
    )
}