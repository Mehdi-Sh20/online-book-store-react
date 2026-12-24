
import { NavLink, useLocation } from "react-router-dom";
import { useShopCartContext } from "../../context/ShopCartContext";
import SearchBox from "../search-box/SearchBox";
import { useEffect, useState } from "react";
import BasketIcon from "./BasketIcon";
import LinkItems from "./LinkItems";
import Dropdown from "./Dropdown";
import SearchIcon from "./SearchIcon";


export default function Navbar() {

  const { totalProductsQty } = useShopCartContext();
  const [modalOpen, setModalOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false)
  }, [location.pathname]);


  return (

    <nav className="flex justify-between transition-all duration-300 ease-in-out h-20 bg-navbar shadow-md ">
      <ul className="flex items-center mx-3 sm:mx-10">
        <li className="mr-5 sm:mr-10 lg:mr-10 xl:mr-16 transition-all duration-300 ease-in-out">
          <img 
            src="/logo/logo-2.jpg" 
            alt="Web site logo" 
            className="hidden sm:block transition-all duration-300 ease-in-out sm:w-28 sm:h-12 md:w-32 md:h-12"
          />
        </li>
        <li className="md:hidden mr-7 relative">
          <button onClick={() => setMobileOpen((prev) => (!prev))}
            aria-label="Toggle menu"
            aria-expanded= {mobileOpen}
            aria-controls="mobile-menu"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-7 h-7 text-gray-700"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </li>
        <LinkItems />
      </ul>
      <Dropdown mobileOpen={mobileOpen} 
        setMobileOpen={setMobileOpen}
      />
      <div className="flex items-center">
        <div className="hidden lg:block">
          <SearchBox />
        </div>
          <SearchIcon setModalOpen={setModalOpen}/>
      </div>
      <div className="relative flex items-center justify-end mr-[30px] lg:mr-[25px] xl:mr-[100px] 2xl:mr-[120px]">
        <NavLink to="/basket">
          {({ isActive }) => (
            <span 
              className={`text-base font-latoText  flex mr-1 border-b-2 md:ml-10 
                ${isActive 
                  ? "text-blue-600 border-blue-600" 
                  : "text-gray-700 border-transparent hover:text-blue-600"
                }
              `}
            >
              Basket
              <BasketIcon />
            </span>
          )}
        </NavLink>
        {totalProductsQty !== 0 ? (
            <span 
              className="absolute bg-red-700 text-white w-5 h-5 flex items-center justify-center top-3 rounded-full text-xs"
            >
              {totalProductsQty}
            </span>
          ) : null
        }
      </div>
      {modalOpen && 
        <SearchBox modal onClose={() => setModalOpen(false)} />
      }
    </nav>

  );
}
