
import { useState,useRef, useEffect } from "react";
import type { KeyboardEvent } from "react";

export default function BooksDropdown() {

  const categories = [
    { name: "Fiction", path: "/books/fiction" },
    { name: "Mystery", path: "/books/mystery" },
    { name: "Science & Tech", path: "/books/science-tech" },
    { name: "Thriller", path: "/books/thriller" },
    { name: "Biography & Memoir", path: "/books/biography-memoir" },
    { name: "Non-fiction", path: "/books/non-fiction" },
    { name: "Children’s", path: "/books/children" },
    { name: "Crime", path: "/books/crime" },
    { name: "Literary Fiction", path: "/books/literary-fiction" },
    { name: "Romance", path: "/books/romance" },
    { name: "Fantasy", path: "/books/fantasy" },
  ];

  const [isOpen, setIsOpen] =useState(false);
  const [focusedIndex, setFocusedIndex] = useState(-1);
  const itemsRef = useRef<(HTMLAnchorElement | null)[]>([]);


  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if(!(e.target as HTMLElement).closest(".dropdown")) {
        setIsOpen(false);
        setFocusedIndex(-1);
      }
    };
    
    document.addEventListener("mousedown", handleClickOutside);
    return() => {
      document.removeEventListener("mousedown", handleClickOutside);
    }
  }, []);


  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {

    if(!isOpen) {
      return;
    }

    if(e.key === "ArrowDown") {
      e.preventDefault();
      setFocusedIndex((prev) => {
        return ((prev + 1) % categories.length);
      })
    }
    else if(e.key === ("ArrowUp")) {
      e.preventDefault();
      setFocusedIndex((prev) => {
        return (prev <= 0 ? categories.length - 1 : prev - 1); 
      }) 
    }
    else if (e.key === "Escape" || e.key === "Tab") {
      setIsOpen(false);
      setFocusedIndex(-1);
    }
    else if(e.key === "Enter" && focusedIndex !== -1) {
      window.location.href = (`#${categories[focusedIndex].path}`);
      setIsOpen(false);
      setFocusedIndex(-1);
    }

  };

  useEffect(() => {
    if(focusedIndex !== -1) {
      itemsRef.current[focusedIndex]?.focus();
    }

  }, [focusedIndex]);


  return (

    <div className='relative dropdown'>
      <button className='font-latoText font-semibold text-gray-600 hover:text-blue-600 py-1'
        aria-haspopup="true"
        aria-expanded={isOpen}
        onClick={() => {
          setIsOpen((prev) => {
            const newState = !prev;
            if (newState) setFocusedIndex(0);
            else setFocusedIndex(-1);
            return newState;
          });
        }}
        onKeyDown={(e: KeyboardEvent <HTMLButtonElement>) => {
          if(e.key === "ArrowDown") {
            e.preventDefault();
            setIsOpen(true);
            setFocusedIndex(0);
          }
        }}
      >
        Books
      </button>
      <div className="bg-white">
        {isOpen && (
          <div className="absolute top-full left-0 w-56 sm:w-72 bg-gray-900 shadow-lg rounded-md z-10 mt-1 border-2  overflow-hidden transition-all duration-300"
            onKeyDown={handleKeyDown}
          >
            <ul className="py-2" role="menu">
              {categories.map((link, index) => (
                <li key={index} role="none">
                  <a href={`#${link.path}`}
                    role="menuitem"
                    ref = {(element) => {
                      itemsRef.current[index] = element;
                    }}
                    onClick={() => {
                      setFocusedIndex(index);
                      setIsOpen(false);
                    }}
                    onMouseEnter={() => setFocusedIndex(index)}
                    className={`block px-4 py-2 font-semibold font-latoText text-sm focus:outline-none ${focusedIndex === index 
                      ? "bg-childColorb text-green-700 rounded-full" 
                      : "text-white"
                    }`}
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div> 
    </div>

  )
}
