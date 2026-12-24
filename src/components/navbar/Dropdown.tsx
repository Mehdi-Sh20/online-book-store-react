
import type { Dispatch, SetStateAction } from "react";
import { NavLink } from "react-router-dom";

interface IMobileDropDown {
    mobileOpen: boolean;
    setMobileOpen: Dispatch<SetStateAction<boolean>>;
}

export default function Dropdown({ mobileOpen, setMobileOpen}: IMobileDropDown) {

  return (

    <>
        <div id="mobile-menu"
            className={`absolute top-full left-1 h-auto w-auto min-w-[180px] bg-gray-900 rounded-lg shadow-xl border-2 border-white py-5 z-50 md:hidden transition-all duration-300 ease-in-out transform
            ${mobileOpen ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 -translate-y-2 pointer-events-none"}`}
        >
            <NavLink to="/"
                onClick={() => setMobileOpen(false)}
                className="block px-4 py-2 text-sm font-latoText text-white hover:bg-childColorb hover:text-green-700 font-semibold transition"
            >
            Home
            </NavLink>
            <NavLink to="/Childrens"
                onClick={() => setMobileOpen(false)}
                className="block px-4 py-2 text-sm font-latoText text-white hover:bg-childColorb hover:text-green-700 font-semibold transition"
            >
            Children's
            </NavLink>
        </div>
    </>

  )
}
