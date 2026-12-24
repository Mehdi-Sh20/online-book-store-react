
import { useEffect, useState } from "react";
import './StylePopularBooksExplain.css'

interface FlashImageProps {
  originalImage: string | null;
  currentImage: string | null;
}


export default function FlashImage({ originalImage, currentImage }: FlashImageProps) {
  
    const [isFlashed, setIsFlashed] = useState(false);
    const fallbackImage = "/popular.jpg";
    const existSecondImage = currentImage && originalImage && currentImage !== originalImage;

    const handleFlashClick = () => {
        setIsFlashed((prev) => !prev);
    };

    
    useEffect(() => {
        setIsFlashed(false);

    }, [originalImage, currentImage]);


return (

    <div className="col-span-6 bg-bookEColor py-0 mt-5 sm:mt-0 sm:py-24">
        <div className="w-[300px] h-[400px] m-auto flex justify-center items-center pr-7 sm:pr-1">
            <div className="relative w-56 sm:w-60 h-80 sm:h-96 m-auto">
                <img src={originalImage || fallbackImage}
                    alt="Book image front"
                    onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = fallbackImage;
                    }}
                    className={`image-fade-layer rounded-md py-4 ml-1 transition-opacity duration-500 ${isFlashed ? 'opacity-0' : 'opacity-100'}`}
                />
                <img src={currentImage || fallbackImage}
                    alt="Book image back"
                    onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = fallbackImage;
                    }}
                    className={`absolute top-0 left-0 w-full h-full py-4 ml-1 rounded-md transition-opacity duration-500 ${isFlashed ? 'opacity-100' : 'opacity-0'}`}
                />
            </div>
        <div>
            {existSecondImage && (
                <button onClick={handleFlashClick}
                    aria-label="Change image"
                    type="button"
                    className="text-5xl pb-3 rounded-md bg-gray-300 hover:text-red-600"
                >
                    &gt;
                </button>
            )}
       </div>
        </div>
        {currentImage && (
            <div className="relative right-44 top-[275px] text-blue-900">
            </div>
        )}
    </div>

    )
}
