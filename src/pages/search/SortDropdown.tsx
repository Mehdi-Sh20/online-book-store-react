
import { useState } from "react";

const sortOptions = [
  "Relevance",
  "Price (low to high)",
  "Price (high to low)",
  "Rating",
  "Publication (old to new)",
  "Publication (new to old)"
];


export default function SortDropdown() {
  
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState("Relevance");

  const toggleDropdown = () => setIsOpen(!isOpen);

  const handleSelect = (option: string) => {
    setSelected(option);
    setIsOpen(false);
    console.log("Selected:", option);
  };

  return (
    
    <div className="relative w-72">
      <button
        type="button"
        onClick={toggleDropdown}
        className="w-full bg-black text-white text-sm sm:text-base border border-yellow-700 px-2 py-0.5 sm:px-4 sm:py-2 flex justify-between items-center rounded-md focus:outline-none"
      >
        <span>Sort by: {selected}</span>
        <span className="ml-2">{isOpen ? "˄" : "˅"}</span>
      </button>

      {isOpen && (
        <ul className="absolute mt-1 w-full bg-black border border-yellow-700 rounded-md shadow-lg z-10">
          {sortOptions.map(option => (
            <li
              key={option}
              onClick={() => handleSelect(option)}
              className="px-4 py-2 hover:bg-gray-700 cursor-pointer text-white text-xs sm:text-base"
            >
              {option}
            </li>
          ))}
        </ul>
      )}
    </div>
    
  );
}
