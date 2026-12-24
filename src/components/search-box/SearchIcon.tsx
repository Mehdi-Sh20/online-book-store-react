
import type { Dispatch, SetStateAction } from "react";
import type { NavigateFunction } from "react-router-dom";
import type { IBook } from '../../types/searchBooks'

interface ISearchInputProps {
    value: string;
    setValue: Dispatch<SetStateAction<string>>;
    navigate: NavigateFunction;
    setResults: Dispatch<SetStateAction<IBook[]>>;
}

export default function SearchIcon({ value, setValue, navigate, setResults }: ISearchInputProps) {

  return (

    <svg onClick={() => {
        if (value.trim()) {
            navigate(`/SearchItems?title=${encodeURIComponent(value)}`);
            setValue(""); 
            setResults([]);
        }
        }}
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        viewBox="0 0 24 24"
        className="w-7 h-7"
        >
        <circle cx={11} cy={11} r={7} />
        <line x1={21} y1={21} x2={16.65} y2={16.65} />
    </svg>

  )
}
