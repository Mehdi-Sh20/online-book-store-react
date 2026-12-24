
import type { Dispatch, SetStateAction } from "react";

interface IMobileOpenProps {
    setModalOpen: Dispatch<SetStateAction<boolean>>;
}


export default function SearchIcon({ setModalOpen }: IMobileOpenProps) {

  return (

    <button onClick={() => setModalOpen(true)}
        aria-label="Open search"
        className="block lg:hidden mr-0 sm:mr-5 focus:outline-none focus:ring-2 focus:ring-green-500 rounded"
    >
        <svg 
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            viewBox="0 0 24 24"
            className="w-7 h-7 text-green-600"
        >
        <circle cx={11} cy={11} r={7} />
        <line x1={21} y1={21} x2={16.65} y2={16.65} />
        </svg>      
    </button>

  )
}
