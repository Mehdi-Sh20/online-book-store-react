

import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import SearchResult from "./SearchResult";
import  type { IBook }  from '../../types/searchBooks';
import SearchInput from "./SearchInput";
import SearchIcon from "./SearchIcon";


interface SearchBoxProps {
  modal?: boolean;
  onClose?: () => void;
}


export default function SearchBox({ modal = false, onClose}: SearchBoxProps) {

  const navigate = useNavigate();
  const [value, setValue] = useState(""); 
  const [allBooks, setAllBooks] = useState<IBook[]>([]); 
  const [results, setResults] = useState<IBook[]>([]);

  const normalize = (str: string) => str.toLowerCase().replace(/\s+/g, "");
  const [activeIndex, setActiveIndex] = useState(-1);
  const closeResult = useRef<HTMLDivElement | null>(null);
  const [isOpen, setIsOpen] = useState(false);


  useEffect(() => {
    const fetchAll = async () => {
      try {
        const [productsRes, popularRes, childRes, recommendRes] =
          await Promise.all([
            axios.get("http://localhost:3001/products"),
            axios.get("http://localhost:3001/popular"),
            axios.get("http://localhost:3001/childproducts"),
            axios.get("http://localhost:3001/recommendbooks"),
          ]);

        const formatted = [
          ...productsRes.data.map((i: Partial<IBook> & { name?: string }) => ({
            ...i,

            title: i.title ?? i.name ?? "",
            source: "products",
          })), 
          ...popularRes.data.map((i: Partial<IBook> & { name?: string }) => ({
            ...i,
            title: i.title ?? i.name ?? "",
            source: "popular",
          })),
          ...childRes.data.map((i: Partial<IBook> & { name?: string }) => ({
            ...i,
            title: i.title ?? i.name ?? "",
            source: "child",
          })),
          ...recommendRes.data.map((i: Partial<IBook> & { name?: string }) => ({
            ...i,
            title: i.title ?? i.name ?? "",
            source: "recommend",
          })),
        ];
        setAllBooks(formatted);
        
      } catch (error) {
        console.error("Error fetching books:", error);
      }
    };

    fetchAll();

  }, []);


  useEffect(() => {
    if(!value.trim()) {
      setResults([]);
      setActiveIndex(-1);
      setIsOpen(false);
      return;
    }
    const query = normalize(value);

    const filtered = allBooks.filter((item) => 
        normalize(item.title) 
        .includes(query))
        .slice(0, 10)  

    setResults(filtered);
    if (filtered.length === 0) {
      setActiveIndex(-1);
    }
    setIsOpen(true);

  }, [value, allBooks]);


  const handleSelect = (item: IBook) => {
    navigate(`/SearchItems?title=${encodeURIComponent(item.title)}`);
    setValue("");
    setIsOpen(false);
    if(onClose) { 
      return onClose();
    }
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if(closeResult.current && !closeResult.current.contains(event.target as Node)) {
        setIsOpen(false);
        setActiveIndex(-1);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);

    return() => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);


  if(modal) {

    return (
      
      <div className="fixed inset-0 z-40 flex items-start justify-center bg-black/40 pt-52 lg:hidden">
        <div className="bg-black/80 rounded-lg w-11/12 md:w-2/3 lg:w-1/2 p-4 max-h-[80vh] overflow-y-auto relative"
          ref={closeResult}
        >
          <button aria-label="Close"
            onClick={onClose} 
            className="absolute top-3 right-3 text-white">
              <span className="text-white">
                Close&nbsp;
              </span> 
              <span className="border-2 rounded-full px-1 hover:border-blue-600 hover:text-blue-600">
                ✕
              </span>
          </button>

          <div className="relative mt-5">
            <SearchInput value={value} setValue={setValue}  results={ results} activeIndex={activeIndex} setActiveIndex={setActiveIndex} handleSelect={handleSelect} isOpen={isOpen} navigate={navigate} setResults={setResults} setIsOpen={setIsOpen} />

            <div className="absolute top-[28px] right-2 text-green-600 z-40 cursor-pointer">
              <SearchIcon value={value} setValue={setValue} navigate={navigate} setResults={setResults} />
            </div>
          </div>

          {isOpen && results.length > 0 && (
            <ul className="mt-3 max-h-64 overflow-y-auto text-white border rounded-md">
              <SearchResult handleSelect={handleSelect} results={results} activeIndex={activeIndex} />
            </ul>
          )}  

          {isOpen && value.trim() && results.length === 0 && (
              <p className="mt-3 text-white">
                No matches found for <span className="text-red-500">"{value}"</span>
              </p>
            )
          }
        </div>
      </div>
    )
  };


  return (

    <div className="relative transition-all duration-300 ease-in-out lg:w-[350px] xl:w-[500px] 2xl:w-[700px]"
      ref={closeResult}
    >
      <SearchInput value={value} setValue={setValue} results={results} activeIndex={activeIndex} setActiveIndex={setActiveIndex} handleSelect={handleSelect} isOpen={isOpen} navigate={navigate} setResults={setResults} setIsOpen={setIsOpen} />
      <div className="absolute top-1/2 right-5 -translate-y-1/2 text-green-600 cursor-pointer">
        <SearchIcon value={value} setValue={setValue} navigate={navigate} setResults={setResults} />  
      </div>
      
      {isOpen && results.length > 0 && (
        <ul className="absolute z-50 w-full bg-white border hover:text-black mt-1 rounded shadow-lg max-h-64 overflow-y-auto font-latoText">
          <SearchResult handleSelect={handleSelect} results={results} activeIndex={activeIndex} />
        </ul>
      )}
      
      {isOpen && value.trim() !== "" && results.length === 0 && (
        <p className="absolute w-full mt-1 text-white bg-black border rounded-xl px-3 py-2 ">
          No matches found for <span className="text-red-500">"{value}"</span>
        </p>
      )}
    </div>

  );
}
