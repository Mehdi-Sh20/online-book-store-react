
import axios from "axios"
import { useEffect, useState } from "react"
import type { IProductType } from "../../types/serverType";
import { Link } from "react-router-dom";
import RecommendProduct from "./RecommendProduct";


export default function ChildBooksRecommended() {

  const [recommendBooks, setRecommendBooks] = useState<IProductType[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);


  useEffect(() => {
    const fetchAllRecommendedBooks = async () => {
      try{
        const response = await axios.get("http://localhost:3001/recommendbooks");
        setRecommendBooks(response.data);

      }
      catch(error) {
        console.log("fetch error: ", error);
        setError(true);
      }
      finally {
        setLoading(false);
      }
    };

    fetchAllRecommendedBooks();

  }, []);

  if(loading) {
    return <div className="text-center text-red-500 font-bold mt-5 text-xl">LOADING...</div>;
  }

  if(error) {
    return <div className="text-center text-red-500 font-bold mt-5 text-xl">FAILED TO LOAD RECOMMENDED BOOKS!</div>
  }

  if(!loading && recommendBooks.length === 0) {
    return <div>THE RECOMMENDED BOOKS HAVE NOT BEEN FOUND!</div>
  }


  return (

    <div className="w-full flex justify-center sm:block">
      <div className="grid grid-cols-12 gap-10 sm:gap-8 px-8 justify-items-center">
        {recommendBooks.map((item) => (
            <div key={item.id}
              className="col-span-12 sm:col-span-4 lg:col-span-3 xl:col-span-2">
                <Link aria-label={`Book name is: ${item.title}`} 
                  to= {`/childproductexplain/recommend/${item.id}`}
                  >
                    <RecommendProduct {...item} />
                </Link>
            </div>
          ))
        }
      </div>
    </div>

  )
}
