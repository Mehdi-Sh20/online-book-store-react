
import axios from "axios"
import { useEffect, useMemo, useState } from "react"
import ProductItem from "../product-item/ProductItem";
import { Link, useSearchParams } from "react-router-dom";

interface IPopularItems{
    id: number;
    title: string;
    imageUrl: string;
    author: string;
    description: string;
    price: number;
}


export default function HomeProducts() {

    const [popular, setPopular] = useState<IPopularItems[]>([]);
    const [ searchParams ] = useSearchParams();
    const title = searchParams.get("title") || "";
    const [isLoading, setIsLoading] = useState(true);


    const url = useMemo(() => {
        return title ? `http://localhost:3001/popular?title=${encodeURIComponent(title)}` : "http://localhost:3001/popular";

    }, [title]);

    useEffect(() => {
        const fetchData = async () => {
            try{
                setIsLoading(true);
                const response = await axios.get(url);
                setPopular(response.data);
            }
            catch(error) {
                console.log("Error fetching data!: ", error);
            }
            finally {
                setIsLoading(false);
            }
        }
        fetchData();

    }, [url]);

    if(isLoading) {
        return (
        <div className="flex justify-center pt-10 min-h-screen bg-black">
            <div className="w-12 h-12 border-4 border-gray-300 border-t-yellow-500 rounded-full animate-spin"></div>
        </div>
        ) 
    }


  return (
    
    <div>
        <section>
            <div className="h-10 w-full border-y-2 flex justify-center items-center bg-backToHome">
                <p className="text-sm text-white text-center">
                    <span className="sm:font-bold text-white">$18,468,962&nbsp;</span> generated for EUROPE bookshops
                </p>
            </div>
            <h1 className="text-3xl sm:text-4xl text-white font-dancing px-8 pb-2 sm:pb-0 pt-4 sm:pt-8">
                Popular Books
            </h1>
            <div className='px-1 mb-10'>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-5 w-full md:grid-cols-4 xl:grid-cols-6 rounded-md">
                    {popular.map((item) => (
                        <Link to={`/homepopularbooks/${item.id}`} 
                            key={item.id}
                        >
                            <ProductItem {...item} fallbackImage="/popular.jpg" />
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    </div>

  )
}
