
import { useEffect, useRef } from "react";
import type { IBook } from "../../types/searchBooks";

interface ISearchResultProps {
    handleSelect: (book: IBook) => void;
    results: IBook[];
    activeIndex: number;
}


export default function SearchResult({ results, handleSelect, activeIndex }: ISearchResultProps) {

    const allItems = useRef<(HTMLLIElement | null)[]>([]);  

    useEffect(() => {
        allItems.current = [];
    }, [results]);


    useEffect(() => {
        if(activeIndex >= 0 && allItems.current[activeIndex]) {
            allItems.current[activeIndex]?.scrollIntoView({
                block: "nearest",
                behavior: "smooth",
            });
        }

    }, [activeIndex]);

    
  return (

    <>
        {results.map((book, index) => (
            <li key={`${book.source}-${book.id}`}
                ref={(element) => {
                    allItems.current[index] = element
                }}
                className={`py-2 px-2 hover:bg-blue-100 cursor-pointer flex items-center gap-3 ${index === activeIndex ? "bg-blue-100" : "bg-white"}`}
                onClick={() => handleSelect(book)}
            >
                {book.imageUrl && (
                <img src={book.imageUrl} 
                    alt={book.title} 
                    className="w-12 h-16 object-cover rounded"
                />
                )}
                <div>
                    <p className="font-semibold text-black/80">{book.title}</p>

                    {book.author && 
                        <p className="text-sm text-gray-600">{book.author}</p>
                    }
                </div>
            </li>
        ))
        }
    </>

  )
}
