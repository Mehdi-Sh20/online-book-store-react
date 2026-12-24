
import type { Dispatch, SetStateAction } from "react";
import type { IBook } from '../../types/searchBooks'
import type { NavigateFunction } from "react-router-dom";

interface ISearchInputProps {
    value: string;
    setValue: Dispatch<SetStateAction<string>>;
    results: IBook[];
    activeIndex: number;
    setActiveIndex: React.Dispatch<React.SetStateAction<number>>;
    handleSelect: (book: IBook) => void;
    isOpen: boolean;
    navigate: NavigateFunction;
    setResults: Dispatch<SetStateAction<IBook[]>>;
    setIsOpen: Dispatch<SetStateAction<boolean>>;

}

export default function SearchInput({ value, setValue, results, activeIndex, setActiveIndex, handleSelect, isOpen, navigate, setResults, setIsOpen }: ISearchInputProps) {


  return (

    <input type="text" 
        value={value} 
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={(e) => {
            if (e.key === "ArrowDown") {
                if (!isOpen || results.length === 0) return;
                e.preventDefault();
                setActiveIndex(prev => {
                    const next = prev + 1;
                    return next >= results.length ? 0 : next;
                });
            }
            else if (e.key === "ArrowUp") {
                if (!isOpen || results.length === 0) return;
                e.preventDefault();
                setActiveIndex(prev => {
                    const next = prev - 1;
                    return next < 0 ? results.length - 1 : next;
                });
            }
            else if (e.key === "Enter") {
                e.preventDefault();
                if (activeIndex >= 0 && results[activeIndex]) {
                    handleSelect(results[activeIndex]);
                    return;
                }

                if (value.trim()) {
                    navigate(`/SearchItems?title=${encodeURIComponent(value)}`);
                    setValue("");
                    setResults([]);
                    setActiveIndex(-1);
                    setIsOpen(false);
                }
            }

        }}
        placeholder="Search for book titles..." 
        className="w-full mt-5 lg:mt-0 px-4 py-2 font-latoText text-lg rounded-lg placeholder:text-gray-400 transition-colors duration-300 ease-in-out border-2 border-gray-400 focus:border-green-500/50 focus:ring-2 focus:ring-green-600 focus:outline-none  bg-white "
    />

  )
}
