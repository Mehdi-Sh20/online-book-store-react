
import { NavLink } from "react-router-dom";
import BooksDropdown from "../books-dropdown/BooksDropdown";


export default function LinkItems() {

  return (

    <>
      <li className="hidden md:block mr-5 sm:mr-8">
        <NavLink to="/"
          className={({ isActive }) =>
            isActive
              ? "font-latoText text-blue-600 font-semibold border-b-2 border-blue-600"
              : "font-latoText font-semibold text-gray-700 hover:text-blue-600"
          }
        >
          Home
        </NavLink>
      </li>
      <li className="hidden md:block mr-5 sm:mr-8">
        <NavLink to="/Childrens"
          className={({ isActive }) =>
            isActive
              ? "font-latoText text-blue-600 font-semibold border-b-2 border-blue-600"
              : "font-latoText font-semibold text-gray-700 hover:text-blue-600"
          }
        >
          Children's
        </NavLink>
      </li>
      <li className="relative group">
        <BooksDropdown />
      </li>
    </>

  )
}
