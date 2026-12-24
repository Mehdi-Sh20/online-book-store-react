

import axios from "axios";
import { useEffect, useState } from "react"

interface OrderBooksProps {
  id: string;
  imageUrl: string;
}

export default function SuggestionBook() {

  const [orderBooks, setOrderBooks] = useState< OrderBooksProps[] >([]);
  const [isLoading, setIsLoading] = useState(true);


  useEffect(() => {
    const fatchData = async () => {
      try {
        setIsLoading(true);
        const response = await axios.get("http://localhost:3001/orderBooks");
        setOrderBooks(response.data);
      }
      catch(error) {
        console.log("Error data fetching: ", error);
      }
      finally {
        setIsLoading(false);
      }
    }
    fatchData();

  }, []);

  const fallbackImage = '/child.jpg';


  return (

    <div className="pb-6 sm:pb-40">
      <p className="text-3xl sm:text-4xl text-center sm:text-left font-dancing text-white pb-4">Ancient Cities</p>
      <div className="grid grid-cols-12 gap-5 p-5 w-full">
        {isLoading ? <p className="text-red-600">Loading books...</p> : 
        orderBooks.map((result) => 
          <div key={result.id} 
            className="col-span-6 lg:col-span-3">
              <img src={result.imageUrl || fallbackImage} 
                alt="new books"
                onError={(e) => {
                  e.currentTarget.src = fallbackImage;
                }}
                className="w-full h-full object-cover" 
              />
          </div>
        )}
      </div>
    </div>

  )
}
