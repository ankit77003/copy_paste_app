import React  from "react";
import { NavLink } from "react-router-dom";



const Navbar=()=>{
    return(
        <div className="flex fles-row gap-8 bg-[#b5c99a] p-4 text-white ">
            <NavLink
            to="/"
            className="ml-6 hover:text-black hover:underline transition duration-300"
            >
                Home
            </NavLink>
            <NavLink
            to="/pastes"
            className="hover:text-black hover:underline transition duration-300"
            >
                Pastes
            </NavLink>
        </div>
    )
}

export default Navbar;